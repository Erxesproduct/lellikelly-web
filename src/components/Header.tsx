"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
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
  onTriggerEnter,
  onTriggerToggle,
  onCloseImmediate,
}: {
  megaOpen: boolean;
  onTriggerEnter: () => void;
  onTriggerToggle: () => void;
  onCloseImmediate: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <nav className="lk-nav" aria-label="Үндсэн цэс">
      {DESKTOP_NAV.map((item) => {
        const isActive = isNavItemActive(item, pathname, searchParams);
        if (item.hasMega) {
          return (
            <div key={item.label} className="lk-nav-item" onMouseEnter={onTriggerEnter}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="menu"
                className="lk-nav-link"
                data-active={megaOpen || isActive ? "true" : "false"}
                onClick={onTriggerToggle}
                style={{ border: "none", background: "transparent", cursor: "pointer" }}
              >
                <span>{item.label}</span>
                <ChevronDown
                  size={12}
                  strokeWidth={2}
                  style={{
                    transform: megaOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.24s ease",
                  }}
                />
              </button>
            </div>
          );
        }
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`lk-nav-link ${item.isSale ? "lk-nav-link-sale" : ""}`}
            data-active={isActive ? "true" : "false"}
            onClick={onCloseImmediate}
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
  const [megaPinned, setMegaPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shellRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaHover = useCallback(() => {
    clearCloseTimer();
    setMegaOpen(true);
  }, [clearCloseTimer]);

  const scheduleCloseHover = useCallback(() => {
    if (megaPinned) return;
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 280);
  }, [clearCloseTimer, megaPinned]);

  const closeImmediate = useCallback(() => {
    clearCloseTimer();
    setMegaOpen(false);
    setMegaPinned(false);
  }, [clearCloseTimer]);

  const toggleMegaClick = useCallback(() => {
    clearCloseTimer();
    setMegaOpen((prev) => {
      if (prev && megaPinned) {
        setMegaPinned(false);
        return false;
      }
      setMegaPinned(true);
      return true;
    });
  }, [clearCloseTimer, megaPinned]);

  useEffect(() => {
    if (!megaOpen) return;
    function handleOutside(e: MouseEvent) {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) {
        closeImmediate();
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") closeImmediate();
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [megaOpen, closeImmediate]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  return (
    <>
      <header className="lk-header-wrap">
        <div
          ref={shellRef}
          className="lk-header-shell"
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleCloseHover}
        >
          {/* Left: Mobile Trigger + Couture Brand Wordmark */}
          <div className="lk-header-left">
            <button
              type="button"
              className="lk-icon-btn lk-mobile-trigger"
              aria-label="Цэс нээх"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={17} strokeWidth={1.8} />
            </button>

            <Link href="/" className="lk-brand" onClick={closeImmediate}>
              <span className="lk-brand-emblem" aria-hidden="true">
                <Sparkles size={15} strokeWidth={1.7} />
              </span>
              <span className="lk-brand-wordmark">
                <span className="lk-brand-title">{STORE_CONFIG.brandName}</span>
                <span className="lk-brand-sub">ITALIA · {STORE_CONFIG.brandSubtitle}</span>
              </span>
            </Link>
          </div>

          {/* Center: Refined Boutique Navigation */}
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
            <DesktopNavLinks
              megaOpen={megaOpen}
              onTriggerEnter={openMegaHover}
              onTriggerToggle={toggleMegaClick}
              onCloseImmediate={closeImmediate}
            />
          </Suspense>

          {/* Right: Refined Boutique Action Icons */}
          <div className="lk-nav-actions">
            <button
              type="button"
              className="lk-icon-btn"
              aria-label="Хайлт"
              onClick={() => {
                closeImmediate();
                openSearch();
              }}
            >
              <Search size={16} strokeWidth={1.8} />
            </button>

            <Link href="/wishlist" className="lk-icon-btn" aria-label="Хүслийн жагсаалт" onClick={closeImmediate}>
              <Heart size={16} strokeWidth={1.8} />
              {wishlist.length > 0 && <span className="lk-badge-count">{wishlist.length}</span>}
            </Link>

            <Link
              href="/orders"
              className="lk-icon-btn"
              aria-label="Миний захиалгууд"
              title="Миний захиалгууд ба баримт"
              onClick={closeImmediate}
            >
              <User size={16} strokeWidth={1.8} />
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
              onClick={() => {
                closeImmediate();
                openCart();
              }}
              style={{
                background: cartCount > 0 ? "var(--cherry-rose)" : undefined,
                color: cartCount > 0 ? "#ffffff" : undefined,
                borderColor: cartCount > 0 ? "var(--cherry-rose)" : undefined,
              }}
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              {cartCount > 0 && <span className="lk-badge-count">{cartCount}</span>}
            </button>
          </div>

          {/* Couture Satin Mega Menu with Zero-Gap Hover Bridge */}
          {megaOpen && (
            <div
              className="lk-mega-bridge"
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleCloseHover}
            >
              <div className="lk-mega-panel">
                <div>
                  <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
                    <span className="lk-pearl-dot" /> БРЭНД БА ЦУГЛУУЛГА
                  </div>
                  <div style={{ display: "grid", gap: 9 }}>
                    {[
                      {
                        title: "Lelli Kelly — Охидын ертөнц",
                        sub: "Италийн гялалзсан загвар, гар урлал",
                        href: "/products?brand=lelli-kelly",
                        dot: "linear-gradient(135deg, #f6dbe4, #dfd2f2)",
                      },
                      {
                        title: "Bull Boys — Хөвгүүдийн пүүз",
                        sub: "Эрч хүчтэй, спортлог загвар",
                        href: `/products?category=${CATEGORY_IDS.BULL_BOYS}`,
                        dot: "linear-gradient(135deg, #c6e2f4, #2563eb)",
                      },
                      {
                        title: "Froddo — Байгалийн тав тух",
                        sub: "Хүүхэд, эмэгтэй, эрэгтэй гутал",
                        href: `/products?category=${CATEGORY_IDS.FRODDO}`,
                        dot: "linear-gradient(135deg, #e7decb, #56664a)",
                      },
                      {
                        title: "Limited Edition with Swarovski",
                        sub: "Тусгай талст чимэглэлтэй коллекц",
                        href: `/products?category=${CATEGORY_IDS.SWAROVSKI}`,
                        dot: "linear-gradient(135deg, #fffefa, #d6b683)",
                      },
                    ].map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={closeImmediate}
                        className="lk-mega-link"
                      >
                        <span
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: "50%",
                            background: item.dot,
                            border: "1px solid rgba(76,59,58,0.18)",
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
                  <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
                    <span className="lk-pearl-dot" /> АНГИЛАЛ
                  </div>
                  <div style={{ display: "grid", gap: 4 }}>
                    {[
                      { label: "Охидын сургуулийн гутал", href: `/products?category=${CATEGORY_IDS.GIRLS_SCHOOL}` },
                      { label: "Охидын пүүз & кет", href: `/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}` },
                      { label: "Охидын хагас түрийтэй гутал", href: `/products?category=${CATEGORY_IDS.GIRLS_BOOTS}` },
                      { label: "Охидын сандаал", href: `/products?category=${CATEGORY_IDS.GIRLS_SANDALS}` },
                      { label: "Хөвгүүдийн гутал & пүүз", href: `/products?category=${CATEGORY_IDS.BOYS}` },
                      { label: "T-Shirt", href: `/products?category=${CATEGORY_IDS.TSHIRT}` },
                      { label: "Хэмжээний заавар & Зөвлөгөө", href: "/journal" },
                      { label: "Хүргэлт ба буцаах журам", href: "/delivery" },
                    ].map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={closeImmediate}
                        className="lk-mega-text-link"
                      >
                        <span>{link.label}</span>
                        <ChevronRight size={13} opacity={0.45} />
                      </Link>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    position: "relative",
                    borderRadius: 22,
                    overflow: "hidden",
                    border: "1px solid var(--border-champagne)",
                    minHeight: 255,
                    boxShadow: "var(--shadow-soft)",
                  }}
                >
                  <img
                    src="/images/campaign/campaign-5.webp"
                    alt="Lelli Kelly Pearl & Ribbon Collection"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(46,34,33,0.82) 0%, rgba(46,34,33,0.12) 60%)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      padding: 20,
                      color: "#ffffff",
                    }}
                  >
                    <span style={{ fontSize: 10, letterSpacing: "0.22em", fontWeight: 700, color: "var(--champagne)" }}>
                      ITALIAN COQUETTE · NEW SEASON
                    </span>
                    <div
                      className="lk-serif"
                      style={{ fontSize: 27, fontStyle: "italic", fontWeight: 600, lineHeight: 1.08, margin: "4px 0 12px" }}
                    >
                      The Sparkle Collection
                    </div>
                    <Link
                      href={`/products?category=${CATEGORY_IDS.NEW_COLLECTION}`}
                      onClick={closeImmediate}
                      className="lk-btn lk-btn-ivory lk-btn-sm"
                      style={{ alignSelf: "flex-start" }}
                    >
                      Шинэ цуглуулга үзэх
                    </Link>
                  </div>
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
            background: "rgba(46, 34, 33, 0.45)",
            backdropFilter: "blur(8px)",
            display: "flex",
          }}
          onClick={() => setMobileOpen(false)}
        >
          <div
            style={{
              width: "min(340px, 88vw)",
              height: "100%",
              background: "var(--pearl-white)",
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
                <X size={17} />
              </button>
            </div>

            <div style={{ display: "grid", gap: 6, marginTop: 18 }}>
              {DESKTOP_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    padding: "13px 15px",
                    borderRadius: 14,
                    fontSize: 13.5,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    background: item.isSale ? "var(--powder-pink)" : "var(--pearl-cream)",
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
                marginTop: 22,
                paddingTop: 18,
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
