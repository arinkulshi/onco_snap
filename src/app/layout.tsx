import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OncoSnap — VA Oncology Timeline & Chart Companion",
  description:
    "Visual oncology timeline and click-to-proof chart companion for community VA oncologists.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
