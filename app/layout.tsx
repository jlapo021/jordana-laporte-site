import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jordana Laporte | Career & Life Coach and Speaker | Toronto",
  description: "Jordana Laporte is an ICF-credentialed career and life coach and speaker in Toronto, offering coaching, workshops and talks on career growth, resilience and personal development.",
  keywords: ["career and life coach Toronto", "career coaching services Toronto", "Toronto life coach", "personal growth coaching", "professional development coaching", "career transition coach Toronto", "life coach for career change", "career change guidance", "Toronto speaker", "coaching skills workshops", "Canadian job market for newcomers", "resilience speaker"],
  openGraph: {
    title: "Jordana Laporte | Career & Life Coach and Speaker | Toronto",
    description: "Expand your possibilities. Career and life coaching, speaking engagements and workshops for meaningful personal and professional growth.",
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
    title: "Jordana Laporte | Career & Life Coach and Speaker | Toronto",
    description: "Career and life coaching, speaking engagements and workshops with Jordana Laporte.",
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
