import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap"
});

const notoSerif = Noto_Serif({
  subsets: ["latin", "latin-ext"],
  variable: "--font-noto-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: {
    default: "Koğ Suit Otel | Varto, Muş",
    template: "%s | Koğ Suit Otel"
  },
  description: "Muş Varto'da dağ manzarası, sakin mimari ve butik konforu bir araya getiren Koğ Suit Otel."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${inter.variable} ${notoSerif.variable}`}>
      <body className="min-h-screen bg-background font-sans text-on-background antialiased">{children}</body>
    </html>
  );
}
