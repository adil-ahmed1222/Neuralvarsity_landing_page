import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuralVarsity.ai | Building Future AI Engineers",
  description:
    "Master Data Analytics, Data Science & Applied AI with Industry-Level Training. Reserve your free masterclass seat today.",
  keywords: [
    "AI education",
    "data science course",
    "data analytics",
    "machine learning",
    "generative AI",
    "NeuralVarsity",
  ],
  openGraph: {
    title: "NeuralVarsity.ai | Building Future AI Engineers",
    description:
      "Master Data Analytics, Data Science & Applied AI with Industry-Level Training.",
    type: "website",
    locale: "en_US",
    siteName: "NeuralVarsity.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralVarsity.ai",
    description:
      "Master Data Analytics, Data Science & Applied AI with Industry-Level Training.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="bg-black text-white antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
