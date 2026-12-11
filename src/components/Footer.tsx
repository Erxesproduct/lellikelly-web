import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export function Footer() {
  return (
    <footer className="lk-footer">
      <div className="lk-container">
        <div className="lk-footer-grid">
          {/* Editorial Brand Closing Column */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span className="lk-brand-emblem">
                <Sparkles size={16} />
              </span>
              <div>
                <div className="lk-brand-title" style={{ fontSize: 24 }}>
                  {STORE_CONFIG.brandName}
                </div>
                <div className="lk-brand-sub">ITALIAN KIDS FASHION · SINCE 1992</div>
              </div>
            </div>

            <p
              className="lk-serif"
              style={{
                fontSize: 22,
                fontStyle: "italic",
                color: "var(--cherry-rose)",
                margin: "18px 0 8px",
                lineHeight: 1.2,
              }}
            >
              &ldquo;Every little step deserves to sparkle.&rdquo;
            </p>
            <p style={{ margin: "0 0 18px", fontSize: 13.5, color: "var(--ink-muted)", maxWidth: 340 }}>
              Италийн Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski
              хүүхдийн дээд зэрэглэлийн гутлын Монгол дахь албан ёсны дэлгүүр.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory lk-btn-sm"
              >
                Instagram
              </a>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory lk-btn-sm"
              >
                Facebook
              </a>
              <a
                href={STORE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory lk-btn-sm"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
              ЦУГЛУУЛГУУД
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10, fontSize: 14 }}>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.GIRLS}`}>Охидын гутал (Lelli Kelly)</Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.BULL_BOYS}`}>Bull Boys — Хөвгүүдийн пүүз</Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.FRODDO}`}>Froddo — Байгалийн тав тух</Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.SWAROVSKI}`}>Limited Edition with Swarovski</Link>
              </li>
              <li>
                <Link href={`/products?category=${CATEGORY_IDS.NEW_COLLECTION}`}>Шинэ цуглуулга</Link>
              </li>
              <li>
                <Link href="/products?sale=1" style={{ color: "var(--cherry-rose)", fontWeight: 700 }}>
                  Хямдралтай бүтээгдэхүүн
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
              ҮЙЛЧИЛГЭЭ
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10, fontSize: 14 }}>
              <li>
                <Link href="/delivery">Хүргэлт ба тариф (7,000₮)</Link>
              </li>
              <li>
                <Link href="/delivery#return-policy">Буцаах ба солих журам</Link>
              </li>
              <li>
                <Link href="/journal">Хэмжээ сонгох заавар & Зөвлөгөө</Link>
              </li>
              <li>
                <Link href="/orders">Миний захиалга & Баримт</Link>
              </li>
              <li>
                <Link href="/wishlist">Хүслийн жагсаалт</Link>
              </li>
              <li>
                <Link href="/about">Бидний тухай</Link>
              </li>
            </ul>
          </div>

          {/* Store & Delivery */}
          <div>
            <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
              ХОЛБОО БАРИХ & ДЭЛГҮҮР
            </div>
            <div style={{ display: "grid", gap: 12, fontSize: 13.5 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <MapPin size={16} color="var(--cherry-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: "block", color: "var(--cocoa-deep)" }}>
                    {STORE_CONFIG.storeLocation.address}
                  </strong>
                  <span style={{ color: "var(--ink-muted)" }}>{STORE_CONFIG.storeLocation.city}</span>
                </div>
              </div>
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 700 }}
              >
                <Phone size={15} color="var(--cherry-rose)" />
                {STORE_CONFIG.phone}
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                style={{ display: "flex", gap: 10, alignItems: "center" }}
              >
                <Mail size={15} color="var(--cherry-rose)" />
                {STORE_CONFIG.email}
              </a>
              <div
                style={{
                  marginTop: 4,
                  padding: "12px 14px",
                  borderRadius: 14,
                  background: "var(--pearl-cream)",
                  border: "1px solid var(--border-champagne)",
                  fontSize: 12.5,
                  color: "var(--ink-muted)",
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

        <div
          style={{
            marginTop: 44,
            paddingTop: 20,
            borderTop: "1px solid rgba(179, 143, 89, 0.25)",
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
          <div className="lk-serif" style={{ fontSize: 16, fontStyle: "italic", color: "var(--cocoa-brown)" }}>
            Lelli Kelly — Little Feet. Big Dreams.
          </div>
        </div>
      </div>
    </footer>
  );
}
