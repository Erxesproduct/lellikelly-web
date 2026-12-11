import React from "react";
import Link from "next/link";
import { ExternalLink, PlayCircle, Sparkles } from "lucide-react";
import { getAllArticles, getAllVideos } from "@/lib/catalog";

export const metadata = {
  title: "Зөвлөгөө, Хэмжээний заавар & Видео | LELLI KELLY MONGOLIA",
  description: "Хүүхдүүдэд таарах хэмжээгээ олох заавар, Lelli Kelly гутал цэвэрлэх зөвлөгөө болон албан ёсны видеонууд.",
};

export default function JournalPage() {
  const articles = getAllArticles();
  const videos = getAllVideos();

  return (
    <section className="lk-section-tight">
      <div className="lk-container">
        <div className="lk-section-head">
          <div>
            <div className="lk-eyebrow">
              <Sparkles size={12} /> BOUTIQUE JOURNAL · ЗӨВЛӨГӨӨ &amp; ВИДЕО
            </div>
            <h1 className="lk-section-title">Хэмжээний заавар, арчилгаа &amp; түүх</h1>
            <p className="lk-section-subtitle">
              Lelli Kelly Mongolia-ийн албан ёсны зөвлөгөө, хэмжээ сонгох заавар болон бүтээгдэхүүний
              танилцуулга видеонууд.
            </p>
          </div>
          <Link href="/products" className="lk-btn lk-btn-primary">
            Бүх гутал үзэх
          </Link>
        </div>

        {/* Official Product Videos */}
        {videos.length > 0 && (
          <div style={{ marginBottom: 48 }}>
            <div className="lk-eyebrow" style={{ marginBottom: 14 }}>
              АЛБАН ЁСНЫ ВИДЕО ({videos.length})
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: 20,
              }}
            >
              {videos.map((vid) => (
                <div
                  key={vid.id}
                  className="lk-card"
                  style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}
                >
                  {vid.thumbnail && (
                    <div style={{ aspectRatio: "16 / 10", background: "var(--soft-ivory)", position: "relative" }}>
                      <img
                        src={vid.thumbnail}
                        alt={vid.name}
                        style={{ width: "100%", height: "100%", objectFit: "contain", padding: 16 }}
                      />
                    </div>
                  )}
                  <div style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <div>
                      <strong style={{ fontSize: 16, color: "var(--cocoa-deep)" }}>{vid.name}</strong>
                      <div style={{ fontSize: 12.5, color: "var(--ink-muted)" }}>YouTube албан ёсны видео</div>
                    </div>
                    {vid.videoUrl && (
                      <a
                        href={vid.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lk-btn lk-btn-primary lk-btn-sm"
                      >
                        <PlayCircle size={15} /> Үзэх <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Official Articles */}
        <div style={{ display: "grid", gap: 24 }}>
          {articles.map((art) => (
            <article key={art.id} id={`article-${art.id}`} className="lk-card">
              <div className={art.image ? "lk-article-grid" : undefined}>
                {art.image && (
                  <div
                    style={{
                      borderRadius: 18,
                      overflow: "hidden",
                      border: "1px solid var(--border)",
                      background: "var(--soft-ivory)",
                    }}
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      style={{ width: "100%", height: "auto", objectFit: "cover" }}
                    />
                  </div>
                )}
                <div>
                  <div className="lk-eyebrow" style={{ marginBottom: 6 }}>
                    {art.createdAt ? new Date(art.createdAt).toLocaleDateString("mn-MN") : "LELLI KELLY"}
                  </div>
                  <h2 className="lk-serif" style={{ margin: "0 0 12px", fontSize: 30, color: "var(--cocoa-deep)" }}>
                    {art.title}
                  </h2>
                  <div style={{ fontSize: 14.5, lineHeight: 1.78, color: "var(--cocoa-brown)", whiteSpace: "pre-line" }}>
                    {art.body}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
