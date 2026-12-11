"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

const HERO_CAMPAIGNS = [
  {
    id: "star-step",
    label: "Star Sneaker",
    caption: "Lelli Kelly — Гялалзсан одтой пүүз",
    image: "/images/campaign/campaign-2.webp",
  },
  {
    id: "sparkle-crystal",
    label: "Crystal Ribbon",
    caption: "Lelli Kelly — Саатай, туузан үдээстэй загвар",
    image: "/images/campaign/campaign-5.webp",
  },
  {
    id: "cloud-mermaid",
    label: "Mermaid High-Top",
    caption: "Lelli Kelly — Гараар хатгамалсан зуны цуглуулга",
    image: "/images/campaign/campaign-7.webp",
  },
];

export function BoutiqueHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = HERO_CAMPAIGNS[activeIdx];

  return (
    <section className="lk-hero">
      <div className="lk-container">
        <div className="lk-hero-grid">
          {/* Editorial Copy */}
          <div className="lk-hero-copy">
            <div className="lk-hero-ribbon">
              <Sparkles size={13} />
              <span>{STORE_CONFIG.heroEyebrow}</span>
            </div>

            <h1 className="lk-hero-h1">
              LITTLE FEET.
              <br />
              <em>BIG DREAMS.</em>
            </h1>

            <p className="lk-hero-sub-mn">{STORE_CONFIG.heroSublineMn}</p>

            <p className="lk-hero-desc">
              1992 онд Италид үүсгэн байгуулагдсан Lelli Kelly, хөвгүүдийн Bull Boys, байгалийн
              тав тухтай Froddo болон Limited Edition with Swarovski-ийн албан ёсны коллекц.
            </p>

            <div className="lk-hero-ctas">
              <Link
                href={`/products?category=${CATEGORY_IDS.GIRLS}`}
                className="lk-btn lk-btn-primary"
              >
                ОХИДЫН ЦУГЛУУЛГА
                <ArrowRight size={16} />
              </Link>
              <Link href="/products" className="lk-btn lk-btn-ivory">
                БҮХ ГУТАЛ ҮЗЭХ
              </Link>
            </div>

            {/* Verified Boutique Metrics */}
            <div className="lk-hero-meta">
              <div className="lk-hero-stat">
                <strong>{CATALOG.stats.totalProducts}</strong>
                <span>Бодит бэлэн загвар</span>
              </div>
              <div className="lk-hero-stat">
                <strong>4 ертөнц</strong>
                <span>Lelli Kelly · Bull Boys · Froddo · Swarovski</span>
              </div>
              <div className="lk-hero-stat">
                <strong>Shangri-La</strong>
                <span>2 давхар · УБ хүргэлт 7,000₮</span>
              </div>
            </div>
          </div>

          {/* Asymmetrical Layered Fashion Campaign Stage */}
          <div className="lk-hero-stage">
            <div className="lk-hero-main-frame">
              <img
                src={current.image}
                alt={current.caption}
                style={{ objectPosition: activeIdx === 0 ? "58% center" : "center" }}
              />
              <div className="lk-hero-float-pill">
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 10.5,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      color: "var(--cherry-rose)",
                      textTransform: "uppercase",
                    }}
                  >
                    ITALIAN FASHION CAMPAIGN
                  </div>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: "var(--cocoa-deep)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {current.caption}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                  {HERO_CAMPAIGNS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={item.label}
                      onClick={() => setActiveIdx(idx)}
                      style={{
                        width: idx === activeIdx ? 22 : 9,
                        height: 9,
                        borderRadius: 999,
                        border: "none",
                        background: idx === activeIdx ? "var(--cherry-rose)" : "rgba(81,65,63,0.22)",
                        cursor: "pointer",
                        transition: "width 0.25s ease, background-color 0.25s ease",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lk-hero-side-stack">
              <Link
                href={`/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}`}
                className="lk-hero-inset"
                style={{ display: "block" }}
              >
                <img
                  src="/images/campaign/campaign-5.webp"
                  alt="Lelli Kelly Crystal & Ribbon Sneaker"
                />
                <span
                  className="lk-pill"
                  style={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    background: "rgba(255, 250, 245, 0.92)",
                    color: "var(--cocoa-deep)",
                  }}
                >
                  Sparkle Sneakers →
                </span>
              </Link>

              <Link
                href={`/products?category=${CATEGORY_IDS.GIRLS_BOOTS}`}
                className="lk-hero-inset"
                style={{ display: "block" }}
              >
                <img
                  src="/images/campaign/campaign-8.webp"
                  alt="Lelli Kelly Wing Boots"
                />
                <span
                  className="lk-pill"
                  style={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    background: "rgba(255, 250, 245, 0.92)",
                    color: "var(--cherry-rose-dark)",
                  }}
                >
                  Wing &amp; Boots →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
