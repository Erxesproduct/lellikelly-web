import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="lk-footer">
      <div className="lk-container">
        {/* Grand Editorial Brand Header */}
        <div className="lk-footer-banner">
          <div className="lk-lace-divider" style={{ marginBottom: 22 }}>
            <span className="lk-pearl-dot" />
            <Sparkles size={14} color="var(--champagne-deep)" />
            <span className="lk-pearl-dot" />
          </div>

          <div
            className="lk-serif"
            style={{
              fontSize: "clamp(40px, 5.2vw, 62px)",
              fontWeight: 600,
              letterSpacing: "0.16em",
              lineHeight: 1,
              color: "var(--cocoa-deep)",
            }}
          >
            {STORE_CONFIG.brandName}
          </div>

          <div
            style={{
              marginTop: 10,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: "0.3em",
              color: "var(--dusty-rose)",
              textTransform: "uppercase",
            }}
          >
            ITALIAN KIDS FASHION · SINCE 1992 · MONGOLIA
          </div>

          <p
            className="lk-serif"
            style={{
              fontSize: 24,
              fontStyle: "italic",
              color: "var(--cherry-rose)",
              margin: "16px auto 0",
              maxWidth: 460,
              lineHeight: 1.25,
            }}
          >
            &ldquo;Every little step deserves to sparkle.&rdquo;
          </p>
        </div>

        {/* Clean 4-Column Magazine Index */}
        <div className="lk-footer-grid">
          {/* Editorial Note & Refined Social Icons */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 16 }}>
              <span className="lk-pearl-dot" /> BOUTIQUE
            </div>
            <p style={{ margin: "0 0 22px", fontSize: 13.5, color: "var(--ink-muted)", lineHeight: 1.72, maxWidth: 300 }}>
              Италийн Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski
              хүүхдийн загварлаг гутлын Монгол дахь албан ёсны дэлгүүр.
            </p>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-social-circle"
                aria-label="Lelli Kelly Mongolia Instagram"
                title="Instagram (@lellikelly_mongolia)"
              >
                <InstagramIcon />
              </a>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-social-circle"
                aria-label="Lelli Kelly Mongolia Facebook"
                title="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={STORE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-social-circle"
                aria-label="Lelli Kelly Official YouTube"
                title="YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 16 }}>
              <span className="lk-pearl-dot" /> ЦУГЛУУЛГУУД
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 11 }}>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.GIRLS}`} className="lk-footer-link">
                  Охидын гутал (Lelli Kelly)
                </Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.BULL_BOYS}`} className="lk-footer-link">
                  Bull Boys — Хөвгүүдийн пүүз
                </Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.FRODDO}`} className="lk-footer-link">
                  Froddo — Байгалийн тав тух
                </Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.SWAROVSKI}`} className="lk-footer-link">
                  Limited Edition with Swarovski
                </Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.NEW_COLLECTION}`} className="lk-footer-link">
                  Шинэ цуглуулга
                </Link>
              </li>
              <li>
                <Link
                  href="/products?sale=1"
                  className="lk-footer-link"
                  style={{ color: "var(--cherry-rose)", fontWeight: 700 }}
                >
                  Хямдралтай бүтээгдэхүүн
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 16 }}>
              <span className="lk-pearl-dot" /> ҮЙЛЧИЛГЭЭ
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 11 }}>
              <li>
                <Link href="/delivery" className="lk-footer-link">
                  Хүргэлт ба тариф (7,000₮)
                </Link>
              </li>
              <li>
                <Link href="/delivery#return-policy" className="lk-footer-link">
                  Буцаах ба солих журам
                </Link>
              </li>
              <li>
                <Link href="/journal" className="lk-footer-link">
                  Хэмжээ сонгох заавар &amp; Зөвлөгөө
                </Link>
              </li>
              <li>
                <Link href="/orders" className="lk-footer-link">
                  Миний захиалга &amp; Баримт
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="lk-footer-link">
                  Хүслийн жагсаалт
                </Link>
              </li>
              <li>
                <Link href="/about" className="lk-footer-link">
                  Бидний тухай
                </Link>
              </li>
            </ul>
          </div>

          {/* Store & Verified Delivery */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 16 }}>
              <span className="lk-pearl-dot" /> ХОЛБОО БАРИХ &amp; ДЭЛГҮҮР
            </div>
            <div style={{ display: "grid", gap: 13, fontSize: 13.5 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <MapPin size={16} strokeWidth={1.8} color="var(--cherry-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--cocoa-deep)" }}>
                    {STORE_CONFIG.storeLocation.address}
                  </strong>
                  <span style={{ color: "var(--ink-muted)" }}>{STORE_CONFIG.storeLocation.city}</span>
                </div>
              </div>
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 700, color: "var(--cocoa-deep)" }}
              >
                <Phone size={15} strokeWidth={1.8} color="var(--cherry-rose)" />
                {STORE_CONFIG.phone}
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                style={{ display: "flex", gap: 10, alignItems: "center" }}
              >
                <Mail size={15} strokeWidth={1.8} color="var(--cherry-rose)" />
                {STORE_CONFIG.email}
              </a>
              <div
                style={{
                  marginTop: 4,
                  padding: "13px 15px",
                  borderRadius: 16,
                  background: "rgba(255, 253, 251, 0.82)",
                  border: "1px solid var(--border-champagne)",
                  fontSize: 12.5,
                  color: "var(--ink-muted)",
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: "var(--cocoa-deep)", display: "block", marginBottom: 3 }}>
                  Хүргэлтийн мэдээлэл
                </strong>
                Улаанбаатар хот: 7,000₮ (2–3 хоногт) · Орон нутагт унаанд тавьж өгнө.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Signature */}
        <div
          style={{
            marginTop: 54,
            paddingTop: 22,
            borderTop: "1px solid rgba(174, 140, 88, 0.24)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 12.5,
            color: "var(--ink-muted)",
          }}
        >
          <div>© {new Date().getFullYear()} Lelli Kelly Mongolia · MB Fashion. Бүх эрх хуулиар хамгаалагдсан.</div>
          <div className="lk-serif" style={{ fontSize: 17, fontStyle: "italic", color: "var(--cocoa-brown)" }}>
            Lelli Kelly — Little Feet. Big Dreams.
          </div>
        </div>
      </div>
    </footer>
  );
}
