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
      {/* Media frame */}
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

        {/* Top-left badges */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            display: "flex",
            flexDirection: "column",
            gap: 6,
            zIndex: 3,
          }}
        >
          {product.discountPercent > 0 && (
            <span
              className="lk-pill"
              style={{
                background: "var(--cherry-rose)",
                color: "#ffffff",
              }}
            >
              -{product.discountPercent}%
            </span>
          )}
          {product.collectionTags.includes("swarovski") && (
            <span
              className="lk-pill"
              style={{
                background: "rgba(255, 253, 249, 0.94)",
                color: "var(--sw-gold)",
                border: "1px solid var(--border-champagne)",
              }}
            >
              <Sparkles size={11} /> SWAROVSKI
            </span>
          )}
          {!product.collectionTags.includes("swarovski") &&
            product.collectionTags.includes("new") &&
            product.discountPercent === 0 && (
              <span
                className="lk-pill"
                style={{
                  background: "rgba(255, 255, 255, 0.92)",
                  color: "var(--cocoa-deep)",
                  border: "1px solid var(--border)",
                }}
              >
                ШИНЭ
              </span>
            )}
        </div>

        {/* Top-right wishlist */}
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
            border: "1px solid rgba(81, 65, 63, 0.12)",
            background: wishlisted ? "var(--cherry-rose)" : "rgba(255, 255, 255, 0.92)",
            color: wishlisted ? "#ffffff" : "var(--cocoa-deep)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
            zIndex: 3,
          }}
        >
          <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Inline Quick Size Picker Overlay */}
        {sizePickerOpen && availableVariants.length > 1 && (
          <div
            style={{
              position: "absolute",
              inset: 10,
              borderRadius: 16,
              background: "rgba(255, 250, 245, 0.97)",
              backdropFilter: "blur(8px)",
              border: "1px solid var(--border-champagne)",
              padding: 12,
              zIndex: 6,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "var(--cocoa-deep)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, fontWeight: 800 }}>Хэмжээ сонгох</span>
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

      {/* Card Body */}
      <div className="lk-card-body">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: isDark ? "var(--bb-sky)" : "var(--ink-muted)",
          }}
        >
          <span>{product.brandName}</span>
          {product.sku && <span style={{ opacity: 0.72, fontSize: 10 }}>{product.sku}</span>}
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{
            fontSize: 14.5,
            fontWeight: 700,
            lineHeight: 1.32,
            color: isDark ? "#ffffff" : "var(--cocoa-deep)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "2.6em",
          }}
        >
          {product.name}
        </Link>

        {/* Available sizes preview */}
        {availableVariants.length > 0 && (
          <div className="lk-size-chip-row">
            {availableVariants.slice(0, 5).map((v) => (
              <span
                key={v.id}
                className="lk-size-chip"
                style={
                  isDark
                    ? {
                        background: "rgba(198,226,244,0.12)",
                        color: "#e2f1fb",
                        borderColor: "rgba(198,226,244,0.22)",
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

        {/* Price + Quick Add */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 8,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 16.5,
                fontWeight: 800,
                color: isDark ? "var(--bb-lime)" : "var(--cocoa-deep)",
                lineHeight: 1.1,
              }}
            >
              {formatMnt(product.price)}
            </div>
            {product.compareAtPrice && (
              <div
                style={{
                  fontSize: 12,
                  color: isDark ? "rgba(255,255,255,0.55)" : "var(--ink-muted)",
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
              padding: "8px 12px",
              borderRadius: 999,
              border: "none",
              background: isDark
                ? "var(--bb-lime)"
                : resolvedTheme === "froddo"
                  ? "var(--fr-olive)"
                  : resolvedTheme === "swarovski"
                    ? "var(--sw-gold)"
                    : "var(--powder-pink)",
              color: isDark
                ? "var(--bb-charcoal)"
                : resolvedTheme === "froddo" || resolvedTheme === "swarovski"
                  ? "#ffffff"
                  : "var(--cherry-rose-dark)",
              fontSize: 12,
              fontWeight: 800,
              cursor: product.inStock ? "pointer" : "not-allowed",
              opacity: product.inStock ? 1 : 0.5,
            }}
          >
            <ShoppingBag size={14} />
            <span>{availableVariants.length > 1 ? "Хэмжээ" : "Нэмэх"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
