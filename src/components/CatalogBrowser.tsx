"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATALOG, CATEGORY_IDS, getAvailableSizes } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

type SortKey = "newest" | "price_asc" | "price_desc" | "discount";

const BRAND_FILTERS = [
  { key: "all", label: "Бүх брэнд" },
  { key: "lelli-kelly", label: "Lelli Kelly" },
  { key: "bull-boys", label: "Bull Boys" },
  { key: "froddo", label: "Froddo" },
];

const QUICK_CATEGORIES = [
  { id: 0, label: "Бүгд" },
  { id: CATEGORY_IDS.GIRLS, label: "Охидын гутал" },
  { id: CATEGORY_IDS.BOYS, label: "Хөвгүүдийн гутал" },
  { id: CATEGORY_IDS.NEW_COLLECTION, label: "Шинэ цуглуулга" },
  { id: CATEGORY_IDS.SWAROVSKI, label: "Swarovski Limited" },
  { id: CATEGORY_IDS.BULL_BOYS, label: "Bull Boys" },
  { id: CATEGORY_IDS.FRODDO, label: "Froddo" },
  { id: CATEGORY_IDS.GIRLS_SCHOOL, label: "Охидын сурагч" },
  { id: CATEGORY_IDS.GIRLS_SNEAKERS, label: "Охидын пүүз" },
  { id: CATEGORY_IDS.GIRLS_BOOTS, label: "Түрийтэй гутал" },
  { id: CATEGORY_IDS.GIRLS_SANDALS, label: "Сандаал" },
  { id: CATEGORY_IDS.TSHIRT, label: "T-Shirt" },
];

export function CatalogBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Derive primary navigation filters directly from URL searchParams
  // so jumping between any header/mega-menu links updates immediately.
  const categoryId = Number(searchParams.get("category") || 0);
  const brandKey = searchParams.get("brand") || "all";
  const saleOnly = searchParams.get("sale") === "1";
  const selectedSize = searchParams.get("size") || "";
  const sortBy = (searchParams.get("sort") as SortKey) || "newest";
  const urlQuery = searchParams.get("q") || "";

  const [queryInput, setQueryInput] = useState<string>(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState<string>(urlQuery);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQueryInput(urlQuery);
  }

  function updateParams(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, val] of Object.entries(updates)) {
      if (val === null || val === "" || val === "0" || val === "all" || val === "newest") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    }
    const qs = next.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }

  const allSizes = useMemo(() => getAvailableSizes(), []);

  const filtered = useMemo(() => {
    const q = queryInput.trim().toLowerCase();
    const list = CATALOG.products.filter((p) => {
      if (categoryId > 0 && !p.categoryIds.includes(categoryId)) return false;
      if (brandKey === "lelli-kelly" && !p.brandName.toLowerCase().includes("lelli")) return false;
      if (
        brandKey === "bull-boys" &&
        !p.collectionTags.includes("bull-boys") &&
        !p.brandName.toLowerCase().includes("bull")
      ) {
        return false;
      }
      if (
        brandKey === "froddo" &&
        !p.collectionTags.includes("froddo") &&
        !p.brandName.toLowerCase().includes("froddo")
      ) {
        return false;
      }
      if (saleOnly && p.discountPercent <= 0) return false;
      if (selectedSize && !p.variants.some((v) => v.inStock && v.name.trim() === selectedSize)) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.brandName} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price_asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price_desc") return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "discount") return [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    return [...list].sort((a, b) => b.id - a.id);
  }, [categoryId, brandKey, selectedSize, saleOnly, queryInput, sortBy]);

  function resetFilters() {
    setQueryInput("");
    router.replace("/products", { scroll: false });
  }

  const hasActiveFilters =
    categoryId > 0 || brandKey !== "all" || selectedSize !== "" || saleOnly || queryInput.trim() !== "";

  return (
    <div>
      {/* Filter Control Bar */}
      <div className="lk-card" style={{ marginBottom: 28, padding: 20 }}>
        {/* Row 1: Search, Sale toggle, Sort */}
        <div className="lk-filter-top-row">
          <div style={{ position: "relative" }}>
            <Search
              size={16}
              color="var(--ink-muted)"
              style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}
            />
            <input
              type="text"
              className="lk-input"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Загварын нэр, код эсвэл брэндээр хайх..."
              style={{ paddingLeft: 40 }}
            />
          </div>

          <label
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 14px",
              borderRadius: 13,
              background: saleOnly ? "var(--powder-pink)" : "var(--pearl-cream)",
              border: `1.5px solid ${saleOnly ? "var(--cherry-rose)" : "var(--border)"}`,
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              color: saleOnly ? "var(--cherry-rose-dark)" : "var(--cocoa-deep)",
            }}
          >
            <input
              type="checkbox"
              checked={saleOnly}
              onChange={(e) => updateParams({ sale: e.target.checked ? "1" : null })}
            />
            Хямдралтай ({CATALOG.stats.saleProducts})
          </label>

          <select
            aria-label="Эрэмбэлэх"
            className="lk-input"
            value={sortBy}
            onChange={(e) => updateParams({ sort: e.target.value })}
            style={{ width: "auto", minWidth: 185 }}
          >
            <option value="newest">Шинэ нь эхэндээ</option>
            <option value="price_asc">Үнэ: Багаас их рүү</option>
            <option value="price_desc">Үнэ: Ихээс бага руу</option>
            <option value="discount">Хамгийн их хямдралтай</option>
          </select>
        </div>

        {/* Row 2: Brand Pills */}
        <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontSize: 11.5,
              fontWeight: 800,
              color: "var(--ink-muted)",
              marginRight: 4,
            }}
          >
            <SlidersHorizontal size={13} /> БРЭНД:
          </span>
          {BRAND_FILTERS.map((b) => {
            const active = brandKey === b.key;
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => updateParams({ brand: b.key, category: null })}
                style={{
                  padding: "7px 14px",
                  borderRadius: 999,
                  border: `1px solid ${active ? "var(--cherry-rose)" : "var(--border)"}`,
                  background: active ? "var(--cherry-rose)" : "var(--pearl-cream)",
                  color: active ? "#ffffff" : "var(--cocoa-deep)",
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {b.label}
              </button>
            );
          })}
        </div>

        {/* Row 3: Categories */}
        <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 7 }}>
          {QUICK_CATEGORIES.map((c) => {
            const active = categoryId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => updateParams({ category: c.id === 0 ? null : String(c.id), brand: null })}
                style={{
                  padding: "6px 13px",
                  borderRadius: 999,
                  border: `1px solid ${active ? "var(--cocoa-deep)" : "var(--border)"}`,
                  background: active ? "var(--cocoa-deep)" : "#ffffff",
                  color: active ? "#fff8f0" : "var(--cocoa-brown)",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Row 4: EU Shoe Size Filter */}
        <div
          style={{
            marginTop: 14,
            paddingTop: 14,
            borderTop: "1px dashed var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 11.5, fontWeight: 800, color: "var(--ink-muted)", marginRight: 4 }}>
            ХЭМЖЭЭ (EU):
          </span>
          <button
            type="button"
            onClick={() => updateParams({ size: null })}
            style={{
              padding: "4px 10px",
              borderRadius: 9,
              border: `1px solid ${selectedSize === "" ? "var(--cherry-rose)" : "var(--border)"}`,
              background: selectedSize === "" ? "var(--powder-pink)" : "#ffffff",
              color: selectedSize === "" ? "var(--cherry-rose-dark)" : "var(--cocoa-brown)",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Бүгд
          </button>
          {allSizes.map((sz) => {
            const active = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => updateParams({ size: active ? null : sz })}
                style={{
                  minWidth: 34,
                  padding: "4px 8px",
                  borderRadius: 9,
                  border: `1px solid ${active ? "var(--cherry-rose)" : "var(--border)"}`,
                  background: active ? "var(--cherry-rose)" : "#ffffff",
                  color: active ? "#ffffff" : "var(--cocoa-deep)",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ fontSize: 14, color: "var(--ink-muted)" }}>
          Нийт <strong style={{ color: "var(--cocoa-deep)" }}>{filtered.length}</strong> бүтээгдэхүүн
          {selectedSize ? ` · Хэмжээ ${selectedSize}` : ""}
        </div>
        {hasActiveFilters && (
          <button type="button" onClick={resetFilters} className="lk-btn lk-btn-ivory lk-btn-sm">
            <RotateCcw size={14} /> Шүүлтүүр цэвэрлэх
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="lk-card" style={{ textAlign: "center", padding: "56px 20px" }}>
          <h3 className="lk-serif" style={{ fontSize: 28, margin: "0 0 8px", color: "var(--cocoa-deep)" }}>
            Тохирох гутал олдсонгүй
          </h3>
          <p style={{ color: "var(--ink-muted)", margin: "0 0 20px", fontSize: 14 }}>
            Шүүлтүүр эсвэл хэмжээний сонголтоо өөрчилж дахин шалгана уу.
          </p>
          <button type="button" onClick={resetFilters} className="lk-btn lk-btn-primary">
            Бүх бүтээгдэхүүн харах
          </button>
        </div>
      ) : (
        <div className="lk-product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
