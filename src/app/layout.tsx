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
    default: "VASTRAYA — The Thread That Becomes a World",
    template: "%s | VASTRAYA",
  },
  description:
    "Enter VASTRAYA, an experimental textile world from Surat. Explore the threads, patterns and collections behind Indian textile culture.",
  applicationName: "VASTRAYA",
  openGraph: {
    title: "VASTRAYA | Premium Indian Textiles from Surat",
    description:
      "A new dimension of Indian textile culture. Follow the thread into the VASTRAYA world.",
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
