"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

const HERO_CAMPAIGNS = [
  {
    id: "crystal-ribbon",
    label: "Crystal Ribbon",
    eyebrow: "PEARL & SATIN EDITION",
    caption: "Lelli Kelly — Саатай, торгон туузан үдээстэй пүүз",
    image: "/images/campaign/campaign-5.webp",
    insetImage: "/images/campaign/campaign-3.webp",
    insetLabel: "Floral Glitter",
    insetHref: `/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}`,
    objectPos: "center 42%",
  },
  {
    id: "star-step",
    label: "Star Sneaker",
    eyebrow: "ITALIAN CAMPAIGN",
    caption: "Lelli Kelly — Гялалзсан одтой загварлаг алхам",
    image: "/images/campaign/campaign-2.webp",
    insetImage: "/images/campaign/campaign-8.webp",
    insetLabel: "Wing Boots",
    insetHref: `/products?category=${CATEGORY_IDS.GIRLS_BOOTS}`,
    objectPos: "60% center",
  },
  {
    id: "cloud-mermaid",
    label: "Dream Cloud",
    eyebrow: "HAND-BEADED CANVAS",
    caption: "Lelli Kelly — Гараар хатгамалсан зуны цуглуулга",
    image: "/images/campaign/campaign-7.webp",
    insetImage: "/images/campaign/campaign-6.webp",
    insetLabel: "Unicorn Canvas",
    insetHref: `/products?category=${CATEGORY_IDS.GIRLS}`,
    objectPos: "center 46%",
  },
  {
    id: "studio-stars",
    label: "Star Studio",
    eyebrow: "COLORFUL GLAMOUR",
    caption: "Lelli Kelly — Өнгөлөг од хатгамалтай пүүз",
    image: "/images/campaign/campaign-1.webp",
    insetImage: "/images/campaign/campaign-4.webp",
    insetLabel: "Sparkle Studio",
    insetHref: `/products?category=${CATEGORY_IDS.NEW_COLLECTION}`,
    objectPos: "center",
  },
];

export function BoutiqueHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_CAMPAIGNS[activeIdx];

  return (
    <section className="lk-hero">
      <div className="lk-container">
        <div className="lk-hero-editorial">
          {/* Left: High-Fashion Editorial Typography with Generous Negative Space */}
          <div className="lk-hero-copy">
            <div className="lk-hero-ribbon">
              <span className="lk-pearl-dot" />
              <span>{STORE_CONFIG.heroEyebrow}</span>
              <span className="lk-pearl-dot" />
            </div>

            <h1 className="lk-hero-h1">
              LITTLE FEET.
              <br />
              <em>BIG DREAMS.</em>
            </h1>

            <p className="lk-hero-sub-mn">{STORE_CONFIG.heroSublineMn}</p>

            <p className="lk-hero-desc">
              1992 онд Италид мэндэлсэн Lelli Kelly-ийн сувд, торгон тууз, гялалзсан гар урлал болон
              Bull Boys, Froddo, Limited Edition with Swarovski-ийн албан ёсны дэлгүүр.
            </p>

            <div className="lk-hero-ctas">
              <Link
                href={`/products?category=${CATEGORY_IDS.GIRLS}`}
                className="lk-btn lk-btn-primary"
              >
                ОХИДЫН ЦУГЛУУЛГА
                <ArrowRight size={15} />
              </Link>
              <Link href="/products" className="lk-btn lk-btn-ivory">
                БҮХ ГУТАЛ ҮЗЭХ
              </Link>
            </div>

            {/* Whisper-Quiet Editorial Signature */}
            <div className="lk-hero-signature">
              <span style={{ color: "var(--cocoa-deep)", fontWeight: 700 }}>
                {CATALOG.products.length} бэлэн загвар
              </span>
              <span className="lk-pearl-dot" />
              <span>Shangri-La Mall, 2 давхар</span>
              <span className="lk-pearl-dot" />
              <span>УБ хүргэлт 7,000₮</span>
            </div>
          </div>

          {/* Right: Grand Fashion Campaign Frame + Pearl Inset + 4-Shot Lookbook Strip */}
          <div className="lk-hero-stage">
            <div className="lk-hero-main-frame">
              <img
                src={current.image}
                alt={current.caption}
                style={{ objectPosition: current.objectPos }}
              />

              {/* Subtle satin vignette */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background:
                    "linear-gradient(to top, rgba(46, 34, 33, 0.24) 0%, transparent 40%, rgba(255, 253, 251, 0.1) 100%)",
                }}
              />

              {/* Floating Editorial Caption Pill */}
              <div className="lk-hero-float-pill">
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    color: "var(--dusty-rose)",
                    textTransform: "uppercase",
                  }}
                >
                  <Sparkles size={11} /> {current.eyebrow}
                </div>
                <div
                  className="lk-serif"
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    lineHeight: 1.15,
                    color: "var(--cocoa-deep)",
                    marginTop: 3,
                  }}
                >
                  {current.caption}
                </div>
              </div>
            </div>

            {/* Floating Pearl-Framed Detail Inset */}
            <Link href={current.insetHref} className="lk-hero-inset-card" aria-label={current.insetLabel}>
              <div style={{ aspectRatio: "1 / 1.06", overflow: "hidden" }}>
                <img
                  src={current.insetImage}
                  alt={current.insetLabel}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div
                style={{
                  padding: "8px 11px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--cocoa-deep)",
                  background: "var(--pearl-white)",
                }}
              >
                <span>{current.insetLabel}</span>
                <ArrowRight size={12} color="var(--cherry-rose)" />
              </div>
            </Link>

            {/* 4-Shot Official Campaign Filmstrip Switcher */}
            <div className="lk-hero-filmstrip" role="tablist" aria-label="Кампанит зураг сонгох">
              {HERO_CAMPAIGNS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  aria-label={item.label}
                  data-active={idx === activeIdx ? "true" : "false"}
                  onClick={() => setActiveIdx(idx)}
                  className="lk-hero-thumb"
                >
                  <img src={item.image} alt={item.label} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
