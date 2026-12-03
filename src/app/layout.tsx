import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "VASTRAYA | Premium Indian Textiles from Surat",
    template: "%s | VASTRAYA",
  },
  description:
    "Discover thoughtfully curated sarees and Indian textiles from VASTRAYA, Surat. Explore collections and enquire about wholesale partnerships.",
  applicationName: "VASTRAYA",
  openGraph: {
    title: "VASTRAYA | Premium Indian Textiles from Surat",
    description:
      "A considered collection of sarees and Indian textiles. Wholesale enquiries welcome.",
    siteName: "VASTRAYA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
