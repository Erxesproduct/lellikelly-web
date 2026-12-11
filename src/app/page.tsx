import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import {
  CATALOG,
  CATEGORY_IDS,
  getAllArticles,
  getAllVideos,
  getBullBoysProducts,
  getFroddoProducts,
  getLelliKellyGirlsProducts,
  getProductsByCategory,
  getSwarovskiProducts,
} from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { BoutiqueHero } from "@/components/BoutiqueHero";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const girlsProducts = getLelliKellyGirlsProducts();
  const bullBoysProducts = getBullBoysProducts();
  const froddoProducts = getFroddoProducts();
  const swarovskiProducts = getSwarovskiProducts();
  const articles = getAllArticles();
  const videos = getAllVideos();

  const schoolSample = getProductsByCategory(CATEGORY_IDS.GIRLS_SCHOOL)[0];
  const sneakersSample = getProductsByCategory(CATEGORY_IDS.GIRLS_SNEAKERS)[0];
  const bootsSample = getProductsByCategory(CATEGORY_IDS.GIRLS_BOOTS)[0];
  const sandalsSample = getProductsByCategory(CATEGORY_IDS.GIRLS_SANDALS)[0];
  const boysSample = getProductsByCategory(CATEGORY_IDS.BOYS)[0];
  const froddoSample = froddoProducts[0];
  const swarovskiSample = swarovskiProducts[1] || swarovskiProducts[0];

  const categoryCards = [
    {
      title: "Охидын гутал",
      sub: `${CATALOG.stats.girlsCount} загвар · Lelli Kelly Italia`,
      href: `/products?category=${CATEGORY_IDS.GIRLS}`,
      img: girlsProducts[0]?.thumbnail || "/images/campaign/campaign-3.webp",
      span: "lk-cat-span-5",
      bg: "linear-gradient(135deg, #fde8ef 0%, #f4c6d5 100%)",
      accent: "var(--cherry-rose-dark)",
    },
    {
      title: "Хөвгүүдийн гутал",
      sub: `${CATALOG.stats.boysCount} загвар · Bull Boys & Boys`,
      href: `/products?category=${CATEGORY_IDS.BOYS}`,
      img: boysSample?.thumbnail || bullBoysProducts[0]?.thumbnail,
      span: "lk-cat-span-4",
      bg: "linear-gradient(135deg, #e4f2fc 0%, #c6e2f4 100%)",
      accent: "#1d4ed8",
    },
    {
      title: "Limited Edition",
      sub: `${swarovskiProducts.length} загвар · Swarovski`,
      href: `/products?category=${CATEGORY_IDS.SWAROVSKI}`,
      img: swarovskiSample?.thumbnail,
      span: "lk-cat-span-3",
      bg: "linear-gradient(135deg, #fbf4e8 0%, #e8d6b9 100%)",
      accent: "var(--sw-gold)",
    },
    {
      title: "Сурагчийн гутал",
      sub: "E, F, G өргөний сонголттой",
      href: `/products?category=${CATEGORY_IDS.GIRLS_SCHOOL}`,
      img: schoolSample?.thumbnail,
      span: "lk-cat-span-3",
      bg: "linear-gradient(135deg, #f7f1fb 0%, #e3d6f3 100%)",
      accent: "#6b4796",
    },
    {
      title: "Пүүз & Кет",
      sub: "Өдөр тутмын гялалзсан алхам",
      href: `/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}`,
      img: sneakersSample?.thumbnail,
      span: "lk-cat-span-3",
      bg: "linear-gradient(135deg, #fff6ee 0%, #f9dde6 100%)",
      accent: "var(--cherry-rose)",
    },
    {
      title: "Түрийтэй гутал",
      sub: "Өвөл, хавар, намрын коллекц",
      href: `/products?category=${CATEGORY_IDS.GIRLS_BOOTS}`,
      img: bootsSample?.thumbnail,
      span: "lk-cat-span-3",
      bg: "linear-gradient(135deg, #f6ece7 0%, #ead5cb 100%)",
      accent: "var(--cocoa-deep)",
    },
    {
      title: "Сандаал",
      sub: "Зуны хөнгөн, гоёмсог загвар",
      href: `/products?category=${CATEGORY_IDS.GIRLS_SANDALS}`,
      img: sandalsSample?.thumbnail,
      span: "lk-cat-span-3",
      bg: "linear-gradient(135deg, #eef6fa 0%, #f8dde5 100%)",
      accent: "var(--cherry-rose-dark)",
    },
    {
      title: "Froddo",
      sub: `${froddoProducts.length} загвар · Хүүхэд, эрэгтэй, эмэгтэй`,
      href: `/products?category=${CATEGORY_IDS.FRODDO}`,
      img: froddoSample?.thumbnail,
      span: "lk-cat-span-6",
      bg: "linear-gradient(135deg, #f2ece2 0%, #dfe5d7 100%)",
      accent: "var(--fr-olive)",
    },
    {
      title: "Шинэ цуглуулга & Хямдрал",
      sub: `${CATALOG.stats.newCollectionCount} шинэ загвар · ${CATALOG.stats.saleProducts} хямдралтай`,
      href: `/products?category=${CATEGORY_IDS.NEW_COLLECTION}`,
      img: "/images/campaign/campaign-1.webp",
      span: "lk-cat-span-6",
      bg: "linear-gradient(135deg, #fff2e8 0%, #f4c6d5 65%, #e8d6b9 100%)",
      accent: "var(--cherry-rose-dark)",
    },
  ];

  const socialFrames = [
    {
      image: "/images/campaign/campaign-1.webp",
      title: "Star Sneakers Studio",
      platform: "Instagram",
      href: STORE_CONFIG.social.instagram,
    },
    {
      image: "/images/campaign/campaign-6.webp",
      title: "Unicorn & Mermaid Canvas",
      platform: "Instagram",
      href: STORE_CONFIG.social.instagram,
    },
    {
      image: "/images/campaign/campaign-3.webp",
      title: "Floral Glitter Mary Janes",
      platform: "Facebook",
      href: STORE_CONFIG.social.facebook,
    },
    {
      image: "/images/campaign/campaign-7.webp",
      title: "Dream Cloud Campaign",
      platform: "Instagram",
      href: STORE_CONFIG.social.instagram,
    },
  ];

  return (
    <>
      {/* 1. HERO — LITTLE FASHION ICONS */}
      <BoutiqueHero />

      {/* 2. CATEGORY DISCOVERY — ASYMMETRIC BOUTIQUE BENTO */}
      <section className="lk-section">
        <div className="lk-container">
          <div className="lk-section-head">
            <div>
              <div className="lk-eyebrow">
                <Sparkles size={12} /> CATEGORY DISCOVERY · АНГИЛАЛ
              </div>
              <h2 className="lk-section-title">Алхам бүрт тохирох сонголт</h2>
              <p className="lk-section-subtitle">
                Охид, хөвгүүд болон гэр бүлийн бүх гишүүдэд зориулсан Европ чанарын бодит бэлэн загварууд.
              </p>
            </div>
            <Link href="/products" className="lk-link-more">
              Бүх {CATALOG.stats.totalProducts} бүтээгдэхүүн үзэх <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lk-cat-bento">
            {categoryCards.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className={`lk-cat-card ${cat.span}`}
                style={{ background: cat.bg }}
              >
                <div style={{ position: "relative", zIndex: 2, maxWidth: "60%" }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: cat.accent,
                    }}
                  >
                    COLLECTION
                  </span>
                  <h3
                    className="lk-serif"
                    style={{
                      margin: "4px 0 4px",
                      fontSize: 27,
                      lineHeight: 1.08,
                      color: "var(--cocoa-deep)",
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12.5, color: "var(--cocoa-brown)", fontWeight: 600 }}>
                    {cat.sub}
                  </p>
                </div>

                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    marginTop: 18,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 800,
                    color: cat.accent,
                  }}
                >
                  Үзэх <ArrowRight size={14} />
                </div>

                {cat.img && (
                  <img
                    src={cat.img}
                    alt={cat.title}
                    loading="lazy"
                    className="lk-cat-shoe-img"
                  />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORLD A — LELLI KELLY: THE MAGICAL WORLD */}
      <section className="lk-section lk-world-magical">
        <div className="lk-container">
          <div className="lk-section-head">
            <div>
              <div className="lk-eyebrow">
                <Sparkles size={13} /> LELLI KELLY · THE MAGICAL WORLD
              </div>
              <h2 className="lk-section-title">A LITTLE MAGIC IN EVERY STEP.</h2>
              <p className="lk-section-subtitle">
                Гараар урласан сувд, саа, гоёмсог тууз болон Италийн загварын өвөрмөц мэдрэмжтэй охидын гутал,
                пүүз, сандаал болон сургуулийн загварууд.
              </p>
            </div>
            <Link href={`/products?category=${CATEGORY_IDS.GIRLS}`} className="lk-btn lk-btn-primary">
              Охидын бүх гутал ({CATALOG.stats.girlsCount}) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lk-product-grid">
            {girlsProducts.slice(0, 8).map((prod) => (
              <ProductCard key={prod.id} product={prod} theme="default" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL CAMPAIGN DUO — THE SPARKLE COLLECTION & BACK TO SCHOOL */}
      <section className="lk-section-tight">
        <div className="lk-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {/* Sparkle Campaign */}
            <Link
              href={`/products?category=${CATEGORY_IDS.GIRLS_SNEAKERS}`}
              style={{
                position: "relative",
                borderRadius: 28,
                overflow: "hidden",
                minHeight: 340,
                display: "flex",
                alignItems: "flex-end",
                border: "1px solid var(--border-champagne)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <img
                src="/images/campaign/campaign-6.webp"
                alt="The Sparkle Collection"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "100%",
                  padding: "28px 26px",
                  background: "linear-gradient(to top, rgba(54,41,39,0.84) 0%, rgba(54,41,39,0.12) 100%)",
                  color: "#ffffff",
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "var(--ballet-pink)" }}>
                  EDITORIAL CAMPAIGN
                </span>
                <h3 className="lk-serif" style={{ margin: "6px 0 6px", fontSize: 34, lineHeight: 1.05 }}>
                  THE SPARKLE COLLECTION
                </h3>
                <p style={{ margin: "0 0 14px", fontSize: 13.5, opacity: 0.92 }}>
                  Сувд, гялтганасан хатгамалтай угаагддаг канвас кет ба пүүзнүүд.
                </p>
                <span className="lk-btn lk-btn-ivory lk-btn-sm">
                  Пүүз &amp; Кет үзэх <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            {/* Back to School Campaign */}
            <Link
              href={`/products?category=${CATEGORY_IDS.GIRLS_SCHOOL}`}
              style={{
                position: "relative",
                borderRadius: 28,
                overflow: "hidden",
                minHeight: 340,
                display: "flex",
                alignItems: "flex-end",
                border: "1px solid var(--border-champagne)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <img
                src="/images/campaign/campaign-3.webp"
                alt="Back to School Collection"
                loading="lazy"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "relative",
                  zIndex: 2,
                  width: "100%",
                  padding: "28px 26px",
                  background: "linear-gradient(to top, rgba(54,41,39,0.84) 0%, rgba(54,41,39,0.12) 100%)",
                  color: "#ffffff",
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.18em", color: "var(--champagne)" }}>
                  E · F · G WIDTH FIT
                </span>
                <h3 className="lk-serif" style={{ margin: "6px 0 6px", fontSize: 34, lineHeight: 1.05 }}>
                  BACK TO SCHOOL
                </h3>
                <p style={{ margin: "0 0 14px", fontSize: 13.5, opacity: 0.92 }}>
                  Хүүхдийн хөлийн өргөнд тохирсон сургуулийн арьсан гутал ба солигддог оосортой загварууд.
                </p>
                <span className="lk-btn lk-btn-ivory lk-btn-sm">
                  Сургуулийн гутал үзэх <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WORLD B — BULL BOYS: LITTLE ADVENTURERS */}
      <section className="lk-section lk-world-bullboys">
        <div className="lk-container">
          <div className="lk-section-head">
            <div>
              <div className="lk-eyebrow" style={{ color: "var(--bb-lime)" }}>
                <Zap size={13} /> BULL BOYS · LITTLE ADVENTURERS
              </div>
              <h2 className="lk-section-title" style={{ color: "#ffffff" }}>
                READY FOR EVERY ADVENTURE.
              </h2>
              <p className="lk-section-subtitle" style={{ color: "rgba(226, 241, 251, 0.82)" }}>
                Хөдөлгөөнтэй, эрч хүчтэй хөвгүүдэд зориулсан Италийн Bull Boys пүүз, усны гутал болон өдөр
                тутмын бат бөх загварууд.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {videos[0]?.videoUrl && (
                <a
                  href={videos[0].videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lk-btn lk-btn-sm"
                  style={{
                    background: "rgba(198,226,244,0.14)",
                    color: "#ffffff",
                    borderColor: "rgba(198,226,244,0.3)",
                  }}
                >
                  <PlayCircle size={15} color="var(--bb-lime)" /> Bull Boys Видео
                </a>
              )}
              <Link href={`/products?category=${CATEGORY_IDS.BULL_BOYS}`} className="lk-btn lk-btn-bb">
                Bull Boys үзэх ({bullBoysProducts.length}) <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="lk-product-grid">
            {bullBoysProducts.slice(0, 4).map((prod) => (
              <ProductCard key={prod.id} product={prod} theme="bull-boys" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORLD C — FRODDO: NATURAL COMFORT */}
      <section className="lk-section lk-world-froddo">
        <div className="lk-container">
          <div className="lk-section-head">
            <div>
              <div className="lk-eyebrow" style={{ color: "var(--fr-olive)" }}>
                FRODDO · NATURAL COMFORT · EVERYDAY COMFORT
              </div>
              <h2 className="lk-section-title">COMFORT FOR EVERY LITTLE JOURNEY.</h2>
              <p className="lk-section-subtitle">
                Хүүхэд, эмэгтэй болон эрэгтэй цэвэр арьсан, хөлд эвтэйхэн Европ стандартын Froddo гутал ба
                сурагч загварууд.
              </p>
            </div>
            <Link href={`/products?category=${CATEGORY_IDS.FRODDO}`} className="lk-btn lk-btn-olive">
              Froddo цуглуулга ({froddoProducts.length}) <ArrowRight size={15} />
            </Link>
          </div>

          <div className="lk-product-grid">
            {froddoProducts.slice(0, 4).map((prod) => (
              <ProductCard key={prod.id} product={prod} theme="froddo" />
            ))}
          </div>
        </div>
      </section>

      {/* 7. WORLD D — LIMITED EDITION WITH SWAROVSKI */}
      <section className="lk-section lk-world-swarovski">
        <div className="lk-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 28,
              alignItems: "center",
              marginBottom: 34,
            }}
          >
            <div>
              <div className="lk-eyebrow" style={{ color: "var(--sw-gold)" }}>
                <Sparkles size={13} /> LIMITED EDITION WITH SWAROVSKI
              </div>
              <h2 className="lk-section-title">A LITTLE EXTRA SPARKLE.</h2>
              <p className="lk-section-subtitle">
                Swarovski талстаар чимэглэсэн Lelli Kelly-ийн цөөн тоотой тусгай коллекц — баяр ёслол болон
                онцгой мөчүүдийг илүү гэрэлтүүлнэ.
              </p>
              <div style={{ marginTop: 20 }}>
                <Link
                  href={`/products?category=${CATEGORY_IDS.SWAROVSKI}`}
                  className="lk-btn lk-btn-champagne"
                >
                  Limited Edition үзэх ({swarovskiProducts.length}) <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div
              style={{
                borderRadius: 28,
                overflow: "hidden",
                border: "1.5px solid var(--border-champagne)",
                boxShadow: "var(--shadow-float)",
                aspectRatio: "16 / 10",
              }}
            >
              <img
                src="/images/campaign/campaign-4.webp"
                alt="Lelli Kelly Crystal Sparkle Showcase"
                loading="lazy"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>

          <div className="lk-product-grid">
            {swarovskiProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} theme="swarovski" />
            ))}
          </div>
        </div>
      </section>

      {/* 8. SOCIAL GALLERY & BRAND JOURNAL — LITTLE MOMENTS. BIG SPARKLE. */}
      <section className="lk-section">
        <div className="lk-container">
          <div className="lk-section-head">
            <div>
              <div className="lk-eyebrow">
                <Sparkles size={12} /> @LELLIKELLY_MONGOLIA · SOCIAL &amp; JOURNAL
              </div>
              <h2 className="lk-section-title">LITTLE MOMENTS. BIG SPARKLE.</h2>
              <p className="lk-section-subtitle">
                Албан ёсны Instagram, Facebook сувгуудын зураг авалтууд болон эцэг эхчүүдэд зориулсан
                хэмжээ сонголт, гутал арчилгааны зөвлөгөө.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a
                href={STORE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory lk-btn-sm"
              >
                Instagram <ExternalLink size={13} />
              </a>
              <a
                href={STORE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="lk-btn lk-btn-ivory lk-btn-sm"
              >
                Facebook <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* 4-column Campaign Social Gallery */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              marginBottom: 42,
            }}
          >
            {socialFrames.map((frame) => (
              <a
                key={frame.title}
                href={frame.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  position: "relative",
                  borderRadius: 22,
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <img
                  src={frame.image}
                  alt={frame.title}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(54,41,39,0.72) 0%, transparent 48%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: 16,
                    color: "#ffffff",
                  }}
                >
                  <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.14em", opacity: 0.9 }}>
                    {frame.platform.toUpperCase()}
                  </span>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{frame.title}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Real Articles & Videos from lellikellyshop.mn */}
          <div className="lk-section-head" style={{ marginBottom: 20 }}>
            <div>
              <div className="lk-eyebrow">ЗӨВЛӨГӨӨ &amp; ВИДЕО</div>
              <h3 className="lk-serif" style={{ margin: "4px 0 0", fontSize: 30, color: "var(--cocoa-deep)" }}>
                Эцэг эхчүүдийн хөтөч
              </h3>
            </div>
            <Link href="/journal" className="lk-link-more">
              Бүх нийтлэл &amp; видео үзэх <ArrowRight size={14} />
            </Link>
          </div>

          <div className="lk-product-grid-3">
            {articles
              .filter((a) => a.body.length > 100)
              .slice(0, 3)
              .map((art) => (
                <Link
                  key={art.id}
                  href={`/journal#article-${art.id}`}
                  className="lk-card"
                  style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
                >
                  {art.image && (
                    <div style={{ aspectRatio: "16 / 10", overflow: "hidden", background: "var(--soft-ivory)" }}>
                      <img
                        src={art.image}
                        alt={art.title}
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  )}
                  <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
                    <h4
                      className="lk-serif"
                      style={{ margin: "0 0 8px", fontSize: 22, lineHeight: 1.18, color: "var(--cocoa-deep)" }}
                    >
                      {art.title}
                    </h4>
                    <p
                      style={{
                        margin: "0 0 14px",
                        fontSize: 13.5,
                        color: "var(--ink-muted)",
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {art.summary}
                    </p>
                    <span
                      style={{
                        marginTop: "auto",
                        fontSize: 12.5,
                        fontWeight: 800,
                        color: "var(--cherry-rose)",
                      }}
                    >
                      Дэлгэрэнгүй унших →
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 9. BOUTIQUE STORE & VERIFIED DELIVERY STRIP */}
      <section className="lk-section-tight" style={{ background: "var(--soft-ivory)", borderTop: "1px solid var(--border)" }}>
        <div className="lk-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 18,
            }}
          >
            <div className="lk-card" style={{ padding: 20 }}>
              <MapPin size={22} color="var(--cherry-rose)" />
              <h3 className="lk-serif" style={{ margin: "10px 0 6px", fontSize: 22, color: "var(--cocoa-deep)" }}>
                Shangri-La Mall, 2 давхар
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-muted)" }}>
                Албан ёсны дэлгүүрт хүрэлцэн ирж хэмжээгээ өмсөж шалгах боломжтой. Утас: {STORE_CONFIG.phone}.
              </p>
            </div>

            <div className="lk-card" style={{ padding: 20 }}>
              <Truck size={22} color="var(--cherry-rose)" />
              <h3 className="lk-serif" style={{ margin: "10px 0 6px", fontSize: 22, color: "var(--cocoa-deep)" }}>
                УБ хүргэлт — 7,000₮
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-muted)" }}>
                Захиалга баталгаажсанаас хойш 2–3 хоногт хүргэнэ. Орон нутагт унаанд хүлээлгэн өгнө.
              </p>
            </div>

            <div className="lk-card" style={{ padding: 20 }}>
              <ShieldCheck size={22} color="var(--fr-olive)" />
              <h3 className="lk-serif" style={{ margin: "10px 0 6px", fontSize: 22, color: "var(--cocoa-deep)" }}>
                24 цагийн размер солилт
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-muted)" }}>
                Үндсэн үнээр авсан хэрэглээгүй бараанд 24 цагийн дотор размер солих боломжтой.{" "}
                <Link href="/delivery#return-policy" style={{ color: "var(--cherry-rose)", fontWeight: 700 }}>
                  Журам үзэх →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
