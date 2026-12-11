import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata = {
  title: "Бидний тухай | LELLI KELLY MONGOLIA",
  description: "1992 онд Италид үүсгэн байгуулагдсан Lelli Kelly брэндийн түүх болон Shangri-La Mall 2 давхрын албан ёсны дэлгүүр.",
};

export default function AboutPage() {
  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">
              <Sparkles size={12} /> ITALIAN HERITAGE · SINCE 1992
            </div>
            <h1 className="lk-section-title">Lelli Kelly Mongolia</h1>
          </div>
          <Link href="/products" className="lk-btn lk-btn-primary">
            Цуглуулга үзэх
          </Link>
        </div>

        <div className="lk-pdp-grid" style={{ alignItems: "center", marginBottom: 48 }}>
          <div
            style={{
              borderRadius: 28,
              overflow: "hidden",
              border: "1.5px solid var(--border-champagne)",
              boxShadow: "var(--shadow-float)",
            }}
          >
            <img
              src={CATALOG.about.image || "/images/campaign/campaign-2.webp"}
              alt="Lelli Kelly брендийн тухай"
              style={{ width: "100%", height: "auto", objectFit: "cover" }}
            />
          </div>

          <div className="lk-card">
            <h2 className="lk-serif" style={{ margin: "0 0 14px", fontSize: 32, color: "var(--cocoa-deep)" }}>
              {CATALOG.about.title}
            </h2>
            <div style={{ fontSize: 14.5, lineHeight: 1.8, color: "var(--cocoa-brown)", whiteSpace: "pre-line" }}>
              {CATALOG.about.body}
            </div>
          </div>
        </div>

        {/* Store Location Card */}
        <div
          className="lk-card"
          style={{
            background: "linear-gradient(135deg, #fff8f0 0%, #f8dde5 55%, #f3e8d6 100%)",
            borderColor: "var(--border-champagne)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
            alignItems: "center",
          }}
        >
          <div>
            <div className="lk-eyebrow">OFFICIAL BOUTIQUE</div>
            <h2 className="lk-serif" style={{ margin: "8px 0 8px", fontSize: 34, color: "var(--cocoa-deep)" }}>
              {STORE_CONFIG.storeLocation.address}
            </h2>
            <p style={{ margin: 0, fontSize: 14.5, color: "var(--cocoa-brown)" }}>
              {STORE_CONFIG.storeLocation.note}
            </p>
          </div>
          <div style={{ display: "grid", gap: 12, fontSize: 15 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <MapPin size={18} color="var(--cherry-rose)" />
              <strong>{STORE_CONFIG.storeLocation.city} · {STORE_CONFIG.storeLocation.address}</strong>
            </div>
            <a href={`tel:${STORE_CONFIG.phone}`} style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Phone size={18} color="var(--cherry-rose)" />
              <strong>{STORE_CONFIG.phone}</strong>
            </a>
            <a href={`mailto:${STORE_CONFIG.email}`} style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Mail size={18} color="var(--cherry-rose)" />
              <span>{STORE_CONFIG.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
