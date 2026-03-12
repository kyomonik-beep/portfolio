import type { Metadata } from "next";
import { Kalam, Patrick_Hand } from "next/font/google";
import "./globals.css";

const kalam = Kalam({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-kalam",
  display: "swap",
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-patrick",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kyomonik.dev"),
  title: "Kyomonik | AI Engineer & Fullstack Developer",
  description:
    "AI Engineer based in Singapore specializing in RAG systems, LLM fine-tuning, and fullstack development. NUS graduate with expertise in modern web technologies and AI/ML.",
  keywords: [
    "AI Engineer",
    "Fullstack Developer",
    "Singapore",
    "NUS",
    "RAG",
    "LLM",
    "LangChain",
    "React",
    "Next.js",
    "Python",
    "TypeScript",
  ],
  authors: [{ name: "Kyomonik" }],
  creator: "Kyomonik",
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: "https://kyomonik.dev",
    siteName: "Kyomonik Portfolio",
    title: "Kyomonik | AI Engineer & Fullstack Developer",
    description:
      "AI Engineer based in Singapore specializing in RAG systems, LLM fine-tuning, and fullstack development.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kyomonik - AI Engineer & Fullstack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyomonik | AI Engineer & Fullstack Developer",
    description:
      "AI Engineer based in Singapore specializing in RAG systems, LLM fine-tuning, and fullstack development.",
    images: ["/og-image.png"],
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
    <html lang="en" className={`${kalam.variable} ${patrickHand.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
