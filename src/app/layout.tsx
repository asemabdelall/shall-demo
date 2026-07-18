import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNav } from "@/components/layout/BottomNav";
import { CartProvider } from "@/hooks/useCart";
import { WishlistProvider } from "@/hooks/useWishlist";

const cairo = Cairo({
  variable: "--font-sans",
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "1000"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "شال | SHAL — Luxury Kuwaiti Shawls",
    template: "%s | شال SHAL",
  },
  description: "Premium handcrafted shawls from Kuwait. Traditional craftsmanship meets modern elegance.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="flex-1 pb-14 md:pb-0">{children}</main>
            <BottomNav />
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
