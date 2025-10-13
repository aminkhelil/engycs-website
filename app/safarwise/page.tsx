import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, Users, Star } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Safarwise - AI Umrah Planner & AI Travel Concierge | Engycs",
  description:
    "Premium AI-powered travel membership for Muslim travelers. AI umrah planner, personalized travel concierge, and exclusive access to global travel network.",
  keywords: [
    "ai umrah planner",
    "ai travel concierge",
    "Muslim travel planning",
    "Umrah planning AI",
    "Islamic travel services",
    "premium travel membership",
  ],
  openGraph: {
    title: "Safarwise - AI Umrah Planner & AI Travel Concierge",
    description: "Premium AI-powered travel membership with personalized Umrah planning and travel concierge services.",
    url: "https://engycs.com/safarwise",
    type: "website",
  },
  alternates: {
    canonical: "https://engycs.com/safarwise",
  },
}

export default function SafarwisePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-6 px-4 py-2 bg-[#C0C0C0]/10 border border-[#C0C0C0]/20 rounded-full text-sm text-[#C0C0C0] animate-fade-in-up">
                The Premium Membership Platform
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up animate-delay-100">
                Travel smart. Plan better. Experience deeper.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-200">
                Safarwise blends premium concierge services, AI-powered trip planning, and exclusive access to our
                global travel network. Designed for the modern Muslim traveler who values time, purpose and experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
                <Button size="lg" asChild className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black">
                  <Link href="https://safarwise.com" target="_blank">
                    Explore Membership <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">
                AI-powered travel membership for Muslim entrepreneurs & explorers.
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: Globe,
                    title: "Personalized Umrah & travel plans",
                    desc: "Powered by Labeeb AI for tailored experiences",
                  },
                  { icon: Star, title: "Concierge support", desc: "Member-only offers and dedicated assistance" },
                  { icon: Users, title: "Global network access", desc: "Trusted partners in over 10 countries" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-background border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-${i * 100}`}
                  >
                    <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 animate-pulse-glow">
                      <item.icon className="h-6 w-6 text-[#C0C0C0]" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-lg">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Proof Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="p-12 bg-card border border-[#C0C0C0]/20 rounded-lg animate-pulse-glow">
                <p className="text-3xl font-bold mb-4">Trusted by professionals and families in over 10 countries.</p>
              </div>
              <div className="mt-12">
                <Button size="lg" asChild className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black">
                  <Link href="https://safarwise.com" target="_blank">
                    Join Safarwise
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <NewsletterEmbed />
      </main>
      <Footer />
    </div>
  )
}
