import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-jost",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "Kareem Builders | Custom Designer Homes",
  description:
    "Kareem Builders specializes in custom designer homes — new construction and renovation, commercial and residential. Serving NY, NJ, CT, PA, NE, KS, and CO.",
  keywords:
    "custom designer homes, new construction, renovation, general contractor, framing, roofing, siding, trim carpentry, masonry, New York, New Jersey, Connecticut, Pennsylvania, Nebraska, Kansas, Colorado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${jost.variable} ${dmMono.variable} antialiased bg-obsidian text-white`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
