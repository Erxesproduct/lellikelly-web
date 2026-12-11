import catalogJson from "@/data/catalog.json";
import type { Article, Brand, CatalogData, Category, Product, ProductVideo } from "./types";

export const CATALOG = catalogJson as CatalogData;

export const CATEGORY_IDS = {
  SWAROVSKI: 318122,
  NEW_COLLECTION: 332638,
  FRODDO: 238882,
  BULL_BOYS: 236779,
  GIRLS: 235965,
  GIRLS_SCHOOL: 236793,
  GIRLS_SNEAKERS: 236792,
  GIRLS_BOOTS: 236791,
  GIRLS_SANDALS: 236790,
  BOYS: 235967,
  BOYS_SCHOOL: 236798,
  BOYS_SANDALS: 236797,
  BOYS_BOOTS: 236796,
  BOYS_SNEAKERS: 236794,
  TSHIRT: 331585,
} as const;

export const BRAND_IDS = {
  LELLI_KELLY: 7563,
  FRODDO: 7564,
  BULL_BOYS: 7565,
} as const;

export function getAllProducts(): Product[] {
  return CATALOG.products;
}

export function getAllCategories(): Category[] {
  return CATALOG.categories;
}

export function getAllBrands(): Brand[] {
  return CATALOG.brands;
}

export function getAllArticles(): Article[] {
  return CATALOG.articles;
}

export function getAllVideos(): ProductVideo[] {
  return CATALOG.videos;
}

export function getProductById(id: number): Product | undefined {
  return CATALOG.products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: number): Product[] {
  return CATALOG.products.filter((p) => p.categoryIds.includes(categoryId));
}

export function getProductsByCollection(tag: string): Product[] {
  if (tag === "sale") {
    return CATALOG.products.filter((p) => p.discountPercent > 0);
  }
  return CATALOG.products.filter((p) => p.collectionTags.includes(tag));
}

export function getSwarovskiProducts(): Product[] {
  return CATALOG.products.filter((p) => p.categoryIds.includes(CATEGORY_IDS.SWAROVSKI));
}

export function getBullBoysProducts(): Product[] {
  return CATALOG.products.filter(
    (p) =>
      p.brandId === BRAND_IDS.BULL_BOYS ||
      p.categoryIds.includes(CATEGORY_IDS.BULL_BOYS) ||
      p.collectionTags.includes("bull-boys")
  );
}

export function getFroddoProducts(): Product[] {
  return CATALOG.products.filter(
    (p) =>
      p.brandId === BRAND_IDS.FRODDO ||
      p.categoryIds.includes(CATEGORY_IDS.FRODDO) ||
      p.collectionTags.includes("froddo")
  );
}

export function getLelliKellyGirlsProducts(): Product[] {
  return CATALOG.products.filter(
    (p) =>
      (p.brandId === BRAND_IDS.LELLI_KELLY || p.categoryIds.includes(CATEGORY_IDS.GIRLS)) &&
      !p.categoryIds.includes(CATEGORY_IDS.FRODDO) &&
      !p.categoryIds.includes(CATEGORY_IDS.BULL_BOYS)
  );
}

export function getNewCollectionProducts(): Product[] {
  return CATALOG.products.filter((p) => p.categoryIds.includes(CATEGORY_IDS.NEW_COLLECTION));
}

export function getSaleProducts(): Product[] {
  return CATALOG.products.filter((p) => p.discountPercent > 0);
}

export function getSizeGuideArticle(): Article | undefined {
  return (
    CATALOG.articles.find((a) => a.id === 41431) ||
    CATALOG.articles.find((a) => a.title.toLowerCase().includes("хэмжээ"))
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = CATALOG.products.filter(
    (p) =>
      p.id !== product.id &&
      p.inStock &&
      (p.primaryCategoryId === product.primaryCategoryId ||
        p.categoryIds.some((cid) => product.categoryIds.includes(cid)))
  );
  const sameBrand = CATALOG.products.filter(
    (p) => p.id !== product.id && p.brandId === product.brandId && !sameCategory.some((s) => s.id === p.id)
  );
  return [...sameCategory, ...sameBrand].slice(0, limit);
}

export function getAvailableSizes(): string[] {
  const sizes = new Set<string>();
  for (const p of CATALOG.products) {
    for (const v of p.variants) {
      if (v.inStock && /^\d{2}$/.test(v.name.trim())) {
        sizes.add(v.name.trim());
      }
    }
  }
  return Array.from(sizes).sort((a, b) => Number(a) - Number(b));
}

export function getCategoryLabel(categoryId: number): string {
  for (const cat of CATALOG.categories) {
    if (cat.id === categoryId) return cat.name;
    for (const ch of cat.children) {
      if (ch.id === categoryId) return ch.name;
    }
  }
  return "";
}
