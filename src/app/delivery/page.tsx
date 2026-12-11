import React from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, ShieldCheck, Truck } from "lucide-react";
import { formatMnt, STORE_CONFIG } from "@/lib/store-config";

export const metadata = {
  title: "Хүргэлт ба Буцаах журам | LELLI KELLY MONGOLIA",
  description: "Улаанбаатар хотын 7,000₮ хүргэлт (2–3 хоног), орон нутгийн унаанд хүлээлгэн өгөх үйлчилгээ болон буцаах, солих журам.",
};

export default function DeliveryPage() {
  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">DELIVERY &amp; POLICIES · ХҮРГЭЛТ БА ЖУРАМ</div>
            <h1 className="lk-section-title">Хүргэлтийн бүс, тариф ба журам</h1>
            <p className="lk-section-subtitle">
              Захиалга баталгаажсанаас хойш 2–3 хоногийн дотор хүргэнэ. Хаяг болон утасны дугаараа үнэн
              зөв оруулж, утсаа нээлттэй байлгана уу.
            </p>
          </div>
          <Link href="/products" className="lk-btn lk-btn-primary">
            Худалдан авалт хийх
          </Link>
        </div>

        {/* Delivery Zones */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: 20,
            marginBottom: 40,
          }}
        >
          {STORE_CONFIG.deliveryZones.map((zone) => (
            <div key={zone.id} className="lk-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Truck size={20} color="var(--cherry-rose)" />
                <strong style={{ fontSize: 20, color: "var(--cherry-rose)" }}>
                  {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
                </strong>
              </div>
              <h2 className="lk-serif" style={{ margin: 0, fontSize: 25, color: "var(--cocoa-deep)" }}>
                {zone.title}
              </h2>
              <div style={{ fontSize: 13.5, color: "var(--fr-olive)", fontWeight: 700 }}>⏱ {zone.eta}</div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--cocoa-brown)" }}>{zone.coverage}</p>
              <p style={{ margin: "auto 0 0", fontSize: 12.5, color: "var(--ink-muted)" }}>{zone.note}</p>
            </div>
          ))}
        </div>

        {/* Order Status Lifecycle */}
        <div className="lk-card" style={{ marginBottom: 40 }}>
          <div className="lk-eyebrow" style={{ marginBottom: 10 }}>
            ORDER STATUSES · ЗАХИАЛГЫН ТӨЛӨВ
          </div>
          <h2 className="lk-serif" style={{ margin: "0 0 18px", fontSize: 30, color: "var(--cocoa-deep)" }}>
            Захиалга гүйцэтгэх үе шатууд
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 14,
            }}
          >
            {STORE_CONFIG.orderStatuses
              .filter((s) => s.step > 0)
              .map((st) => (
                <div
                  key={st.key}
                  style={{
                    padding: 16,
                    borderRadius: 16,
                    background: "var(--pearl-cream)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 800, color: "var(--cherry-rose)" }}>
                    АЛХАМ {st.step}
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--cocoa-deep)", margin: "4px 0" }}>
                    {st.label}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-muted)" }}>{st.description}</div>
                </div>
              ))}
          </div>
        </div>

        {/* Official Return & Exchange Policy */}
        <div id="return-policy" className="lk-card" style={{ background: "var(--soft-ivory)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <ShieldCheck size={22} color="var(--cherry-rose)" />
            <div className="lk-eyebrow">RETURN &amp; EXCHANGE POLICY · БУЦААХ БА СОЛИХ ЖУРАМ</div>
          </div>
          <h2 className="lk-serif" style={{ margin: "0 0 14px", fontSize: 32, color: "var(--cocoa-deep)" }}>
            Худалдааны буцаах ба размерийн солилтын нөхцөл
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "var(--cocoa-deep)", marginBottom: 10 }}>
                Үндсэн журам
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 14 }}>
                {STORE_CONFIG.returnPolicy.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: 15, fontWeight: 800, color: "var(--cocoa-deep)", marginBottom: 10 }}>
                Солих нөхцөл (Үндсэн үнээр авсан бараа)
              </h3>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: 10, fontSize: 14 }}>
                {STORE_CONFIG.returnPolicy.exchangeConditions.map((c) => (
                  <li key={c} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <CheckCircle2 size={16} color="var(--fr-olive)" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              padding: 16,
              borderRadius: 16,
              background: "#ffffff",
              border: "1px solid var(--border-champagne)",
              display: "flex",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14 }}>
              <MapPin size={18} color="var(--cherry-rose)" />
              <span>
                <strong>{STORE_CONFIG.storeLocation.address}</strong> · Утас:{" "}
                <strong>{STORE_CONFIG.phone}</strong> · И-мэйл: {STORE_CONFIG.email}
              </span>
            </div>
            <Link href="/journal" className="lk-link-more">
              Хэмжээ сонгох заавар унших →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
