"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface NavItem {
  label: string;
  href: string;
  hasMega?: boolean;
  isSale?: boolean;
  match?: {
    path?: string;
    category?: string;
    brand?: string;
    sale?: string;
  };
}

const DESKTOP_NAV: NavItem[] = [
  { label: "НҮҮР", href: "/", match: { path: "/" } },
  { label: "LELLI KELLY", href: "/products?brand=lelli-kelly", hasMega: true, match: { brand: "lelli-kelly" } },
  { label: "ОХИДЫН ГУТАЛ", href: `/products?category=${CATEGORY_IDS.GIRLS}`, match: { category: String(CATEGORY_IDS.GIRLS) } },
  { label: "ХӨВГҮҮДИЙН ГУТАЛ", href: `/products?category=${CATEGORY_IDS.BOYS}`, match: { category: String(CATEGORY_IDS.BOYS) } },
  { label: "FRODDO", href: `/products?category=${CATEGORY_IDS.FRODDO}`, match: { category: String(CATEGORY_IDS.FRODDO) } },
  { label: "LIMITED EDITION", href: `/products?category=${CATEGORY_IDS.SWAROVSKI}`, match: { category: String(CATEGORY_IDS.SWAROVSKI) } },
  { label: "ШИНЭ ЦУГЛУУЛГА", href: `/products?category=${CATEGORY_IDS.NEW_COLLECTION}`, match: { category: String(CATEGORY_IDS.NEW_COLLECTION) } },
  { label: "ХЯМДРАЛ", href: "/products?sale=1", isSale: true, match: { sale: "1" } },
];

function isNavItemActive(
  item: NavItem,
  pathname: string,
  searchParams: ReturnType<typeof useSearchParams>
): boolean {
  if (!item.match) return false;
  if (item.match.path) return pathname === item.match.path;
  if (pathname !== "/products") return false;
  if (item.match.category) return searchParams.get("category") === item.match.category;
  if (item.match.brand) return searchParams.get("brand") === item.match.brand;
  if (item.match.sale) return searchParams.get("sale") === item.match.sale;
  return false;
}

function DesktopNavLinks({
  megaOpen,
  setMegaOpen,
}: {
  megaOpen: boolean;
  setMegaOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <nav className="lk-nav" aria-label="Үндсэн цэс">
      {DESKTOP_NAV.map((item) => {
        const isActive = isNavItemActive(item, pathname, searchParams);
        if (item.hasMega) {
          return (
            <div
              key={item.label}
              className="lk-nav-item"
              onMouseEnter={() => setMegaOpen(true)}
            >
              <Link
                href={item.href}
                className="lk-nav-link"
                data-active={megaOpen || isActive ? "true" : "false"}
                onClick={() => setMegaOpen(false)}
              >
                <span>{item.label}</span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: megaOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s ease",
                  }}
                />
              </Link>
            </div>
          );
        }
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`lk-nav-link ${item.isSale ? "lk-nav-link-sale" : ""}`}
            data-active={isActive ? "true" : "false"}
            onMouseEnter={() => setMegaOpen(false)}
            onClick={() => setMegaOpen(false)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Header() {
  const { cartCount, wishlist, orders, openCart, openSearch } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="lk-header-wrap">
        <div
          className="lk-header-shell"
          onMouseLeave={() => setMegaOpen(false)}
        >
          {/* Left: Mobile Trigger + Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <button
              type="button"
              className="lk-icon-btn lk-mobile-trigger"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={18} />
            </button>

            <Link href="/" className="lk-brand" onClick={() => setMegaOpen(false)}>
              <span className="lk-brand-emblem" aria-hidden="true">
                <Sparkles size={16} strokeWidth={1.9} />
              </span>
              <span className="lk-brand-wordmark">
                <span className="lk-brand-title">{STORE_CONFIG.brandName}</span>
                <span className="lk-brand-sub">ITALIA · {STORE_CONFIG.brandSubtitle}</span>
              </span>
            </Link>
          </div>

          {/* Center: Desktop Boutique Navigation */}
          <Suspense
            fallback={
              <nav className="lk-nav" aria-label="Үндсэн цэс">
                {DESKTOP_NAV.map((item) => (
                  <Link key={item.label} href={item.href} className="lk-nav-link">
                    {item.label}
                  </Link>
                ))}
              </nav>
            }
          >
            <DesktopNavLinks megaOpen={megaOpen} setMegaOpen={setMegaOpen} />
          </Suspense>

          {/* Right: Boutique Actions */}
          <div className="lk-nav-actions">
            <button
              type="button"
              className="lk-icon-btn"
              aria-label="Хайлт"
              onClick={openSearch}
            >
              <Search size={17} />
            </button>

            <Link
              href="/wishlist"
              className="lk-icon-btn"
              aria-label="Хүслийн жагсаалт"
            >
              <Heart size={17} />
              {wishlist.length > 0 && (
                <span className="lk-badge-count">{wishlist.length}</span>
              )}
            </Link>

            <Link
              href="/orders"
              className="lk-icon-btn"
              aria-label="Миний захиалгууд"
              title="Миний захиалгууд ба баримт"
            >
              <User size={17} />
              {orders.length > 0 && (
                <span className="lk-badge-count" style={{ background: "var(--cocoa-deep)" }}>
                  {orders.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="lk-icon-btn"
              aria-label="Сагс"
              onClick={openCart}
              style={{
                background: cartCount > 0 ? "var(--cherry-rose)" : undefined,
                color: cartCount > 0 ? "#ffffff" : undefined,
                borderColor: cartCount > 0 ? "var(--cherry-rose)" : undefined,
              }}
            >
              <ShoppingBag size={17} />
              {cartCount > 0 && <span className="lk-badge-count">{cartCount}</span>}
            </button>
          </div>

          {/* Signature Boutique Mega Menu */}
          {megaOpen && (
            <div
              className="lk-mega-panel"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <div>
                <div className="lk-eyebrow" style={{ marginBottom: 12 }}>
                  <Sparkles size={12} /> БРЭНД БА ЦУГЛУУЛГА
                </div>
                <div style={{ display: "grid", gap: 8 }}>
                  {[
                    {
                      title: "Lelli Kelly — Охидын ертөнц",
                      sub: "Италийн гялалзсан загвар, гар урлал",
                      href: "/products?brand=lelli-kelly",
                      dot: "#f4c6d5",
                    },
                    {
                      title: "Bull Boys — Хөвгүүдийн пүүз",
                      sub: "Хөдөлгөөнтэй, спортлог, бат бөх",
                      href: `/products?category=${CATEGORY_IDS.BULL_BOYS}`,
                      dot: "#c6e2f4",
                    },
                    {
                      title: "Froddo — Байгалийн тав тух",
                      sub: "Хүүхэд, эмэгтэй, эрэгтэй цэвэр арьсан гутал",
                      href: `/products?category=${CATEGORY_IDS.FRODDO}`,
                      dot: "#d7decb",
                    },
                    {
                      title: "Limited Edition with Swarovski",
                      sub: "Тусгай гялалзсан коллекц",
                      href: `/products?category=${CATEGORY_IDS.SWAROVSKI}`,
                      dot: "#e8d6b9",
                    },
                  ].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMegaOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "10px 12px",
                        borderRadius: 14,
                        background: "var(--pearl-cream)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <span
                        style={{
                          width: 14,
                          height: 14,
                          borderRadius: "50%",
                          background: item.dot,
                          border: "1px solid rgba(81,65,63,0.18)",
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--cocoa-deep)" }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: 11.5, color: "var(--ink-muted)" }}>{item.sub}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="lk-eyebrow" style={{ marginBottom: 12 }}>
                  АНГИЛАЛ
                </div>
                <div style={{ display: "grid", gap: 6 }}>
                  {[
                    { label: "Охидын сургуулийн гутал", href: `/products?category=${CATEGORY_IDS.GIRLS_SCHOOL}` },
                    { label: "Охидын пүүз & кет", href: `/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}` },
                    { label: "Охидын хагас түрийтэй гутал", href: `/products?category=${CATEGORY_IDS.GIRLS_BOOTS}` },
                    { label: "Охидын сандаал", href: `/products?category=${CATEGORY_IDS.GIRLS_SANDALS}` },
                    { label: "Хөвгүүдийн гутал & пүүз", href: `/products?category=${CATEGORY_IDS.BOYS}` },
                    { label: "T-Shirt", href: `/products?category=${CATEGORY_IDS.TSHIRT}` },
                    { label: "Хэмжээ сонгох заавар & Зөвлөгөө", href: "/journal" },
                    { label: "Хүргэлт ба буцаах журам", href: "/delivery" },
                  ].map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMegaOpen(false)}
                      style={{
                        padding: "7px 10px",
                        borderRadius: 10,
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--cocoa-brown)",
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid var(--border-champagne)",
                  minHeight: 240,
                }}
              >
                <img
                  src="/images/campaign/campaign-5.webp"
                  alt="Lelli Kelly Sparkle Collection"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(54,41,39,0.78) 0%, rgba(54,41,39,0.08) 65%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: 18,
                    color: "#ffffff",
                  }}
                >
                  <span style={{ fontSize: 10.5, letterSpacing: "0.18em", fontWeight: 700, opacity: 0.9 }}>
                    NEW SEASON · ITALIA
                  </span>
                  <div className="lk-serif" style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.1, margin: "4px 0 10px" }}>
                    The Sparkle Collection
                  </div>
                  <Link
                    href={`/products?category=${CATEGORY_IDS.NEW_COLLECTION}`}
                    onClick={() => setMegaOpen(false)}
                    className="lk-btn lk-btn-ivory lk-btn-sm"
                    style={{ alignSelf: "flex-start" }}
                  >
                    Шинэ цуглуулга үзэх
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Dedicated Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(54, 41, 39, 0.44)",
            backdropFilter: "blur(6px)",
            display: "flex",
          }}
          onClick={() => setMobileOpen(false)}
        >
          <div
            style={{
              width: "min(340px, 88vw)",
              height: "100%",
              background: "var(--pearl-cream)",
              borderRight: "1px solid var(--border-champagne)",
              padding: "20px 20px 28px",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingBottom: 16,
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div className="lk-brand">
                <span className="lk-brand-emblem">
                  <Sparkles size={15} />
                </span>
                <span className="lk-brand-wordmark">
                  <span className="lk-brand-title" style={{ fontSize: 18 }}>
                    {STORE_CONFIG.brandName}
                  </span>
                  <span className="lk-brand-sub">ITALIA · MONGOLIA</span>
                </span>
              </div>
              <button
                type="button"
                className="lk-icon-btn"
                aria-label="Цэс хаах"
                onClick={() => setMobileOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gap: 6, marginTop: 18 }}>
              {DESKTOP_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "13px 14px",
                    borderRadius: 14,
                    fontSize: 14,
                    fontWeight: 700,
                    background: item.isSale ? "var(--powder-pink)" : "rgba(255,255,255,0.72)",
                    color: item.isSale ? "var(--cherry-rose-dark)" : "var(--cocoa-deep)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: "1px solid var(--border)",
                display: "grid",
                gap: 8,
              }}
            >
              <div className="lk-eyebrow" style={{ marginBottom: 4 }}>
                МЭДЭЭЛЭЛ &amp; ҮЙЛЧИЛГЭЭ
              </div>
              {[
                { label: "Хэмжээ сонгох заавар & Зөвлөгөө", href: "/journal" },
                { label: "Хүргэлт ба буцаах журам", href: "/delivery" },
                { label: "Бидний тухай · Shangri-La Mall", href: "/about" },
                { label: `Миний захиалгууд (${orders.length})`, href: "/orders" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ padding: "8px 4px", fontSize: 13.5, fontWeight: 600, color: "var(--cocoa-brown)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div
              style={{
                marginTop: "auto",
                paddingTop: 18,
                fontSize: 12.5,
                color: "var(--ink-muted)",
              }}
            >
              <div style={{ fontWeight: 700, color: "var(--cocoa-deep)" }}>
                {STORE_CONFIG.storeLocation.address}
              </div>
              <div>Утас: {STORE_CONFIG.phone}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
