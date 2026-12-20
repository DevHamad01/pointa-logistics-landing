import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pointa | Fleet & Load Management for Logistics Teams",
  description:
    "Pointa brings fleet management, intelligent load planning, axle balance and shipment visibility into one connected dashboard.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
