import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lelli Kelly Mongolia | Magical Italian Kids Fashion",
  description: "Every little step deserves to sparkle — Lelli Kelly, Bull Boys, Froddo & Swarovski Limited Edition.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
