import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const SHOP_URL = "https://lellikellyshop.mn";
const API_BASE = "https://api.zochil.io/v3";
const SHOP_ID = 28183;

const CAMPAIGN_SOURCES = [
  {
    name: "campaign-1.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-50fcf535-67e9-4d67-8642-a8859c87e1c1.png",
    maxDim: 1400,
  },
  {
    name: "campaign-2.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-9ac40b81-0f7a-4ad5-921b-9124f8bb8385.png",
    maxDim: 1800,
  },
  {
    name: "campaign-3.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-ff429098-760f-472c-9407-6785ad45b31a.png",
    maxDim: 1200,
  },
  {
    name: "campaign-4.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-b0fcedcb-5c9d-4cb3-abb3-bcf81ef984a2.png",
    maxDim: 1500,
  },
  {
    name: "campaign-5.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-32ce56b4-be1f-4910-b370-473a4ceb9b07.png",
    maxDim: 1400,
  },
  {
    name: "campaign-6.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-4b93b983-1df2-4bb1-a678-a68ec24a0c50.png",
    maxDim: 1400,
  },
  {
    name: "campaign-7.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-e41df62f-c751-4bab-bb69-0427c4cad6dd.png",
    maxDim: 1400,
  },
  {
    name: "campaign-8.webp",
    src: "C:\\Users\\PC\\.t3\\userdata\\attachments\\9f493156-2215-4519-bce8-4d2b314ed1e2-01b460c6-c545-44ea-ab7b-ed03e8911eec.png",
    maxDim: 1200,
  },
];

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const IMG_DIR = path.join(ROOT, "public", "images");
const PROD_IMG_DIR = path.join(IMG_DIR, "products");
const BRAND_IMG_DIR = path.join(IMG_DIR, "brands");
const CAT_IMG_DIR = path.join(IMG_DIR, "categories");
const MEDIA_IMG_DIR = path.join(IMG_DIR, "media");
const CAMPAIGN_IMG_DIR = path.join(IMG_DIR, "campaign");

for (const dir of [
  DATA_DIR,
  IMG_DIR,
  PROD_IMG_DIR,
  BRAND_IMG_DIR,
  CAT_IMG_DIR,
  MEDIA_IMG_DIR,
  CAMPAIGN_IMG_DIR,
]) {
  fs.mkdirSync(dir, { recursive: true });
}

function cleanText(value) {
  if (!value || typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").replace(/\u00a0/g, " ").trim();
}

function stripHtml(html) {
  if (!html || typeof html !== "string") return "";
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|h1|h2|h3|h4|div|tr)>/gi, "\n")
    .replace(/<li[^>]*>/gi, "• ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function extractNextProps(html) {
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) {
    throw new Error("Could not find __NEXT_DATA__ script");
  }
  const nd = JSON.parse(match[1]);
  return nd?.props?.pageProps || {};
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "application/json",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

function parseJsonSafe(str, fallback = []) {
  if (!str) return fallback;
  if (typeof str !== "string") return str;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function hashUrl(url) {
  return crypto.createHash("sha1").update(url).digest("hex").slice(0, 14);
}

const convertedUrlMap = new Map();

async function downloadToWebp(url, destDir, publicPrefix, maxDim = 900, quality = 82) {
  if (!url || typeof url !== "string" || !url.startsWith("http")) return null;
  const key = `${publicPrefix}:${url}:${maxDim}`;
  if (convertedUrlMap.has(key)) return convertedUrlMap.get(key);

  const fileName = `${hashUrl(url)}.webp`;
  const absPath = path.join(destDir, fileName);
  const publicPath = `${publicPrefix}/${fileName}`;

  if (fs.existsSync(absPath) && fs.statSync(absPath).size > 200) {
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "image/*,*/*;q=0.8",
      },
    });
    if (!res.ok) return url;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return url;
    await sharp(buf)
      .rotate()
      .resize(maxDim, maxDim, { fit: "inside", withoutEnlargement: true })
      .webp({ quality, effort: 4 })
      .toFile(absPath);
    convertedUrlMap.set(key, publicPath);
    return publicPath;
  } catch {
    return url;
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => next()));
  return results;
}

function extractImages(raw) {
  const urls = [];
  const parsed = parseJsonSafe(raw.images, []);
  if (Array.isArray(parsed)) {
    for (const entry of parsed) {
      if (typeof entry === "string" && entry.startsWith("http")) urls.push(entry);
      else if (entry?.url && typeof entry.url === "string" && entry.url.startsWith("http")) {
        urls.push(entry.url);
      }
    }
  }
  if (raw.thumbnail && typeof raw.thumbnail === "string" && raw.thumbnail.startsWith("http") && !urls.includes(raw.thumbnail)) {
    urls.unshift(raw.thumbnail);
  }
  if (raw.image && typeof raw.image === "string" && raw.image.startsWith("http") && !urls.includes(raw.image)) {
    urls.unshift(raw.image);
  }
  return Array.from(new Set(urls));
}

function sortSizes(variants) {
  return [...variants].sort((a, b) => {
    const na = parseFloat(a.name.replace(",", "."));
    const nb = parseFloat(b.name.replace(",", "."));
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return a.name.localeCompare(b.name);
  });
}

async function main() {
  console.log("1. Converting 8 official Lelli Kelly campaign images to WebP...");
  for (const item of CAMPAIGN_SOURCES) {
    if (fs.existsSync(item.src)) {
      await sharp(item.src)
        .rotate()
        .resize(item.maxDim, item.maxDim, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 84, effort: 5 })
        .toFile(path.join(CAMPAIGN_IMG_DIR, item.name));
      console.log(`   Saved public/images/campaign/${item.name}`);
    } else {
      console.warn(`   WARNING: Missing campaign source: ${item.src}`);
    }
  }

  console.log("2. Fetching page 1 of lellikellyshop.mn/products...");
  const page1Html = await fetchHtml(`${SHOP_URL}/products?page=1`);
  const pp1 = extractNextProps(page1Html);

  const shop = pp1.shop || pp1.currentShop || {};
  const categoriesRaw = pp1.categories || [];
  const brandsRaw = pp1.brands || [];
  const bestsellerIds = (pp1.bestsellerIds || []).map((id) => Number(id));
  const totalCount = Number(pp1.totalCount || 104);
  const perPage = Number(pp1.products?.length || 24);
  const totalPages = Math.max(1, Math.ceil(totalCount / perPage));

  const productMap = new Map();
  for (const p of pp1.products || []) {
    if (p?.id) productMap.set(Number(p.id), p);
  }

  console.log(`   totalCount=${totalCount}, perPage=${perPage}, totalPages=${totalPages}, page1=${productMap.size}`);

  console.log(`3. Fetching remaining product pages (2..${totalPages})...`);
  const pageNums = [];
  for (let p = 2; p <= totalPages; p++) pageNums.push(p);

  await runPool(pageNums, 4, async (page) => {
    const html = await fetchHtml(`${SHOP_URL}/products?page=${page}`);
    const pp = extractNextProps(html);
    for (const item of pp.products || []) {
      if (item?.id) productMap.set(Number(item.id), item);
    }
  });

  console.log(`   Collected ${productMap.size} unique products.`);

  console.log("4. Fetching individual product detail pages (descriptions, variants, exact per-size stock)...");
  const rawList = Array.from(productMap.values());
  const detailMap = new Map();
  let paymentMethodsRaw = [];
  let detailDone = 0;

  await runPool(rawList, 6, async (item) => {
    const catId = item.category_id || (Array.isArray(item.category_ids) && item.category_ids[0]) || 235965;
    try {
      const html = await fetchHtml(`${SHOP_URL}/products/${catId}/${item.id}`);
      const pp = extractNextProps(html);
      if (pp.product) {
        detailMap.set(Number(item.id), pp.product);
      }
      if (paymentMethodsRaw.length === 0 && Array.isArray(pp.methods)) {
        paymentMethodsRaw = pp.methods;
      }
    } catch (err) {
      console.warn(`   Detail fetch warning for #${item.id}: ${err.message}`);
    }
    detailDone++;
    if (detailDone % 25 === 0 || detailDone === rawList.length) {
      console.log(`   Fetched detail pages: ${detailDone}/${rawList.length}`);
    }
  });

  console.log("5. Fetching product videos, articles, banners, and /about...");
  const [videosRes, postsRes, bannersRes, aboutHtml] = await Promise.all([
    fetchJson(`${API_BASE}/storefront/product-videos/list/?shop_id=${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchJson(`${API_BASE}/storefront/posts/${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchJson(`${API_BASE}/storefront/banners/${SHOP_ID}`).catch(() => ({ data: [] })),
    fetchHtml(`${SHOP_URL}/about`).catch(() => ""),
  ]);

  let aboutData = {
    title: "Lelli Kelly брендийн тухай",
    body: "",
    image: null,
  };
  if (aboutHtml) {
    try {
      const ad = extractNextProps(aboutHtml);
      if (ad?.page) {
        aboutData = {
          title: cleanText(ad.page.name || "Lelli Kelly брендийн тухай"),
          body: stripHtml(ad.page.body || ""),
          image: ad.page.image || null,
        };
      }
    } catch {
      // ignore
    }
  }

  const childToParent = new Map();
  for (const cat of categoriesRaw) {
    for (const ch of cat.children || []) {
      childToParent.set(Number(ch.id), Number(cat.id));
    }
  }

  const brandById = new Map();
  for (const b of brandsRaw) {
    brandById.set(Number(b.id), cleanText(b.name));
  }

  const rawProducts = rawList.sort((a, b) => Number(b.id) - Number(a.id));

  const products = rawProducts.map((listItem) => {
    const id = Number(listItem.id);
    const detail = detailMap.get(id) || {};
    const p = { ...listItem, ...detail };

    const price = Math.round(Number(p.price || 0));
    const salePriceRaw =
      p.sale_price !== null && p.sale_price !== undefined && Number(p.sale_price) > 0
        ? Math.round(Number(p.sale_price))
        : p.sale_campaign_price !== null &&
            p.sale_campaign_price !== undefined &&
            Number(p.sale_campaign_price) > 0
          ? Math.round(Number(p.sale_campaign_price))
          : null;
    const hasSale = salePriceRaw !== null && salePriceRaw > 0 && price > 0 && salePriceRaw < price;

    const effectivePrice = hasSale ? salePriceRaw : price;
    const compareAtPrice = hasSale ? price : null;

    const rawImgs = extractImages(p);

    const catIds = new Set();
    if (p.category_id) catIds.add(Number(p.category_id));
    if (Array.isArray(p.category_ids)) {
      for (const cid of p.category_ids) catIds.add(Number(cid));
    }
    if (Array.isArray(p.categories)) {
      for (const c of p.categories) {
        if (typeof c === "number") catIds.add(c);
        else if (c?.id) catIds.add(Number(c.id));
      }
    }
    for (const cid of Array.from(catIds)) {
      const parentId = childToParent.get(cid);
      if (parentId) catIds.add(parentId);
    }

    const brandId = p.brand_id ? Number(p.brand_id) : p.brand?.id ? Number(p.brand.id) : null;
    const brandName =
      (brandId && brandById.get(brandId)) ||
      cleanText(p.brand?.name || "") ||
      (catIds.has(236779) ? "Bull Boys" : catIds.has(238882) ? "Froddo" : "Lelli Kelly");

    // Exact inventory per variant_id
    const inventoryByVariant = new Map();
    let productLevelStock = null;
    if (Array.isArray(p.inventories)) {
      for (const inv of p.inventories) {
        if (inv.variant_id) {
          const prev = inventoryByVariant.get(Number(inv.variant_id)) || 0;
          inventoryByVariant.set(
            Number(inv.variant_id),
            prev + (inv.status === "disabled" ? 0 : Math.max(0, Number(inv.stock || 0)))
          );
        } else {
          productLevelStock = (productLevelStock || 0) + Math.max(0, Number(inv.stock || 0));
        }
      }
    }

    let variants = [];
    if (Array.isArray(p.variants) && p.variants.length > 0) {
      const seenValues = new Set();
      for (const v of p.variants) {
        if (!v) continue;
        const optVal = Array.isArray(v.options)
          ? v.options
              .map((o) => cleanText(typeof o === "string" ? o : o?.value || ""))
              .filter(Boolean)
              .join(" / ")
          : cleanText(v.name || v.title || "");
        if (!optVal || seenValues.has(optVal)) continue;
        seenValues.add(optVal);

        const vStock = inventoryByVariant.has(Number(v.id))
          ? inventoryByVariant.get(Number(v.id))
          : v.status === "disabled"
            ? 0
            : Number(p.total_stock || 0) > 0
              ? 1
              : 0;
        const vPrice = Math.round(Number(v.sale_price || v.price || effectivePrice));

        variants.push({
          id: String(v.id),
          name: optVal,
          optionTitle:
            Array.isArray(v.options) && v.options[0]?.title
              ? cleanText(v.options[0].title)
              : "Хэмжээ",
          price: vPrice > 0 ? vPrice : effectivePrice,
          stock: vStock,
          inStock: v.status !== "disabled" && vStock > 0,
        });
      }
      variants = sortSizes(variants);
    } else if (Array.isArray(p.all_options) && p.all_options.length > 0) {
      const opt = p.all_options[0];
      const vals = Array.isArray(opt?.values) ? opt.values : [];
      const fallbackInStock = Number(p.total_stock || p.stock || 0) > 0;
      variants = sortSizes(
        vals.map((val, idx) => ({
          id: `${id}-opt-${idx}`,
          name: cleanText(String(val)),
          optionTitle: cleanText(opt.title || "Хэмжээ"),
          price: effectivePrice,
          stock: fallbackInStock ? 1 : 0,
          inStock: fallbackInStock,
        }))
      );
    }

    const computedStock =
      variants.length > 0
        ? variants.reduce((sum, v) => sum + v.stock, 0)
        : productLevelStock !== null
          ? productLevelStock
          : typeof p.total_stock === "number"
            ? p.total_stock
            : typeof p.stock === "number"
              ? p.stock
              : 0;

    const inStock =
      p.status === "disabled" || p.status === "out_of_stock"
        ? false
        : variants.length > 0
          ? variants.some((v) => v.inStock)
          : computedStock > 0;

    const collectionTags = [];
    if (catIds.has(318122)) collectionTags.push("swarovski");
    if (catIds.has(332638)) collectionTags.push("new");
    if (catIds.has(238882) || brandName.toLowerCase().includes("froddo")) collectionTags.push("froddo");
    if (catIds.has(236779) || brandName.toLowerCase().includes("bull")) collectionTags.push("bull-boys");
    if (catIds.has(235965)) collectionTags.push("girls");
    if (catIds.has(235967)) collectionTags.push("boys");
    if (catIds.has(236793) || catIds.has(236798)) collectionTags.push("school");
    if (catIds.has(236791) || catIds.has(236796)) collectionTags.push("boots");
    if (catIds.has(236792) || catIds.has(236794)) collectionTags.push("sneakers");
    if (catIds.has(236790) || catIds.has(236797)) collectionTags.push("sandals");
    if (catIds.has(331585)) collectionTags.push("t-shirt");
    if (brandName.toLowerCase().includes("lelli")) collectionTags.push("lelli-kelly");

    return {
      id,
      slug: String(p.slug || id),
      sku: cleanText(p.sku || p.code || `LK-${id}`),
      name: cleanText(p.name),
      description: stripHtml(p.description || p.short_description || ""),
      price: effectivePrice,
      compareAtPrice,
      discountPercent:
        hasSale && compareAtPrice ? Math.round(((compareAtPrice - effectivePrice) / compareAtPrice) * 100) : 0,
      inStock,
      stock: computedStock,
      categoryIds: Array.from(catIds),
      primaryCategoryId: Number(p.category_id || Array.from(catIds)[0] || 235965),
      brandId,
      brandName,
      collectionTags: Array.from(new Set(collectionTags)),
      isBestseller: bestsellerIds.includes(id),
      isFeatured: Boolean(p.featured),
      thumbnail: rawImgs[0] || "",
      images: rawImgs.slice(0, 8),
      variants,
      videoUrl: cleanText(p.product_video_url || p.video_url || "") || null,
      createdAt: p.created_at || null,
    };
  });

  console.log("6. Converting all product, brand, category, banner, video & article images to local WebP...");
  const productImgUrls = new Set();
  for (const prod of products) {
    if (prod.thumbnail) productImgUrls.add(prod.thumbnail);
    for (const img of prod.images) productImgUrls.add(img);
  }
  console.log(`   Unique product images to convert: ${productImgUrls.size}`);

  let doneCount = 0;
  await runPool(Array.from(productImgUrls), 10, async (url) => {
    await downloadToWebp(url, PROD_IMG_DIR, "/images/products", 900, 82);
    doneCount++;
    if (doneCount % 50 === 0 || doneCount === productImgUrls.size) {
      console.log(`   Converted ${doneCount}/${productImgUrls.size} product images...`);
    }
  });

  for (const prod of products) {
    if (prod.thumbnail) {
      prod.thumbnail = await downloadToWebp(prod.thumbnail, PROD_IMG_DIR, "/images/products", 900, 82);
    }
    const mapped = [];
    for (const img of prod.images) {
      const local = await downloadToWebp(img, PROD_IMG_DIR, "/images/products", 900, 82);
      if (local && !mapped.includes(local)) mapped.push(local);
    }
    prod.images = mapped.length > 0 ? mapped : prod.thumbnail ? [prod.thumbnail] : [];
  }

  const brands = [];
  for (const b of brandsRaw) {
    const cleanName = cleanText(b.name);
    const localImg = b.image ? await downloadToWebp(b.image, BRAND_IMG_DIR, "/images/brands", 420, 84) : null;
    const count = products.filter(
      (p) => p.brandId === Number(b.id) || p.brandName.toLowerCase() === cleanName.toLowerCase()
    ).length;
    brands.push({
      id: Number(b.id),
      name: cleanName,
      image: localImg,
      count,
    });
  }

  const categories = [];
  for (const c of categoriesRaw) {
    const cleanName = cleanText(c.name);
    const localImg = c.image ? await downloadToWebp(c.image, CAT_IMG_DIR, "/images/categories", 560, 84) : null;
    const children = (c.children || []).map((ch) => ({
      id: Number(ch.id),
      name: cleanText(ch.name),
      count: products.filter((p) => p.categoryIds.includes(Number(ch.id))).length,
    }));
    const count = products.filter((p) => p.categoryIds.includes(Number(c.id))).length;
    categories.push({
      id: Number(c.id),
      name: cleanName,
      image: localImg,
      count,
      children,
    });
  }

  const shopLogo = shop?.logo ? await downloadToWebp(shop.logo, MEDIA_IMG_DIR, "/images/media", 400, 88) : null;
  const aboutImage = aboutData.image
    ? await downloadToWebp(aboutData.image, MEDIA_IMG_DIR, "/images/media", 1200, 84)
    : null;

  const banners = [];
  for (const b of bannersRes?.data || []) {
    if (!b?.image || b.status === "disabled") continue;
    const localImg = await downloadToWebp(b.image, MEDIA_IMG_DIR, "/images/media", 1500, 84);
    banners.push({
      id: Number(b.id),
      title: cleanText(b.title || ""),
      image: localImg,
      position: b.position || "home_top",
      mobileBanner: Boolean(b.mobile_banner),
      url: b.url || null,
    });
  }

  const articles = [];
  for (const post of postsRes?.data || []) {
    const localImg = post.image ? await downloadToWebp(post.image, MEDIA_IMG_DIR, "/images/media", 1000, 84) : null;
    let bodyText = stripHtml(post.body || post.content || post.summary || "");
    if (!bodyText && post.id) {
      try {
        const detail = await fetchJson(`${API_BASE}/storefront/posts/${SHOP_ID}/${post.id}`);
        bodyText = stripHtml(detail?.data?.body || detail?.body || "");
      } catch {
        // ignore
      }
    }
    articles.push({
      id: Number(post.id),
      title: cleanText(post.title),
      summary: cleanText(post.summary || bodyText.slice(0, 220)),
      body: bodyText,
      image: localImg,
      isFeatured: Boolean(post.is_featured),
      createdAt: post.created_at || null,
    });
  }

  const productById = new Map(products.map((p) => [p.id, p]));
  const videos = [];
  for (const v of videosRes?.data || []) {
    const imgs = parseJsonSafe(v.images, []);
    const thumbRaw = v.thumbnail || v.poster || imgs[0]?.url || (typeof imgs[0] === "string" ? imgs[0] : null);
    const localThumb = thumbRaw ? await downloadToWebp(thumbRaw, MEDIA_IMG_DIR, "/images/media", 760, 82) : null;
    const pid = v.product_id ? Number(v.product_id) : v.id ? Number(v.id) : null;
    const matched = pid ? productById.get(pid) : null;
    videos.push({
      id: Number(v.id || videos.length + 1),
      productId: matched ? matched.id : pid,
      name: cleanText(v.name || matched?.name || "Lelli Kelly видео"),
      price: matched?.price || 0,
      videoUrl: v.product_video_url || v.video_url || null,
      thumbnail: localThumb || matched?.thumbnail || null,
    });
  }

  const paymentMethods = paymentMethodsRaw.map((m) => ({
    provider: cleanText(m.provider || ""),
    name: cleanText(m.name || ""),
    description: cleanText(m.desktop_desc || m.mobile_desc || ""),
    checkoutStatus: cleanText(m.checkout_status || "disabled"),
  }));

  const catalog = {
    importedAt: new Date().toISOString(),
    source: SHOP_URL,
    shopId: SHOP_ID,
    shop: {
      name: cleanText(shop?.name || "Lelli Kelly"),
      logo: shopLogo,
      phone: cleanText(shop?.phone || "77001075"),
      email: cleanText(shop?.email || "brandmanager@mbfashion.mn"),
      address: cleanText((shop?.address || "Shangri-La Mall, 2 давхар").replace(/^📍\s*/, "")),
      description: cleanText(shop?.description || ""),
      facebookUrl: shop?.facebook_url || "https://www.facebook.com/profile.php?id=100087930933511",
      instagramUrl: shop?.instagram_url || "https://www.instagram.com/lellikelly_mongolia/",
      youtubeUrl: shop?.youtube_url || "https://www.youtube.com/@LelliKellyOfficialChannel",
      deliveryRule: cleanText(shop?.delivery_rule || ""),
      paymentRule: cleanText(shop?.payment_rule || ""),
      termsOfService: cleanText(shop?.terms_of_service || ""),
      paymentMethods,
    },
    about: {
      ...aboutData,
      image: aboutImage,
    },
    campaignImages: CAMPAIGN_SOURCES.map((c) => `/images/campaign/${c.name}`),
    stats: {
      totalProducts: products.length,
      inStockProducts: products.filter((p) => p.inStock).length,
      saleProducts: products.filter((p) => p.discountPercent > 0).length,
      totalVariants: products.reduce((s, p) => s + p.variants.length, 0),
      totalCategories: categories.length,
      totalBrands: brands.length,
      totalVideos: videos.length,
      totalArticles: articles.length,
      swarovskiCount: products.filter((p) => p.categoryIds.includes(318122)).length,
      bullBoysCount: products.filter((p) => p.collectionTags.includes("bull-boys")).length,
      froddoCount: products.filter((p) => p.collectionTags.includes("froddo")).length,
      girlsCount: products.filter((p) => p.categoryIds.includes(235965)).length,
      boysCount: products.filter((p) => p.categoryIds.includes(235967)).length,
      newCollectionCount: products.filter((p) => p.categoryIds.includes(332638)).length,
    },
    bestsellerIds,
    banners,
    categories,
    brands,
    videos,
    articles,
    products,
  };

  const outFile = path.join(DATA_DIR, "catalog.json");
  fs.writeFileSync(outFile, JSON.stringify(catalog, null, 2), "utf-8");

  console.log("DONE! Catalog summary:");
  console.log(JSON.stringify(catalog.stats, null, 2));
}

main().catch((err) => {
  console.error("IMPORT FAILED:", err);
  process.exit(1);
});
