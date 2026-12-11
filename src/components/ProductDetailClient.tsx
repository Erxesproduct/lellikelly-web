"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Heart,
  Info,
  Minus,
  PlayCircle,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import type { Article, Product, ProductVariant } from "@/lib/types";
import { formatMnt, STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
  sizeGuide?: Article;
}

interface SizeSlot {
  label: string;
  variant: ProductVariant | null;
  available: boolean;
}

function buildSizeSlots(variants: ProductVariant[]): SizeSlot[] {
  if (variants.length === 0) return [];
  const allNumeric = variants.every((v) => /^\d{2}$/.test(v.name.trim()));
  if (!allNumeric || variants.length < 2) {
    return variants.map((v) => ({
      label: v.name,
      variant: v,
      available: v.inStock && v.stock > 0,
    }));
  }

  const map = new Map<number, ProductVariant>();
  let min = Infinity;
  let max = -Infinity;
  for (const v of variants) {
    const n = Number(v.name.trim());
    map.set(n, v);
    if (n < min) min = n;
    if (n > max) max = n;
  }

  // Only bridge intermediate missing sizes when span is reasonable (<= 14 sizes)
  if (max - min > 14) {
    return variants.map((v) => ({
      label: v.name,
      variant: v,
      available: v.inStock && v.stock > 0,
    }));
  }

  const slots: SizeSlot[] = [];
  for (let n = min; n <= max; n++) {
    const found = map.get(n) || null;
    slots.push({
      label: String(n),
      variant: found,
      available: Boolean(found && found.inStock && found.stock > 0),
    });
  }
  return slots;
}

export function ProductDetailClient({ product, related, sizeGuide }: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const sizeSlots = useMemo(() => buildSizeSlots(product.variants), [product.variants]);
  const firstAvailable = useMemo(
    () => product.variants.find((v) => v.inStock && v.stock > 0) || null,
    [product.variants]
  );

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(firstAvailable);
  const [quantity, setQuantity] = useState(1);

  const maxStock = selectedVariant ? Math.max(1, selectedVariant.stock) : Math.max(1, product.stock);
  const activePrice = selectedVariant ? selectedVariant.price : product.price;
  const wishlisted = isWishlisted(product.id);

  function handleSelectVariant(v: ProductVariant) {
    if (!v.inStock || v.stock <= 0) return;
    setSelectedVariant(v);
    setQuantity((q) => Math.min(q, Math.max(1, v.stock)));
  }

  function handleAddToCart() {
    if (!product.inStock) return;
    if (product.variants.length > 0 && !selectedVariant) return;
    addToCart(product, quantity, selectedVariant || undefined);
  }

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Зам"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            alignItems: "center",
            fontSize: 12.5,
            color: "var(--ink-muted)",
            marginBottom: 24,
          }}
        >
          <Link href="/">Нүүр</Link>
          <span>/</span>
          <Link href="/products">Бүх гутал</Link>
          <span>/</span>
          <span style={{ color: "var(--cocoa-deep)", fontWeight: 700 }}>{product.name}</span>
        </nav>

        <div className="lk-pdp-grid">
          {/* Left: High-Res Gallery with Zoom */}
          <div>
            <div
              onClick={() => setZoomOpen(true)}
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                borderRadius: 28,
                background:
                  product.collectionTags.includes("swarovski")
                    ? "radial-gradient(circle, #ffffff 25%, #f3e8d6 100%)"
                    : product.collectionTags.includes("froddo")
                      ? "var(--fr-linen)"
                      : "var(--soft-ivory)",
                border: "1px solid var(--border-champagne)",
                padding: 24,
                display: "grid",
                placeItems: "center",
                cursor: "zoom-in",
                overflow: "hidden",
              }}
            >
              <img
                src={images[activeImgIdx] || product.thumbnail}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              <span
                className="lk-pill"
                style={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  background: "rgba(255, 255, 255, 0.92)",
                  color: "var(--cocoa-deep)",
                  border: "1px solid var(--border)",
                }}
              >
                <ZoomIn size={13} /> Томруулж харах
              </span>
              {product.discountPercent > 0 && (
                <span
                  className="lk-pill"
                  style={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    background: "var(--cherry-rose)",
                    color: "#ffffff",
                    padding: "6px 12px",
                    fontSize: 12,
                  }}
                >
                  -{product.discountPercent}% ХЯМДРАЛ
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(76px, 1fr))",
                  gap: 10,
                  marginTop: 14,
                }}
              >
                {images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    style={{
                      aspectRatio: "1 / 1",
                      borderRadius: 14,
                      padding: 6,
                      background: "#ffffff",
                      border: `2px solid ${idx === activeImgIdx ? "var(--cherry-rose)" : "var(--border)"}`,
                      cursor: "pointer",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={img}
                      alt={`${product.name} зураг ${idx + 1}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Shoe Details, Size Selector, Purchase Actions */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 8 }}>
                <span
                  className="lk-pill"
                  style={{
                    background: "var(--powder-pink)",
                    color: "var(--cherry-rose-dark)",
                  }}
                >
                  {product.brandName}
                </span>
                {product.collectionTags.includes("swarovski") && (
                  <span
                    className="lk-pill"
                    style={{
                      background: "var(--sw-champagne)",
                      color: "var(--sw-gold)",
                      border: "1px solid var(--border-champagne)",
                    }}
                  >
                    <Sparkles size={11} /> Limited Edition with Swarovski
                  </span>
                )}
                <span style={{ fontSize: 12, color: "var(--ink-muted)", fontWeight: 600 }}>
                  Код: {product.sku}
                </span>
              </div>

              <h1
                className="lk-serif"
                style={{
                  margin: 0,
                  fontSize: "clamp(28px, 3.6vw, 40px)",
                  lineHeight: 1.12,
                  color: "var(--cocoa-deep)",
                }}
              >
                {product.name}
              </h1>

              {/* Pricing */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 14 }}>
                <strong style={{ fontSize: 30, fontWeight: 800, color: "var(--cherry-rose)" }}>
                  {formatMnt(activePrice)}
                </strong>
                {product.compareAtPrice && (
                  <span
                    style={{
                      fontSize: 17,
                      color: "var(--ink-muted)",
                      textDecoration: "line-through",
                    }}
                  >
                    {formatMnt(product.compareAtPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Size Selector UX */}
            {sizeSlots.length > 0 && (
              <div
                className="lk-card"
                style={{
                  padding: 18,
                  background: "#ffffff",
                  borderColor: "var(--border-champagne)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <span style={{ fontSize: 13.5, fontWeight: 800, color: "var(--cocoa-deep)" }}>
                      Хэмжээ сонгох (EU)
                    </span>
                    {selectedVariant && (
                      <span style={{ marginLeft: 8, fontSize: 12.5, color: "var(--fr-olive)", fontWeight: 700 }}>
                        · Сонгосон: {selectedVariant.name} (Үлдэгдэл: {selectedVariant.stock}ш)
                      </span>
                    )}
                  </div>

                  {sizeGuide && (
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 5,
                        border: "none",
                        background: "transparent",
                        color: "var(--cherry-rose)",
                        fontSize: 12.5,
                        fontWeight: 700,
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      <Ruler size={14} /> Хэмжээний заавар
                    </button>
                  )}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {sizeSlots.map((slot) => {
                    const isSelected = Boolean(
                      selectedVariant && slot.variant && selectedVariant.id === slot.variant.id
                    );
                    return (
                      <button
                        key={slot.label}
                        type="button"
                        disabled={!slot.available}
                        onClick={() => slot.variant && handleSelectVariant(slot.variant)}
                        title={
                          slot.available && slot.variant
                            ? `Хэмжээ ${slot.label} · Үлдэгдэл ${slot.variant.stock}ш`
                            : `Хэмжээ ${slot.label} дууссан`
                        }
                        style={{
                          minWidth: 48,
                          height: 44,
                          padding: "0 12px",
                          borderRadius: 12,
                          border: isSelected
                            ? "2px solid var(--cherry-rose)"
                            : slot.available
                              ? "1.5px solid var(--border-champagne)"
                              : "1px dashed rgba(81, 65, 63, 0.2)",
                          background: isSelected
                            ? "var(--cherry-rose)"
                            : slot.available
                              ? "var(--pearl-cream)"
                              : "rgba(81, 65, 63, 0.04)",
                          color: isSelected
                            ? "#ffffff"
                            : slot.available
                              ? "var(--cocoa-deep)"
                              : "rgba(81, 65, 63, 0.35)",
                          fontSize: 14,
                          fontWeight: 800,
                          textDecoration: slot.available ? "none" : "line-through",
                          cursor: slot.available ? "pointer" : "not-allowed",
                        }}
                      >
                        {slot.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{ fontSize: 11.5, color: "var(--ink-muted)", marginTop: 10 }}>
                  Зураастай хэмжээнүүд одоогоор үлдэгдэлгүй тул сонгох боломжгүй.
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "8px 14px",
                  borderRadius: 999,
                  background: "#ffffff",
                  border: "1.5px solid var(--border-champagne)",
                }}
              >
                <button
                  type="button"
                  aria-label="Тоо хасах"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ border: "none", background: "transparent", cursor: "pointer", padding: 4 }}
                >
                  <Minus size={15} />
                </button>
                <span style={{ fontSize: 15, fontWeight: 800, minWidth: 22, textAlign: "center" }}>
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Тоо нэмэх"
                  onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
                  style={{ border: "none", background: "transparent", cursor: "pointer", padding: 4 }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock || (product.variants.length > 0 && !selectedVariant)}
                className="lk-btn lk-btn-primary"
                style={{ flex: 1, minWidth: 200, padding: "15px 24px", fontSize: 14.5 }}
              >
                <ShoppingBag size={17} />
                Сагсанд нэмэх · {formatMnt(activePrice * quantity)}
              </button>

              <button
                type="button"
                aria-label="Хүслийн жагсаалтад нэмэх"
                onClick={() => toggleWishlist(product.id, product.name)}
                className="lk-icon-btn"
                style={{
                  width: 48,
                  height: 48,
                  background: wishlisted ? "var(--powder-pink)" : "#ffffff",
                  color: wishlisted ? "var(--cherry-rose)" : "var(--cocoa-deep)",
                  borderColor: wishlisted ? "var(--cherry-rose)" : "var(--border-champagne)",
                }}
              >
                <Heart size={19} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Product Video Link if present */}
            {product.videoUrl && (
              <a
                href={product.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory"
                style={{ alignSelf: "flex-start" }}
              >
                <PlayCircle size={17} color="var(--cherry-rose)" />
                Бүтээгдэхүүний видео үзэх (YouTube)
              </a>
            )}

            {/* Description */}
            {product.description && (
              <div className="lk-card" style={{ padding: 18 }}>
                <div className="lk-eyebrow" style={{ marginBottom: 8 }}>
                  БҮТЭЭГДЭХҮҮНИЙ ТАЙЛБАР
                </div>
                <p style={{ margin: 0, fontSize: 14, color: "var(--cocoa-brown)", whiteSpace: "pre-line" }}>
                  {product.description}
                </p>
              </div>
            )}

            {/* Delivery, Exchange & Payment Confidence */}
            <div style={{ display: "grid", gap: 12 }}>
              <div
                style={{
                  padding: 16,
                  borderRadius: 16,
                  background: "var(--soft-ivory)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <Truck size={18} color="var(--cherry-rose)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 13 }}>
                  <strong style={{ display: "block", color: "var(--cocoa-deep)", marginBottom: 2 }}>
                    Хүргэлтийн нөхцөл
                  </strong>
                  Улаанбаатар хотын бүх бүсэд <strong>7,000₮</strong> (2–3 хоногт хүргэнэ). Орон
                  нутагт унаанд тавьж өгнө. Shangri-La Mall, 2 давхраас үнэгүй авах боломжтой.
                </div>
              </div>

              <div
                style={{
                  padding: 16,
                  borderRadius: 16,
                  background: "var(--soft-ivory)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <ShieldCheck size={18} color="var(--fr-olive)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 13 }}>
                  <strong style={{ display: "block", color: "var(--cocoa-deep)", marginBottom: 2 }}>
                    Солих ба буцаах журам
                  </strong>
                  Үндсэн үнээр авсан хэрэглээгүй бараанд 24 цагийн дотор размерийн солилт хийх боломжтой
                  (хямдралтай бараанд солилт, буцаалт хийгдэхгүй).{" "}
                  <Link href="/delivery#return-policy" style={{ color: "var(--cherry-rose)", fontWeight: 700 }}>
                    Дэлгэрэнгүй →
                  </Link>
                </div>
              </div>

              <div
                style={{
                  padding: 14,
                  borderRadius: 16,
                  background: "#ffffff",
                  border: "1px dashed var(--border-champagne)",
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  fontSize: 12.5,
                  color: "var(--ink-muted)",
                }}
              >
                <Info size={16} color="var(--champagne-deep)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ color: "var(--cocoa-deep)" }}>Төлбөрийн сонголт:</strong> Онлайн QPay
                  болон хуваан төлөлтийн (Pocket / StorePay) холболтууд erxes админ тохиргоо хийгдсэний
                  дараа идэвхжинэ. Захиалгаа одоо бүртгүүлээд баталгаажуулалт авах боломжтой (Утас:{" "}
                  {STORE_CONFIG.phone}).
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: 72 }}>
            <div className="lk-section-head">
              <div>
                <div className="lk-eyebrow">
                  <Sparkles size={12} /> ТАНД САНАЛ БОЛГОХ
                </div>
                <h2 className="lk-section-title">Төстэй загварууд</h2>
              </div>
              <Link href="/products" className="lk-link-more">
                Бүх гутал үзэх →
              </Link>
            </div>
            <div className="lk-product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Image Zoom Lightbox */}
      {zoomOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(32, 24, 23, 0.84)",
            backdropFilter: "blur(8px)",
            display: "grid",
            placeItems: "center",
            padding: 24,
          }}
          onClick={() => setZoomOpen(false)}
        >
          <div
            style={{
              position: "relative",
              maxWidth: 860,
              width: "100%",
              maxHeight: "88vh",
              background: "#ffffff",
              borderRadius: 28,
              padding: 24,
              display: "grid",
              placeItems: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lk-icon-btn"
              aria-label="Хаах"
              onClick={() => setZoomOpen(false)}
              style={{ position: "absolute", top: 14, right: 14 }}
            >
              <X size={18} />
            </button>
            <img
              src={images[activeImgIdx] || product.thumbnail}
              alt={product.name}
              style={{ maxHeight: "76vh", width: "auto", objectFit: "contain" }}
            />
          </div>
        </div>
      )}

      {/* Official Size Guide Modal (from real article #41431) */}
      {sizeGuideOpen && sizeGuide && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 130,
            background: "rgba(54, 41, 39, 0.55)",
            backdropFilter: "blur(6px)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            style={{
              maxWidth: 560,
              width: "100%",
              maxHeight: "86vh",
              overflowY: "auto",
              background: "var(--pearl-cream)",
              border: "1px solid var(--border-champagne)",
              borderRadius: 26,
              padding: 28,
              boxShadow: "var(--shadow-float)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div className="lk-eyebrow">
                <Ruler size={13} /> АЛБАН ЁСНЫ ЗААВАР
              </div>
              <button
                type="button"
                className="lk-icon-btn"
                aria-label="Хаах"
                onClick={() => setSizeGuideOpen(false)}
              >
                <X size={17} />
              </button>
            </div>
            <h2 className="lk-serif" style={{ margin: "0 0 14px", fontSize: 30, color: "var(--cocoa-deep)" }}>
              {sizeGuide.title}
            </h2>
            {sizeGuide.image && (
              <img
                src={sizeGuide.image}
                alt={sizeGuide.title}
                style={{ width: "100%", maxHeight: 220, objectFit: "cover", borderRadius: 16, marginBottom: 16 }}
              />
            )}
            <div style={{ fontSize: 14, lineHeight: 1.75, color: "var(--cocoa-brown)", whiteSpace: "pre-line" }}>
              {sizeGuide.body}
            </div>
            <div
              style={{
                marginTop: 18,
                padding: 12,
                borderRadius: 14,
                background: "var(--soft-ivory)",
                fontSize: 12.5,
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              <Check size={16} color="var(--fr-olive)" />
              <span>Shangri-La Mall 2 давхар дэлгүүрт хүрэлцэн ирж өмсөж шалгах боломжтой.</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
