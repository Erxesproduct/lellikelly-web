import React, { Suspense } from "react";
import { Sparkles } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata = {
  title: "Бүх бүтээгдэхүүн | LELLI KELLY MONGOLIA",
  description: "Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski бүх бодит бэлэн гутлууд.",
};

export default function ProductsPage() {
  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">
              <Sparkles size={12} /> COMPLETE CATALOG · {CATALOG.stats.totalProducts} ЗАГВАР
            </div>
            <h1 className="lk-section-title">Бүх цуглуулга</h1>
            <p className="lk-section-subtitle">
              Брэнд, ангилал, хэмжээ (EU) болон хямдралаар шүүж хүүхдэдээ төгс тохирох гутлаа олоорой.
            </p>
          </div>
        </div>

        <Suspense fallback={<div style={{ padding: 40, textAlign: "center" }}>Ачаалж байна...</div>}>
          <CatalogBrowser />
        </Suspense>
      </div>
    </section>
  );
}
