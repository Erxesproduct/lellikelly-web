import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const PORT = 3095;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const CDP_PORT = 9335;

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timeout waiting for ${url}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (evt) => {
      const msg = JSON.parse(String(evt.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`JS error: ${res.exceptionDetails.text}`);
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function waitForCondition(cdp, expr, label, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const val = await cdp.eval(expr);
    if (val) return val;
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Condition timeout: ${label}`);
}

async function main() {
  // 1. Verify catalog asset integrity
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "catalog.json"), "utf-8"));
  let missingAssets = 0;
  for (const prod of catalog.products) {
    for (const img of [prod.thumbnail, ...prod.images]) {
      if (img && img.startsWith("/images/")) {
        const p = path.join(ROOT, "public", img.replace(/^\//, ""));
        if (!fs.existsSync(p)) missingAssets++;
      }
    }
  }
  for (const cImg of catalog.campaignImages || []) {
    const p = path.join(ROOT, "public", cImg.replace(/^\//, ""));
    if (!fs.existsSync(p)) missingAssets++;
  }
  if (missingAssets > 0) {
    throw new Error(`Missing ${missingAssets} local WebP image files!`);
  }
  console.log(`✓ Verified all ${catalog.products.length} products & campaign local WebP images exist on disk.`);

  // 2. Start Next.js production server
  const server = spawn(process.execPath, [path.join(ROOT, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  const userDataDir = path.join(ROOT, ".next", "tmp-e2e-chrome");
  fs.mkdirSync(userDataDir, { recursive: true });
  let chrome = null;
  let cdp = null;

  try {
    await waitForHttp(BASE_URL);
    console.log(`✓ Production server ready at ${BASE_URL}`);

    // 3. Verify all critical SSR routes return 200
    const routes = [
      "/",
      "/products",
      "/products/1000842",
      "/products/793172",
      "/products/782260",
      "/products/891310",
      "/cart",
      "/checkout",
      "/orders",
      "/delivery",
      "/about",
      "/journal",
      "/wishlist",
    ];
    for (const r of routes) {
      const res = await fetch(`${BASE_URL}${r}`);
      if (res.status !== 200) throw new Error(`Route ${r} returned HTTP ${res.status}`);
    }
    console.log(`✓ Verified all ${routes.length} storefront routes return HTTP 200.`);

    // 4. Launch Headless Chrome for real interactive cart -> checkout -> receipt test
    chrome = spawn(
      CHROME_PATH,
      [
        "--headless=new",
        `--remote-debugging-port=${CDP_PORT}`,
        `--user-data-dir=${userDataDir}`,
        "--no-first-run",
        "--disable-gpu",
        "--window-size=1280,900",
        "about:blank",
      ],
      { stdio: "ignore" }
    );

    await waitForHttp(`http://127.0.0.1:${CDP_PORT}/json/version`);
    const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
    const pageTarget = targets.find((t) => t.type === "page");
    if (!pageTarget) throw new Error("No Chrome page target found");

    cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    // Check Homepage & Mobile 375px horizontal overflow
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    await waitForCondition(cdp, "Boolean(document.readyState === 'complete' && document.querySelector('h1'))", "homepage load");
    await new Promise((r) => setTimeout(r, 600));
    const mobileCheck = await cdp.eval(`({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      brokenImages: Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
      h1: document.querySelector('h1')?.textContent?.trim()
    })`);
    console.log("✓ Mobile 375px check:", JSON.stringify(mobileCheck));
    if (mobileCheck.overflow > 2) {
      throw new Error(`Mobile 375px horizontal overflow detected: ${mobileCheck.overflow}px`);
    }
    if (mobileCheck.brokenImages.length > 0) {
      throw new Error(`Broken images on homepage: ${mobileCheck.brokenImages.join(", ")}`);
    }

    // Switch to Desktop 1240px & Check Header Non-Overlap Geometry
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1240,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await cdp.send("Page.navigate", { url: `${BASE_URL}/products?category=235965` });
    await waitForCondition(
      cdp,
      "Boolean(document.readyState === 'complete' && document.body.innerText.includes('Нийт 85 бүтээгдэхүүн'))",
      "girls menu initial load"
    );

    const headerGeom = await cdp.eval(`(() => {
      const brand = document.querySelector('.lk-brand')?.getBoundingClientRect();
      const firstLink = document.querySelector('header nav a')?.getBoundingClientRect();
      const navLinks = Array.from(document.querySelectorAll('header nav a')).map(a => a.getBoundingClientRect());
      const lastLink = navLinks[navLinks.length - 1];
      const actions = document.querySelector('.lk-nav-actions')?.getBoundingClientRect();
      return {
        brandToNavGap: firstLink && brand ? Math.round(firstLink.left - brand.right) : -999,
        navToActionsGap: actions && lastLink ? Math.round(actions.left - lastLink.right) : -999,
      };
    })()`);
    console.log("✓ Header 1240px spacing check:", JSON.stringify(headerGeom));
    if (headerGeom.brandToNavGap < 8 || headerGeom.navToActionsGap < 8) {
      throw new Error(`Header overlap detected at 1240px: ${JSON.stringify(headerGeom)}`);
    }

    // Click FRODDO nav link while already on /products?category=235965
    await cdp.eval(`(() => {
      const link = Array.from(document.querySelectorAll('header nav a')).find(a => a.textContent?.trim() === 'FRODDO');
      if (!link) throw new Error('FRODDO nav link not found');
      link.click();
    })()`);
    await waitForCondition(
      cdp,
      "Boolean(window.location.search.includes('category=238882') && document.body.innerText.includes('Нийт 5 бүтээгдэхүүн'))",
      "switch from Girls menu to Froddo menu"
    );

    // Click LIMITED EDITION nav link while on FRODDO
    await cdp.eval(`(() => {
      const link = Array.from(document.querySelectorAll('header nav a')).find(a => a.textContent?.trim() === 'LIMITED EDITION');
      if (!link) throw new Error('LIMITED EDITION nav link not found');
      link.click();
    })()`);
    await waitForCondition(
      cdp,
      "Boolean(window.location.search.includes('category=318122') && document.body.innerText.includes('Нийт 4 бүтээгдэхүүн'))",
      "switch from Froddo menu to Limited Edition menu"
    );

    // Click ХЯМДРАЛ nav link while on LIMITED EDITION
    await cdp.eval(`(() => {
      const link = Array.from(document.querySelectorAll('header nav a')).find(a => a.textContent?.trim() === 'ХЯМДРАЛ');
      if (!link) throw new Error('ХЯМДРАЛ nav link not found');
      link.click();
    })()`);
    await waitForCondition(
      cdp,
      "Boolean(window.location.search.includes('sale=1') && document.body.innerText.includes('Нийт 76 бүтээгдэхүүн'))",
      "switch from Limited Edition menu to Sale menu"
    );
    console.log("✓ Header menu-to-menu switching verified (ОХИДЫН ГУТАЛ 85 -> FRODDO 5 -> LIMITED EDITION 4 -> ХЯМДРАЛ 76).");

    // Step A: Visit Product Detail Page (/products/1000842 — WINTER BOOTS)
    await cdp.send("Page.navigate", { url: `${BASE_URL}/products/1000842` });
    await waitForCondition(
      cdp,
      "document.readyState === 'complete' && document.body.innerText.includes('WINTER BOOTS')",
      "PDP load"
    );

    const sizeCheck = await cdp.eval(`(() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn33 = buttons.find(b => b.textContent?.trim() === '33');
      const btn30 = buttons.find(b => b.textContent?.trim() === '30');
      if (btn30) btn30.click();
      return {
        size33Disabled: Boolean(btn33 && btn33.disabled),
        size30Enabled: Boolean(btn30 && !btn30.disabled),
      };
    })()`);
    console.log("✓ Size selector verification (WINTER BOOTS #1000842):", JSON.stringify(sizeCheck));
    if (!sizeCheck.size33Disabled || !sizeCheck.size30Enabled) {
      throw new Error("Size availability validation failed!");
    }

    // Add to cart
    await cdp.eval(`(() => {
      const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent?.includes('Сагсанд нэмэх'));
      if (!addBtn) throw new Error('Add to cart button not found');
      addBtn.click();
    })()`);

    await waitForCondition(cdp, "document.body.innerText.includes('Миний сагс (1)')", "cart drawer open");
    console.log("✓ Added WINTER BOOTS (Size 30) to shopping bag.");

    // Step B: Navigate to Checkout
    await cdp.send("Page.navigate", { url: `${BASE_URL}/checkout` });
    await waitForCondition(
      cdp,
      "Boolean(document.readyState === 'complete' && document.getElementById('lk-name'))",
      "checkout page load"
    );

    // Fill checkout form with native React value setter
    await cdp.eval(`(() => {
      const setVal = (id, value) => {
        const el = document.getElementById(id);
        const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
        setter.call(el, value);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      setVal('lk-name', 'Б.Тест Захиалагч');
      setVal('lk-phone', '99112233');
      setVal('lk-email', 'test@lellikellyshop.mn');
      setVal('lk-address', '1-р хороо, Шангри-Ла орчим 12-р байр, 304 тоот');
      setVal('lk-notes', 'E2E test order verification');
    })()`);

    await new Promise((r) => setTimeout(r, 250));
    await cdp.eval(`(() => {
      const submitBtn = Array.from(document.querySelectorAll('button[type="submit"]'))[0];
      if (!submitBtn) throw new Error('Submit button not found');
      submitBtn.click();
    })()`);

    // Step C: Verify Order Receipt on /orders?new=LK-...
    await waitForCondition(
      cdp,
      "window.location.pathname === '/orders' && window.location.search.includes('new=LK-') && document.body.innerText.includes('468,000₮')",
      "order receipt page"
    );

    const receiptInfo = await cdp.eval(`({
      url: window.location.href,
      hasOrderHeading: document.body.innerText.includes('Захиалга бүртгэгдлээ'),
      hasProduct: document.body.innerText.includes('WINTER BOOTS'),
      hasSize30: document.body.innerText.includes('Хэмжээ: 30'),
      hasDelivery7000: document.body.innerText.includes('7,000₮'),
      hasTotal468000: document.body.innerText.includes('468,000₮'),
    })`);
    console.log("✓ End-to-End Test Order Receipt Verified:", JSON.stringify(receiptInfo));
    if (!receiptInfo.hasOrderHeading || !receiptInfo.hasSize30 || !receiptInfo.hasTotal468000) {
      throw new Error("Order receipt verification incomplete!");
    }

    console.log("\nALL E2E CHECKS PASSED SUCCESSFULLY!");
  } finally {
    if (cdp) cdp.close();
    if (chrome) chrome.kill();
    server.kill();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore Windows Chrome lock release timing
    }
  }
}

main().catch((err) => {
  console.error("E2E VERIFICATION FAILED:", err);
  process.exit(1);
});
