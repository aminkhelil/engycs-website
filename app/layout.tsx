import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://engycs.com"),
  title: {
    default: "Engycs — The AI Studio for Serious Companies",
    template: "%s | Engycs",
  },
  description:
    "We build connected AI systems that automate the chaos and give your company speed, accuracy and leverage. AI solutions for travel, hospitality, and airline operations.",
  keywords: [
    "AI studio",
    "AI solutions",
    "travel AI",
    "hospitality AI",
    "airline operations",
    "business automation",
    "AI systems",
  ],
  authors: [{ name: "Engycs" }],
  creator: "Engycs",
  publisher: "Engycs",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://engycs.com",
    siteName: "Engycs",
    title: "Engycs — The AI Studio for Serious Companies",
    description:
      "We build connected AI systems that automate the chaos and give your company speed, accuracy and leverage.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engycs — The AI Studio for Serious Companies",
    description:
      "We build connected AI systems that automate the chaos and give your company speed, accuracy and leverage.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
