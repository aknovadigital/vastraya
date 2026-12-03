import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "VASTRAYA — The Art of Indian Textiles", template: "%s | VASTRAYA" },
  description: "Discover the art of Indian textiles at VASTRAYA, a contemporary textile house from Surat. Explore sarees, fabrics, craftsmanship and wholesale collections.",
  applicationName: "VASTRAYA",
  openGraph: {
    title: "VASTRAYA | The Art of Indian Textiles",
    description: "Rooted in craft. Open to the world. Discover contemporary Indian textiles from Surat.",
    siteName: "VASTRAYA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
