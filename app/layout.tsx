import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Portal Akreditasi - RS Mutiara Sukma",
  description: "Portal akses dokumen akreditasi, standar Kemenkes 2024, dan sistem Sidokar RS Mutiara Sukma. Akses cepat dan aman untuk semua dokumen akreditasi rumah sakit.",
  keywords: ["akreditasi", "rumah sakit", "RS Mutiara Sukma", "Kemenkes 2024", "Sidokar", "dokumen akreditasi", "standar akreditasi"],
  authors: [{ name: "WebInstant.id", url: "https://webinstant.id" }],
  openGraph: {
    title: "Portal Akreditasi - RS Mutiara Sukma",
    description: "Akses cepat ke dokumen akreditasi, standar Kemenkes 2024, dan sistem Sidokar",
    type: "website",
    locale: "id_ID",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
