import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { ToastNotice } from "@/components/ToastNotice";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const nunito = Nunito_Sans({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LELLI KELLY MONGOLIA | Little Feet. Big Dreams.",
  description:
    "Италийн Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski хүүхдийн загварлаг гутлын албан ёсны онлайн дэлгүүр. Shangri-La Mall, 2 давхар.",
  openGraph: {
    title: "LELLI KELLY MONGOLIA — Every Little Step Deserves to Sparkle",
    description:
      "Охид, хөвгүүдийн Италийн Lelli Kelly, Bull Boys, Froddo болон Limited Edition with Swarovski гутлын албан ёсны цуглуулга.",
    locale: "mn_MN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${manrope.variable} ${cormorant.variable} ${nunito.variable}`}
    >
      <body>
        <StoreProvider>
          <Header />
          <main style={{ minHeight: "72vh" }}>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <ToastNotice />
        </StoreProvider>
      </body>
    </html>
  );
}
