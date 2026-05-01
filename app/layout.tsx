import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif"
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tpcabinet.com"),
  title: "The Perfect Cabinet | Virtual Atelier",
  description:
    "A design-first cabinet and remodeling atelier for kitchens, baths, custom millwork, and complete home transformations in Collin County and Dallas.",
  openGraph: {
    title: "The Perfect Cabinet | Virtual Atelier",
    description:
      "Custom cabinetry and remodeling presented as a high-end modular design sanctuary.",
    images: ["/images/hero-kitchen.jpg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
