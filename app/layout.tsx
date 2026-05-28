import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/Global/Nav/Nav";
import { Footer } from "./components/Global/Footer/Footer-Temp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TNN Coaching | Transform Yourself",
  description:
    "Elite physique and mindset architecture. Bespoke 12 and 24-week transformation phases designed for high-performance individuals.",
  keywords: [
    "Online Coaching",
    "Physique Architecture",
    "Personal Training",
    "TNN Coaching",
  ],
  authors: [{ name: "TNN Coaching" }],
  openGraph: {
    title: "TNN Coaching | Transform Yourself",
    description: "Transform your physique and your mindset architecture",
    url: "https://tnncoaching.co.uk",
    siteName: "TNN Coaching",
    images: [
      {
        url: "/og-image.jpg", // TODO: this needs to be updated
        width: 1200,
        height: 630,
        alt: "TNN Coaching Transformation Architecture",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TNN Coaching | Transform Yourself",
    description:
      "Elite-level physique architecture. No guesswork. Just results.",
    images: ["/og-image.jpg"], // TODO: this needs to be updated
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
