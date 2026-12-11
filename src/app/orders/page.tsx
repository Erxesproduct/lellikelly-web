"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package, Printer } from "lucide-react";
import { formatMnt, STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

function OrdersContent() {
  const searchParams = useSearchParams();
  const newOrderNumber = searchParams.get("new");
  const { orders } = useStore();

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">ORDERS &amp; RECEIPTS · ЗАХИАЛГА &amp; БАРИМТ</div>
            <h1 className="lk-section-title">Миний захиалгууд ({orders.length})</h1>
          </div>
          <Link href="/products" className="lk-link-more">
            Дахин худалдан авах →
          </Link>
        </div>

        {newOrderNumber && (
          <div
            className="lk-card"
            style={{
              marginBottom: 24,
              background: "var(--fr-olive-soft)",
              borderColor: "#b8c7ab",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
            }}
          >
            <CheckCircle2 size={24} color="var(--fr-olive)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <h2 className="lk-serif" style={{ margin: "0 0 4px", fontSize: 24, color: "var(--cocoa-deep)" }}>
                Захиалга бүртгэгдлээ — #{newOrderNumber}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: "var(--cocoa-brown)" }}>
                Таны захиалга амжилттай бүртгэгдэж, баталгаажуулалт хүлээгдэж байна. Shangri-La Mall
                дэлгүүрийн менежер тантай холбогдож төлбөр болон хэмжээний бэлэн байдлыг баталгаажуулна
                (Холбоо барих: <strong>{STORE_CONFIG.phone}</strong>).
              </p>
            </div>
          </div>
        )}

        {orders.length === 0 ? (
          <div className="lk-card" style={{ textAlign: "center", padding: "58px 20px" }}>
            <Package size={46} color="var(--champagne-deep)" style={{ margin: "0 auto 12px" }} />
            <h2 className="lk-serif" style={{ margin: "0 0 8px", fontSize: 28, color: "var(--cocoa-deep)" }}>
              Одоогоор бүртгэгдсэн захиалга алга
            </h2>
            <p style={{ margin: "0 0 22px", color: "var(--ink-muted)" }}>
              Гутлаа сонгож захиалга өгсний дараа таны цахим баримт болон хүргэлтийн явц энд харагдана.
            </p>
            <Link href="/products" className="lk-btn lk-btn-primary">
              Бүх гутал үзэх
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 22 }}>
            {orders.map((order) => {
              const statusDef =
                STORE_CONFIG.orderStatuses.find((s) => s.key === order.status) ||
                STORE_CONFIG.orderStatuses[0];

              return (
                <article key={order.orderNumber} className="lk-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: 12,
                      paddingBottom: 16,
                      borderBottom: "1px dashed var(--border-champagne)",
                      marginBottom: 18,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: "var(--ink-muted)", fontWeight: 700 }}>
                        ЗАХИАЛГЫН БАРИМТ · {new Date(order.createdAt).toLocaleString("mn-MN")}
                      </div>
                      <h2 className="lk-serif" style={{ margin: "2px 0 0", fontSize: 28, color: "var(--cocoa-deep)" }}>
                        #{order.orderNumber}
                      </h2>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        className="lk-pill"
                        style={{
                          background: "var(--powder-pink)",
                          color: "var(--cherry-rose-dark)",
                          padding: "7px 14px",
                          fontSize: 12,
                        }}
                      >
                        {statusDef.label}
                      </span>
                      <button
                        type="button"
                        className="lk-btn lk-btn-ivory lk-btn-sm no-print"
                        onClick={() => window.print()}
                      >
                        <Printer size={14} /> Хэвлэх
                      </button>
                    </div>
                  </div>

                  {/* Order Status Lifecycle Stepper */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
                      gap: 8,
                      marginBottom: 20,
                    }}
                  >
                    {STORE_CONFIG.orderStatuses
                      .filter((s) => s.step > 0)
                      .map((st) => {
                        const reached = statusDef.step >= st.step;
                        return (
                          <div
                            key={st.key}
                            style={{
                              padding: "10px 12px",
                              borderRadius: 13,
                              background: reached ? "var(--powder-pink)" : "var(--pearl-cream)",
                              border: `1px solid ${reached ? "var(--cherry-rose)" : "var(--border)"}`,
                              fontSize: 12,
                              fontWeight: reached ? 800 : 600,
                              color: reached ? "var(--cherry-rose-dark)" : "var(--ink-muted)",
                            }}
                          >
                            {st.step}. {st.label}
                          </div>
                        );
                      })}
                  </div>

                  <div className="lk-checkout-grid" style={{ gap: 20 }}>
                    <div>
                      <div className="lk-eyebrow" style={{ marginBottom: 10 }}>
                        ЗАХИАЛСАН БҮТЭЭГДЭХҮҮН
                      </div>
                      <div style={{ display: "grid", gap: 8 }}>
                        {order.items.map((item) => (
                          <div
                            key={`${item.productId}-${item.variantId || "base"}`}
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: 12,
                              padding: "10px 12px",
                              borderRadius: 12,
                              background: "var(--pearl-cream)",
                              fontSize: 13.5,
                            }}
                          >
                            <div>
                              <strong>{item.name}</strong>
                              <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                                {item.brandName} · Код: {item.sku}
                                {item.variantName ? ` · Хэмжээ: ${item.variantName}` : ""} · {item.quantity}ш
                              </div>
                            </div>
                            <strong>{formatMnt(item.price * item.quantity)}</strong>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        padding: 16,
                        borderRadius: 16,
                        background: "var(--soft-ivory)",
                        border: "1px solid var(--border)",
                        fontSize: 13.5,
                        display: "grid",
                        gap: 8,
                      }}
                    >
                      <div className="lk-eyebrow">ХҮРГЭЛТ &amp; ТӨЛБӨРИЙН ДҮН</div>
                      <div>
                        <strong>Хүлээн авагч:</strong> {order.customer.name} ({order.customer.phone})
                      </div>
                      <div>
                        <strong>Хүргэлтийн бүс:</strong> {order.deliveryZoneName}
                      </div>
                      <div>
                        <strong>Хаяг:</strong> {order.customer.address}
                      </div>
                      <div
                        style={{
                          marginTop: 6,
                          paddingTop: 10,
                          borderTop: "1px dashed var(--border-champagne)",
                          display: "grid",
                          gap: 4,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span>Барааны дүн:</span>
                          <strong>{formatMnt(order.subtotal)}</strong>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span>Хүргэлт:</span>
                          <strong>{order.deliveryFee === 0 ? "Үнэгүй" : formatMnt(order.deliveryFee)}</strong>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, marginTop: 4 }}>
                          <strong>Нийт дүн:</strong>
                          <strong style={{ color: "var(--cherry-rose)" }}>{formatMnt(order.total)}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div style={{ padding: 48, textAlign: "center" }}>Ачаалж байна...</div>}>
      <OrdersContent />
    </Suspense>
  );
}
