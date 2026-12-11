"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart } = useStore();

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">SHOPPING BAG · МИНИЙ САГС</div>
            <h1 className="lk-section-title">
              Сагсан дахь бүтээгдэхүүн ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h1>
          </div>
          <Link href="/products" className="lk-link-more">
            ← Дэлгүүр рүү буцах
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="lk-card" style={{ textAlign: "center", padding: "64px 20px" }}>
            <ShoppingBag size={46} color="var(--champagne-deep)" style={{ margin: "0 auto 14px" }} />
            <h2 className="lk-serif" style={{ margin: "0 0 8px", fontSize: 30, color: "var(--cocoa-deep)" }}>
              Таны сагс хоосон байна
            </h2>
            <p style={{ margin: "0 0 22px", color: "var(--ink-muted)", fontSize: 14.5 }}>
              Lelli Kelly, Bull Boys, Froddo болон Swarovski коллекцоос дуртай гутлаа сонгоорой.
            </p>
            <Link href="/products" className="lk-btn lk-btn-primary">
              Бүх гутал үзэх <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="lk-checkout-grid">
            <div style={{ display: "grid", gap: 14 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  className="lk-card"
                  style={{
                    padding: 16,
                    display: "grid",
                    gridTemplateColumns: "96px 1fr",
                    gap: 16,
                    alignItems: "center",
                  }}
                >
                  <Link
                    href={`/products/${item.productId}`}
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 16,
                      background: "var(--soft-ivory)",
                      padding: 8,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </Link>

                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--cherry-rose)" }}>
                          {item.brandName} · {item.sku}
                        </div>
                        <Link
                          href={`/products/${item.productId}`}
                          style={{ fontSize: 16, fontWeight: 700, color: "var(--cocoa-deep)" }}
                        >
                          {item.name}
                        </Link>
                        {item.variantName && (
                          <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>
                            Хэмжээ (EU): <strong>{item.variantName}</strong>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        aria-label="Устгах"
                        onClick={() => removeFromCart(item.productId, item.variantId)}
                        className="lk-icon-btn"
                        style={{ width: 34, height: 34 }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 14,
                        flexWrap: "wrap",
                        gap: 12,
                      }}
                    >
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 10,
                          border: "1px solid var(--border-champagne)",
                          borderRadius: 999,
                          padding: "5px 12px",
                          background: "var(--pearl-cream)",
                        }}
                      >
                        <button
                          type="button"
                          aria-label="Хасах"
                          onClick={() => updateCartQty(item.productId, item.quantity - 1, item.variantId)}
                          style={{ border: "none", background: "transparent", cursor: "pointer" }}
                        >
                          <Minus size={14} />
                        </button>
                        <span style={{ fontWeight: 800, minWidth: 20, textAlign: "center" }}>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Нэмэх"
                          onClick={() => updateCartQty(item.productId, item.quantity + 1, item.variantId)}
                          style={{ border: "none", background: "transparent", cursor: "pointer" }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <strong style={{ fontSize: 18, color: "var(--cocoa-deep)" }}>
                          {formatMnt(item.price * item.quantity)}
                        </strong>
                        <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                          Нэгж үнэ: {formatMnt(item.price)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lk-card" style={{ position: "sticky", top: 96 }}>
              <div className="lk-eyebrow" style={{ marginBottom: 12 }}>
                ЗАХИАЛГЫН ХУРААНГУЙ
              </div>
              <div style={{ display: "grid", gap: 10, fontSize: 14.5 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-muted)" }}>Барааны нийт дүн</span>
                  <strong>{formatMnt(cartSubtotal)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-muted)" }}>УБ хүргэлтийн тариф</span>
                  <span>7,000₮</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-muted)" }}>Shangri-La Mall-оос авах</span>
                  <span style={{ color: "var(--fr-olive)", fontWeight: 700 }}>Үнэгүй</span>
                </div>
              </div>
              <div
                style={{
                  marginTop: 18,
                  paddingTop: 16,
                  borderTop: "1px dashed var(--border-champagne)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span style={{ fontWeight: 700 }}>Урьдчилсан дүн</span>
                <strong style={{ fontSize: 22, color: "var(--cherry-rose)" }}>
                  {formatMnt(cartSubtotal)}
                </strong>
              </div>
              <Link
                href="/checkout"
                className="lk-btn lk-btn-primary"
                style={{ width: "100%", marginTop: 18 }}
              >
                Захиалга баталгаажуулах <ArrowRight size={15} />
              </Link>
              <p style={{ margin: "12px 0 0", fontSize: 12, color: "var(--ink-muted)" }}>
                Хүргэлт баталгаажсанаас хойш 2–3 хоногт хүргэнэ.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
