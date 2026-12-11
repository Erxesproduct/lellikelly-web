"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const { cart, cartSubtotal, isCartOpen, closeCart, updateCartQty, removeFromCart } = useStore();

  if (!isCartOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 110,
        background: "rgba(54, 41, 39, 0.44)",
        backdropFilter: "blur(6px)",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={closeCart}
    >
      <aside
        style={{
          width: "min(430px, 94vw)",
          height: "100%",
          background: "var(--pearl-cream)",
          borderLeft: "1px solid var(--border-champagne)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-20px 0 50px rgba(54, 41, 39, 0.16)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 22px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingBag size={20} color="var(--cherry-rose)" />
            <h2 className="lk-serif" style={{ margin: 0, fontSize: 24, color: "var(--cocoa-deep)" }}>
              Миний сагс ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            className="lk-icon-btn"
            aria-label="Сагс хаах"
            onClick={closeCart}
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px", display: "grid", gap: 14, alignContent: "start" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "54px 16px" }}>
              <ShoppingBag size={42} color="var(--champagne-deep)" style={{ margin: "0 auto 12px" }} />
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--cocoa-deep)" }}>
                Таны сагс хоосон байна
              </div>
              <p style={{ fontSize: 13.5, color: "var(--ink-muted)", margin: "6px 0 20px" }}>
                Бяцхан алхам бүрт гялалзах дуртай гутлаа сонгоорой.
              </p>
              <Link href="/products" className="lk-btn lk-btn-primary" onClick={closeCart}>
                Бүх гутал үзэх
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "78px 1fr",
                  gap: 14,
                  padding: 12,
                  borderRadius: 18,
                  background: "#ffffff",
                  border: "1px solid var(--border)",
                }}
              >
                <Link
                  href={`/products/${item.productId}`}
                  onClick={closeCart}
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 14,
                    background: "var(--soft-ivory)",
                    padding: 6,
                    display: "grid",
                    placeItems: "center",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </Link>

                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <Link
                      href={`/products/${item.productId}`}
                      onClick={closeCart}
                      style={{
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: "var(--cocoa-deep)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      aria-label="Устгах"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--ink-muted)",
                        cursor: "pointer",
                        padding: 2,
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>
                    {item.brandName}
                    {item.variantName ? ` · Хэмжээ ${item.variantName}` : ""}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: 10,
                    }}
                  >
                    <strong style={{ fontSize: 14.5, color: "var(--cherry-rose)" }}>
                      {formatMnt(item.price * item.quantity)}
                    </strong>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        border: "1px solid var(--border)",
                        borderRadius: 999,
                        padding: "3px 8px",
                        background: "var(--pearl-cream)",
                      }}
                    >
                      <button
                        type="button"
                        aria-label="Хасах"
                        onClick={() => updateCartQty(item.productId, item.quantity - 1, item.variantId)}
                        style={{ border: "none", background: "transparent", cursor: "pointer", padding: 2 }}
                      >
                        <Minus size={13} />
                      </button>
                      <span style={{ fontSize: 13, fontWeight: 700, minWidth: 16, textAlign: "center" }}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Нэмэх"
                        onClick={() => updateCartQty(item.productId, item.quantity + 1, item.variantId)}
                        style={{ border: "none", background: "transparent", cursor: "pointer", padding: 2 }}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div
            style={{
              padding: "18px 22px 24px",
              borderTop: "1px solid var(--border)",
              background: "#ffffff",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14 }}>
              <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
              <strong style={{ fontSize: 17, color: "var(--cocoa-deep)" }}>{formatMnt(cartSubtotal)}</strong>
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-muted)", marginBottom: 14 }}>
              УБ хүргэлт: 7,000₮ (2–3 хоногт) · Shangri-La Mall-оос авах бол үнэгүй
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: 10 }}>
              <Link href="/cart" className="lk-btn lk-btn-ivory" onClick={closeCart}>
                Сагс үзэх
              </Link>
              <Link href="/checkout" className="lk-btn lk-btn-primary" onClick={closeCart}>
                Захиалга өгөх
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
