import type { Metadata } from "next";
import { Cormorant_Garamond, Bebas_Neue, Inter, Permanent_Marker } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const marker = Permanent_Marker({
  variable: "--font-marker",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Angel Heart Tattoo & Piercing Studio | Rotherham's Longest Serving Tattooist",
  description: "Angel Heart Tattoo & Piercing Studio is Rotherham's longest serving tattoo & body piercing studio with over 35 years experience, led by Dave. Custom tattoos, cover-ups, sterile piercing, and walk-ins in Clifton, Rotherham.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${bebas.variable} ${inter.variable} ${marker.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-brand-dark text-brand-white font-sans flex flex-col">{children}</body>
    </html>
  );
}
