import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Elite Properties SG | 精英地产 — Your Trusted Property Partner",
  description: "Singapore's premier AI-powered real estate agency. Find your dream property with Elite Properties SG. HDB, Condo, Landed & Commercial.",
  keywords: "Singapore property, real estate agent, HDB, condo, landed, property investment, Elite Properties SG",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
