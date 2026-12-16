import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const title = `${site.fullName}, software developer`;

export const metadata: Metadata = {
  title,
  description: site.description,
  openGraph: { title, description: site.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0a0b10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
