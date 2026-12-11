"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { CATALOG } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = CATALOG.products.filter((p) => wishlist.includes(p.id));

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">WISHLIST · ХҮСЛИЙН ЖАГСААЛТ</div>
            <h1 className="lk-section-title">Хадгалсан гутлууд ({savedProducts.length})</h1>
          </div>
          <Link href="/products" className="lk-link-more">
            Бүх гутал үзэх →
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="lk-card" style={{ textAlign: "center", padding: "58px 20px" }}>
            <Heart size={44} color="var(--cherry-rose)" style={{ margin: "0 auto 12px" }} />
            <h2 className="lk-serif" style={{ margin: "0 0 8px", fontSize: 28, color: "var(--cocoa-deep)" }}>
              Хадгалсан загвар хараахан алга
            </h2>
            <p style={{ margin: "0 0 22px", color: "var(--ink-muted)" }}>
              Таалагдсан загвар дээрх зүрхэн дээр дарж хүслийн жагсаалтдаа хадгалаарай.
            </p>
            <Link href="/products" className="lk-btn lk-btn-primary">
              Цуглуулга үзэх
            </Link>
          </div>
        ) : (
          <div className="lk-product-grid">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
