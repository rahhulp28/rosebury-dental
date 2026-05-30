import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rosebury Square Dental Place | Family Dentist in York, Toronto",
  description:
    "Trusted family dental care on Marlee Ave in York, Toronto. Rosebury Square Dental Place offers honest, patient-first dentistry with a caring team. Call (416) 782-4475.",
  keywords: [
    "dentist York Toronto",
    "family dentist Marlee Ave",
    "dental clinic York",
    "dentist near Rosebury Square",
    "Toronto dental care",
    "Marlee Ave dentist",
    "dental hygienist York",
  ],
  openGraph: {
    title: "Rosebury Square Dental Place | Family Dentist in York, Toronto",
    description:
      "Honest, caring dental care for families in York, Toronto. Located at 145 Marlee Ave in Rosebury Square. Call (416) 782-4475.",
    type: "website",
    locale: "en_CA",
  },
  other: {
    // Local Business structured data is rendered inline in page.tsx
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
