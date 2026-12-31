import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jordana Laporte | Career & Life Coach Toronto",
  description: "Career and life coaching with Jordana Laporte, ICF-credentialed coach in Toronto. Gain clarity, build confidence and achieve meaningful personal and professional growth.",
  keywords: ["career and life coach Toronto", "career coaching services Toronto", "Toronto life coach", "personal growth coaching", "professional development coaching", "career transition coach Toronto", "life coach for career change", "career change guidance"],
  openGraph: {
    title: "Jordana Laporte | Career & Life Coach Toronto",
    description: "Expand your possibilities. Define your own success. Career and life coaching for meaningful personal and professional growth.",
    url: "https://jordanalaporte.com",
    siteName: "Jordana Laporte Coaching",
    images: [
      {
        url: "/images/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Jordana Laporte Career & Life Coaching Toronto",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jordana Laporte | Career & Life Coach Toronto",
    description: "Gain clarity, build confidence and create meaningful personal and professional growth with Jordana Laporte.",
    images: ["/images/hero-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
