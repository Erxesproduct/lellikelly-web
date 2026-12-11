import React from "react";
import { notFound } from "next/navigation";
import {
  CATALOG,
  getProductById,
  getRelatedProducts,
  getSizeGuideArticle,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return CATALOG.products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) {
    return { title: "Бүтээгдэхүүн олдсонгүй | LELLI KELLY MONGOLIA" };
  }
  return {
    title: `${product.name} (${product.brandName}) | LELLI KELLY MONGOLIA`,
    description:
      product.description || `${product.brandName} — ${product.name}. Shangri-La Mall 2 давхар.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const sizeGuide = getSizeGuideArticle();

  return <ProductDetailClient product={product} related={related} sizeGuide={sizeGuide} />;
}
