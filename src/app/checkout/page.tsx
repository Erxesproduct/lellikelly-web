"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, CreditCard, ShieldCheck, Truck } from "lucide-react";
import { calculateDeliveryFee, formatMnt, STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

const UB_DISTRICTS = [
  "Сүхбаатар дүүрэг",
  "Хан-Уул дүүрэг",
  "Баянзүрх дүүрэг",
  "Чингэлтэй дүүрэг",
  "Баянгол дүүрэг",
  "Сонгинохайрхан дүүрэг",
  "Налайх / Багануур",
  "Орон нутаг (Унаанд тавьж өгөх)",
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, placeOrder } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState(UB_DISTRICTS[0]);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [zoneId, setZoneId] = useState(STORE_CONFIG.deliveryZones[0].id);
  const [paymentMethod, setPaymentMethod] = useState<
    "qpay_pending" | "cash_on_delivery_fee" | "store_pickup_pay"
  >("qpay_pending");
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const selectedZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === zoneId) || STORE_CONFIG.deliveryZones[0];
  const deliveryFee = calculateDeliveryFee(zoneId);
  const total = cartSubtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <section className="lk-section-tight">
        <div className="lk-container">
          <div className="lk-card" style={{ textAlign: "center", padding: "58px 20px" }}>
            <h1 className="lk-serif" style={{ margin: "0 0 8px", fontSize: 32, color: "var(--cocoa-deep)" }}>
              Сагс хоосон байна
            </h1>
            <p style={{ margin: "0 0 22px", color: "var(--ink-muted)" }}>
              Захиалга өгөхийн өмнө сагсандаа гутал сонгож нэмнэ үү.
            </p>
            <Link href="/products" className="lk-btn lk-btn-primary">
              Бүтээгдэхүүн сонгох
            </Link>
          </div>
        </div>
      </section>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Хүлээн авагчийн нэр болон утасны дугаараа оруулна уу.");
      return;
    }
    if (!selectedZone.isPickup && !address.trim()) {
      setError("Хүргэлтийн дэлгэрэнгүй хаяг (эсвэл орон нутгийн унааны мэдээлэл) оруулна уу.");
      return;
    }
    if (!agreedTerms) {
      setError("Буцаах болон солих журамтай танилцаж зөвшөөрнө үү.");
      return;
    }
    setError(null);

    const order = placeOrder({
      paymentMethod,
      deliveryZoneId: selectedZone.id,
      deliveryZoneName: selectedZone.title,
      deliveryFee,
      deliveryFeePayOnDelivery: !selectedZone.isPickup,
      subtotal: cartSubtotal,
      total,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        district: selectedZone.isPickup ? "Shangri-La Mall, 2 давхар" : district,
        address: selectedZone.isPickup
          ? "Shangri-La Mall, 2 давхар — дэлгүүрээс өөрөө очиж авна"
          : `${district}, ${address.trim()}`,
        notes: notes.trim() || undefined,
      },
      items: cart,
    });

    router.push(`/orders?new=${encodeURIComponent(order.orderNumber)}`);
  }

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">CHECKOUT · ЗАХИАЛГА БАТАЛГААЖУУЛАХ</div>
            <h1 className="lk-section-title">Хүргэлт ба захиалгын мэдээлэл</h1>
          </div>
          <Link href="/cart" className="lk-link-more">
            ← Сагс руу буцах
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="lk-checkout-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* 1. Delivery Zones */}
            <div className="lk-card">
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
                <Truck size={19} color="var(--cherry-rose)" />
                <h2 className="lk-serif" style={{ margin: 0, fontSize: 24, color: "var(--cocoa-deep)" }}>
                  1. Хүргэлтийн бүс сонгох
                </h2>
              </div>
              <div style={{ display: "grid", gap: 10 }}>
                {STORE_CONFIG.deliveryZones.map((zone) => {
                  const active = zone.id === zoneId;
                  return (
                    <label
                      key={zone.id}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        padding: 14,
                        borderRadius: 16,
                        border: `1.5px solid ${active ? "var(--cherry-rose)" : "var(--border)"}`,
                        background: active ? "var(--powder-pink)" : "var(--pearl-cream)",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="radio"
                        name="deliveryZone"
                        checked={active}
                        onChange={() => setZoneId(zone.id)}
                        style={{ marginTop: 4 }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                          <strong style={{ fontSize: 14.5, color: "var(--cocoa-deep)" }}>{zone.title}</strong>
                          <strong style={{ color: "var(--cherry-rose-dark)" }}>
                            {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
                          </strong>
                        </div>
                        <div style={{ fontSize: 12.5, color: "var(--cocoa-brown)", marginTop: 3 }}>
                          {zone.coverage}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--fr-olive)", fontWeight: 700, marginTop: 2 }}>
                          ⏱ {zone.eta}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 2. Customer Info */}
            <div className="lk-card">
              <h2 className="lk-serif" style={{ margin: "0 0 14px", fontSize: 24, color: "var(--cocoa-deep)" }}>
                2. Хүлээн авагчийн мэдээлэл
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                <div>
                  <label htmlFor="lk-name" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    Овог, нэр *
                  </label>
                  <input
                    id="lk-name"
                    type="text"
                    required
                    className="lk-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ж.нь: Б.Сарангэрэл"
                  />
                </div>
                <div>
                  <label htmlFor="lk-phone" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    Утасны дугаар *
                  </label>
                  <input
                    id="lk-phone"
                    type="tel"
                    required
                    className="lk-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9911xxxx"
                  />
                </div>
                <div>
                  <label htmlFor="lk-email" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    И-мэйл (заавал биш)
                  </label>
                  <input
                    id="lk-email"
                    type="email"
                    className="lk-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>
                {!selectedZone.isPickup && (
                  <div>
                    <label htmlFor="lk-district" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                      Дүүрэг / Бүс
                    </label>
                    <select
                      id="lk-district"
                      className="lk-input"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {UB_DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {!selectedZone.isPickup && (
                <div style={{ marginTop: 14 }}>
                  <label htmlFor="lk-address" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                    Дэлгэрэнгүй хаяг *
                  </label>
                  <textarea
                    id="lk-address"
                    required
                    rows={3}
                    className="lk-input"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Хороо, хотхон, байр, орц, давхар, тоот эсвэл орон нутгийн унааны мэдээлэл..."
                  />
                </div>
              )}

              <div style={{ marginTop: 14 }}>
                <label htmlFor="lk-notes" style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
                  Нэмэлт тэмдэглэл
                </label>
                <input
                  id="lk-notes"
                  type="text"
                  className="lk-input"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ж.нь: 18:00-аас хойш хүргүүлэх эсвэл бэлгийн ууттай авах"
                />
              </div>
            </div>

            {/* 3. Payment Method (Honest erxes status — no fake gateway) */}
            <div className="lk-card">
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
                <CreditCard size={19} color="var(--cherry-rose)" />
                <h2 className="lk-serif" style={{ margin: 0, fontSize: 24, color: "var(--cocoa-deep)" }}>
                  3. Төлбөрийн баталгаажуулалт
                </h2>
              </div>

              <div style={{ display: "grid", gap: 10 }}>
                {[
                  {
                    id: "qpay_pending" as const,
                    title: "QPay / Онлайн нэхэмжлэхээр баталгаажуулах (erxes админ тохиргоо хүлээгдэж буй)",
                    desc: "Таны захиалга бүртгэгдэж, Shangri-La Mall салбарын ажилтан утас болон нэхэмжлэхээр холбогдон төлбөр баталгаажуулна.",
                  },
                  {
                    id: "store_pickup_pay" as const,
                    title: "Shangri-La Mall (2 давхар) дэлгүүр дээр төлөх",
                    desc: "Захиалгаа урьдчилан баталгаажуулж дэлгүүрээс авах үедээ бэлнээр эсвэл картаар төлнө.",
                  },
                ].map((opt) => {
                  const active = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        padding: 14,
                        borderRadius: 16,
                        border: `1.5px solid ${active ? "var(--cherry-rose)" : "var(--border)"}`,
                        background: active ? "var(--powder-pink)" : "var(--pearl-cream)",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setPaymentMethod(opt.id)}
                        style={{ marginTop: 4 }}
                      />
                      <div>
                        <strong style={{ fontSize: 14, color: "var(--cocoa-deep)" }}>{opt.title}</strong>
                        <div style={{ fontSize: 12.5, color: "var(--ink-muted)", marginTop: 3 }}>
                          {opt.desc}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>

              <label
                style={{
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                  marginTop: 16,
                  padding: 12,
                  borderRadius: 14,
                  background: "var(--soft-ivory)",
                  fontSize: 12.5,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  style={{ marginTop: 3 }}
                />
                <span>
                  Lelli Kelly Mongolia-ийн{" "}
                  <Link href="/delivery#return-policy" style={{ color: "var(--cherry-rose)", fontWeight: 700 }}>
                    буцаах ба солих журамтай
                  </Link>{" "}
                  танилцаж зөвшөөрч байна (үндсэн үнэтэй бараанд 24 цагийн дотор размер солилт, хямдралтай бараанд
                  буцаалт/солилтгүй).
                </span>
              </label>

              {error && (
                <div
                  style={{
                    marginTop: 14,
                    padding: 12,
                    borderRadius: 12,
                    background: "#fde8ec",
                    color: "var(--cherry-rose-dark)",
                    display: "flex",
                    gap: 8,
                    alignItems: "center",
                    fontSize: 13.5,
                    fontWeight: 700,
                  }}
                >
                  <AlertCircle size={17} />
                  <span>{error}</span>
                </div>
              )}
            </div>
          </div>

          {/* Summary Sidebar */}
          <aside className="lk-card" style={{ position: "sticky", top: 96 }}>
            <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
              ЗАХИАЛГЫН ЖАГСААЛТ ({cart.reduce((s, i) => s + i.quantity, 0)})
            </div>

            <div style={{ display: "grid", gap: 10, maxHeight: 280, overflowY: "auto", marginBottom: 16 }}>
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId || "base"}`}
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: 8,
                    borderRadius: 12,
                    background: "var(--pearl-cream)",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 48, height: 48, objectFit: "contain", borderRadius: 10, background: "#fff", padding: 3 }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-muted)" }}>
                      {item.variantName ? `Хэмжээ ${item.variantName} · ` : ""}
                      {item.quantity} × {formatMnt(item.price)}
                    </div>
                  </div>
                  <strong style={{ fontSize: 13.5 }}>{formatMnt(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gap: 9, fontSize: 14, paddingTop: 14, borderTop: "1px dashed var(--border-champagne)" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Барааны дүн</span>
                <strong>{formatMnt(cartSubtotal)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--ink-muted)" }}>Хүргэлтийн хөлс</span>
                <strong>{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  paddingTop: 10,
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span style={{ fontWeight: 800, color: "var(--cocoa-deep)" }}>Нийт дүн</span>
                <strong style={{ fontSize: 22, color: "var(--cherry-rose)" }}>{formatMnt(total)}</strong>
              </div>
            </div>

            <button
              type="submit"
              className="lk-btn lk-btn-primary"
              style={{ width: "100%", marginTop: 18, padding: "15px 20px" }}
            >
              <CheckCircle2 size={17} /> Захиалга бүртгүүлэх
            </button>

            <div
              style={{
                marginTop: 14,
                display: "flex",
                gap: 8,
                alignItems: "flex-start",
                fontSize: 12,
                color: "var(--ink-muted)",
              }}
            >
              <ShieldCheck size={16} color="var(--fr-olive)" style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                Лавлах утас: <strong>{STORE_CONFIG.phone}</strong> · Shangri-La Mall, 2 давхар.
              </span>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
