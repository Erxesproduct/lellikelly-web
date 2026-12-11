"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Sparkles, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

interface ProductCardProps {
  product: Product;
  theme?: "default" | "bull-boys" | "froddo" | "swarovski";
}

export function ProductCard({ product, theme }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [sizePickerOpen, setSizePickerOpen] = useState(false);

  const resolvedTheme =
    theme ||
    (product.collectionTags.includes("swarovski")
      ? "swarovski"
      : product.collectionTags.includes("bull-boys")
        ? "bull-boys"
        : product.collectionTags.includes("froddo")
          ? "froddo"
          : "default");

  const isDark = resolvedTheme === "bull-boys";
  const wishlisted = isWishlisted(product.id);
  const availableVariants = product.variants.filter((v) => v.inStock);
  const hoverImage = product.images.length > 1 ? product.images[1] : null;

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    if (availableVariants.length === 0) {
      addToCart(product, 1);
      return;
    }
    if (availableVariants.length === 1) {
      addToCart(product, 1, availableVariants[0]);
      return;
    }
    setSizePickerOpen((prev) => !prev);
  }

  return (
    <article className="lk-product-card" data-theme={resolvedTheme}>
      {/* Clean Prominent Studio Image Frame */}
      <div className="lk-product-media">
        <Link
          href={`/products/${product.id}`}
          style={{ display: "block", width: "100%", height: "100%", position: "relative" }}
        >
          <img
            src={product.thumbnail}
            alt={product.name}
            loading="lazy"
            className={`lk-product-img ${hoverImage ? "lk-product-img-has-hover" : ""}`}
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt={`${product.name} — нэмэлт өнцөг`}
              loading="lazy"
              className="lk-product-img-hover"
            />
          )}
        </Link>

        {/* Delicate Editorial Sale / Collection Tag */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            zIndex: 3,
          }}
        >
          {product.discountPercent > 0 && (
            <span
              className="lk-pill"
              style={{
                background: "rgba(184, 75, 110, 0.92)",
                color: "#ffffff",
                backdropFilter: "blur(6px)",
              }}
            >
              -{product.discountPercent}%
            </span>
          )}
          {product.collectionTags.includes("swarovski") && (
            <span
              className="lk-pill"
              style={{
                background: "rgba(255, 254, 250, 0.94)",
                color: "var(--sw-gold)",
                border: "1px solid var(--border-champagne)",
              }}
            >
              <Sparkles size={10} /> SWAROVSKI
            </span>
          )}
          {!product.collectionTags.includes("swarovski") &&
            product.collectionTags.includes("new") &&
            product.discountPercent === 0 && (
              <span
                className="lk-pill"
                style={{
                  background: "rgba(255, 253, 251, 0.94)",
                  color: "var(--cocoa-deep)",
                  border: "1px solid var(--border-champagne)",
                }}
              >
                ШИНЭ
              </span>
            )}
        </div>

        {/* Subtle Wishlist Circle */}
        <button
          type="button"
          aria-label={wishlisted ? "Хүслийн жагсаалтаас хасах" : "Хүслийн жагсаалтад нэмэх"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id, product.name);
          }}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: "1px solid rgba(174, 140, 88, 0.22)",
            background: wishlisted ? "var(--cherry-rose)" : "rgba(255, 253, 251, 0.9)",
            color: wishlisted ? "#ffffff" : "var(--cocoa-deep)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            zIndex: 3,
            transition: "transform 0.2s ease, background-color 0.2s ease",
          }}
        >
          <Heart size={14} strokeWidth={1.9} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Inline Quick Size Picker Overlay */}
        {sizePickerOpen && availableVariants.length > 1 && (
          <div
            style={{
              position: "absolute",
              inset: 10,
              borderRadius: 16,
              background: "rgba(255, 253, 251, 0.97)",
              backdropFilter: "blur(10px)",
              border: "1px solid var(--border-champagne)",
              padding: 13,
              zIndex: 6,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "var(--cocoa-deep)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" }}>
                Хэмжээ сонгох (EU)
              </span>
              <button
                type="button"
                aria-label="Хаах"
                onClick={() => setSizePickerOpen(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "var(--ink-muted)",
                  padding: 2,
                }}
              >
                <X size={15} />
              </button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "8px 0" }}>
              {availableVariants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    addToCart(product, 1, v);
                    setSizePickerOpen(false);
                  }}
                  style={{
                    minWidth: 36,
                    padding: "6px 8px",
                    borderRadius: 10,
                    border: "1px solid var(--border-rose)",
                    background: "#ffffff",
                    color: "var(--cocoa-deep)",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {v.name}
                </button>
              ))}
            </div>
            <Link
              href={`/products/${product.id}`}
              style={{ fontSize: 11.5, fontWeight: 700, color: "var(--cherry-rose)", textAlign: "center" }}
            >
              Дэлгэрэнгүй үзэх →
            </Link>
          </div>
        )}
      </div>

      {/* Clean Minimalist Card Body */}
      <div className="lk-card-body">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            fontSize: 10.5,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: isDark ? "var(--bb-sky)" : "var(--dusty-rose)",
          }}
        >
          <span>{product.brandName}</span>
          {availableVariants.length > 0 && (
            <span
              className="lk-friendly"
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: "0.02em",
                textTransform: "none",
                color: isDark ? "rgba(226,241,251,0.68)" : "var(--ink-muted)",
              }}
            >
              {availableVariants.length} хэмжээ
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 14.5,
            fontWeight: 600,
            lineHeight: 1.36,
            letterSpacing: "-0.005em",
            color: isDark ? "#ffffff" : "var(--cocoa-deep)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "2.7em",
          }}
        >
          {product.name}
        </Link>

        {/* Refined Size Availability Indicators */}
        {availableVariants.length > 0 && (
          <div className="lk-size-chip-row">
            {availableVariants.slice(0, 5).map((v) => (
              <span
                key={v.id}
                className="lk-size-chip"
                style={
                  isDark
                    ? {
                        background: "rgba(198,226,244,0.1)",
                        color: "#e2f1fb",
                        borderColor: "rgba(198,226,244,0.2)",
                      }
                    : undefined
                }
              >
                {v.name}
              </span>
            ))}
            {availableVariants.length > 5 && (
              <span
                className="lk-size-chip"
                style={
                  isDark
                    ? { background: "rgba(184,241,71,0.16)", color: "var(--bb-lime)", borderColor: "transparent" }
                    : { background: "var(--powder-pink)", color: "var(--cherry-rose-dark)", borderColor: "transparent" }
                }
              >
                +{availableVariants.length - 5}
              </span>
            )}
          </div>
        )}

        {/* Refined Price Typography + Subtle Add Action */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 12,
            borderTop: isDark ? "1px solid rgba(198,226,244,0.1)" : "1px solid rgba(76,59,58,0.06)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 8,
          }}
        >
          <div style={{ fontVariantNumeric: "tabular-nums" }}>
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: isDark ? "var(--bb-lime)" : "var(--cocoa-deep)",
                lineHeight: 1.12,
              }}
            >
              {formatMnt(product.price)}
            </div>
            {product.compareAtPrice && (
              <div
                style={{
                  fontSize: 12,
                  color: isDark ? "rgba(255,255,255,0.52)" : "var(--ink-muted)",
                  textDecoration: "line-through",
                  marginTop: 2,
                }}
              >
                {formatMnt(product.compareAtPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            aria-label="Сагсанд нэмэх"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "8px 13px",
              borderRadius: 999,
              border: isDark
                ? "none"
                : resolvedTheme === "froddo"
                  ? "none"
                  : resolvedTheme === "swarovski"
                    ? "1px solid var(--border-champagne)"
                    : "1px solid var(--border-rose)",
              background: isDark
                ? "var(--bb-lime)"
                : resolvedTheme === "froddo"
                  ? "var(--fr-olive)"
                  : resolvedTheme === "swarovski"
                    ? "var(--sw-champagne)"
                    : "var(--powder-pink)",
              color: isDark
                ? "var(--bb-charcoal)"
                : resolvedTheme === "froddo"
                  ? "#ffffff"
                  : resolvedTheme === "swarovski"
                    ? "var(--cocoa-deep)"
                    : "var(--cherry-rose-dark)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.02em",
              cursor: product.inStock ? "pointer" : "not-allowed",
              opacity: product.inStock ? 1 : 0.5,
            }}
          >
            <ShoppingBag size={13} strokeWidth={2} />
            <span>{availableVariants.length > 1 ? "Хэмжээ" : "Нэмэх"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
