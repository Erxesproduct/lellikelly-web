"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { CATALOG, CATEGORY_IDS } from "@/lib/catalog";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG.products.slice(0, 6);
    return CATALOG.products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.variants.some((v) => v.name.toLowerCase() === q)
      )
      .slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 120,
        background: "rgba(54, 41, 39, 0.48)",
        backdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "64px 16px 24px",
      }}
      onClick={closeSearch}
    >
      <div
        style={{
          width: "min(760px, 100%)",
          background: "var(--pearl-cream)",
          border: "1px solid var(--border-champagne)",
          borderRadius: 28,
          boxShadow: "var(--shadow-float)",
          overflow: "hidden",
          maxHeight: "82vh",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "#ffffff",
          }}
        >
          <Search size={19} color="var(--cherry-rose)" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Гутлын нэр, брэнд (Lelli Kelly, Bull Boys, Froddo), код эсвэл размер (жишээ: 28)..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              fontSize: 15,
              background: "transparent",
              color: "var(--cocoa-deep)",
            }}
          />
          <button type="button" className="lk-icon-btn" aria-label="Хаах" onClick={closeSearch}>
            <X size={17} />
          </button>
        </div>

        {/* Quick collection pills */}
        <div
          style={{
            padding: "12px 20px",
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            borderBottom: "1px solid var(--border)",
          }}
        >
          {[
            { label: "Охидын гутал", href: `/products?category=${CATEGORY_IDS.GIRLS}` },
            { label: "Bull Boys", href: `/products?category=${CATEGORY_IDS.BULL_BOYS}` },
            { label: "Froddo", href: `/products?category=${CATEGORY_IDS.FRODDO}` },
            { label: "Swarovski Limited", href: `/products?category=${CATEGORY_IDS.SWAROVSKI}` },
            { label: "Сургуулийн гутал", href: `/products?category=${CATEGORY_IDS.GIRLS_SCHOOL}` },
            { label: "Хямдрал", href: "/products?sale=1" },
          ].map((chip) => (
            <Link
              key={chip.label}
              href={chip.href}
              onClick={closeSearch}
              className="lk-pill"
              style={{
                background: "#ffffff",
                border: "1px solid var(--border-champagne)",
                color: "var(--cocoa-deep)",
                padding: "6px 12px",
              }}
            >
              {chip.label}
            </Link>
          ))}
        </div>

        {/* Results */}
        <div style={{ padding: "16px 20px 22px", overflowY: "auto", display: "grid", gap: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-muted)" }}>
            {query.trim() ? `Илэрц (${results.length})` : "Онцлох бүтээгдэхүүнүүд"}
          </div>
          {results.length === 0 ? (
            <div style={{ padding: "26px 12px", textAlign: "center", color: "var(--ink-muted)" }}>
              &ldquo;{query}&rdquo; хайлтаар бүтээгдэхүүн олдсонгүй.
            </div>
          ) : (
            results.map((prod) => (
              <Link
                key={prod.id}
                href={`/products/${prod.id}`}
                onClick={closeSearch}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: 10,
                  borderRadius: 16,
                  background: "#ffffff",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 12,
                    background: "var(--soft-ivory)",
                    padding: 5,
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={prod.thumbnail}
                    alt={prod.name}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "var(--cherry-rose)" }}>
                    {prod.brandName} · {prod.sku}
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "var(--cocoa-deep)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {prod.name}
                  </div>
                  {prod.variants.length > 0 && (
                    <div style={{ fontSize: 11.5, color: "var(--ink-muted)" }}>
                      Хэмжээ: {prod.variants.map((v) => v.name).slice(0, 6).join(", ")}
                    </div>
                  )}
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <strong style={{ fontSize: 14.5, color: "var(--cocoa-deep)" }}>
                    {formatMnt(prod.price)}
                  </strong>
                  {prod.compareAtPrice && (
                    <div style={{ fontSize: 11.5, color: "var(--ink-muted)", textDecoration: "line-through" }}>
                      {formatMnt(prod.compareAtPrice)}
                    </div>
                  )}
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
