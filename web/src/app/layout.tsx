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
  title: "Premium AI Unlock Agent",
  description:
    "Discover legitimate ways to access premium AI models for free with curated unlock routes, daily credit refreshes, and trusted community mirrors.",
  openGraph: {
    title: "Premium AI Unlock Agent",
    description:
      "Strategize free access to GPT-4, Claude 3.5, Gemini 1.5 Pro and more via official unlocks, credit loops, and community mirrors.",
    url: "https://agentic-ce901cba.vercel.app",
    siteName: "Premium AI Unlock Agent",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium AI Unlock Agent",
    description:
      "Agentic guide to accessing premium AI tools for free with curated routes and safety notes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
