import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { LogoStrip } from "@/components/logo-strip"
import { FrustrationBlock } from "@/components/frustration-block"
import { TransformationBlock } from "@/components/transformation-block"
import { ProcessSection } from "@/components/process-section"
import { ProofSection } from "@/components/proof-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { FinalCTA } from "@/components/final-cta"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI Travel Agent & AI Solutions for Travel Operations | Engycs",
  description:
    "Leading AI solutions for travel & hospitality. AI travel agents, AI for airline operations teams, and intelligent automation for travel companies. Transform your operations with connected AI systems.",
  keywords: [
    "ai travel agent",
    "ai in travel operations",
    "AI solutions for travel & hospitality",
    "AI for Airline operations teams",
    "travel automation",
    "hospitality AI",
    "intelligent travel systems",
  ],
  openGraph: {
    title: "AI Travel Agent & AI Solutions for Travel Operations | Engycs",
    description:
      "Transform your travel operations with AI. Connected systems for airlines, hotels, and travel companies.",
    url: "https://engycs.com",
    siteName: "Engycs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Travel Agent & AI Solutions for Travel Operations | Engycs",
    description:
      "Transform your travel operations with AI. Connected systems for airlines, hotels, and travel companies.",
  },
  alternates: {
    canonical: "https://engycs.com",
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <LogoStrip />
        <FrustrationBlock />
        <TransformationBlock />
        <ProcessSection />
        <ProofSection />
        <PhilosophySection />
        <FinalCTA />
        <NewsletterEmbed />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Engycs",
            description: "The AI Studio for Serious Companies in Travel & Hospitality",
            url: "https://engycs.com",
            logo: "https://engycs.com/images/engycs-logo.png",
            sameAs: ["https://linkedin.com/company/engycs"],
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "Sales",
              url: "https://engycs.com/contact",
            },
          }),
        }}
      />
    </div>
  )
}
