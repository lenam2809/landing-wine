import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vinoy - Tinh Hoa Rượu Vang Nhập Khẩu",
  description: "Tuyển chọn rượu vang cao cấp từ Pháp, Ý, Chile. Quà tặng doanh nghiệp sang trọng.",
  keywords: ["rượu vang", "vang nhập khẩu", "vang pháp", "vang ý", "quà tết doanh nghiệp", "rượu vang cao cấp"],
  robots: "index, follow",
  alternates: {
    canonical: "https://vinoy.vn",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://vinoy.vn",
    siteName: "Vinoy",
    title: "Vinoy - Tinh Hoa Rượu Vang Nhập Khẩu",
    description: "Bộ sưu tập rượu vang thượng hạng & quà tặng đẳng cấp.",
  },
};

import { Header } from "@/components/layout/Header";
import { FloatingActions } from "@/components/ui/FloatingActions";

// ... (Metadata stays same)

import { CartProvider } from "@/lib/CartContext";

// ...

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-[#1C1C1C] text-[#F5F5F5]`}
      >
        <CartProvider>
          <Header />
          <main>{children}</main>
          <FloatingActions />
        </CartProvider>
      </body>
    </html>
  );
}
