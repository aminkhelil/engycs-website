"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Button } from "@/components/ui/button"
import { Zap, MessageSquare, BarChart3, Brain } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"

export default function SolutionsClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-6 px-4 py-2 bg-[#C0C0C0]/10 border border-[#C0C0C0]/20 rounded-full text-sm text-[#C0C0C0] animate-fade-in-up">
                AI Systems for Travel & Hospitality
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up animate-delay-100">
                Manual operations are your biggest hidden expense.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-200">
                Across hotels, airlines and travel companies, 70% of daily work is still repetitive, reactive and
                human-dependent. We design and deploy AI systems that cut the noise, connect your tools and let your
                team operate 10× faster.
              </p>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance animate-slide-in-left">
                Your teams aren't inefficient — your workflows are outdated.
              </h2>
              <p className="text-xl text-muted-foreground mb-8 text-pretty animate-slide-in-left animate-delay-100">
                Every day your staff re-types data, replies to the same messages, or copies info between systems. The
                result: slow response, missing insights, and decisions based on yesterday's numbers.
              </p>
            </div>
          </div>
        </section>

        {/* What We Build Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  Connected intelligence across your entire operation.
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                  Engycs doesn't sell software — we engineer AI systems that plug into what you already use: Amadeus,
                  Travelport, Sabre, PMS, CRM, Booking APIs. Our systems automate repetitive tasks, trigger workflows,
                  generate insights and learn from your data.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="p-6 bg-card border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float">
                  <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 animate-pulse-glow">
                    <MessageSquare className="h-6 w-6 text-[#C0C0C0]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Travel AI Agents</h3>
                  <p className="text-muted-foreground">Manage quotes, bookings, refunds</p>
                </div>

                <div className="p-6 bg-card border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-100">
                  <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 animate-pulse-glow animate-delay-100">
                    <Brain className="h-6 w-6 text-[#C0C0C0]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Hotel Concierges</h3>
                  <p className="text-muted-foreground">Handle guest requests & upsells</p>
                </div>

                <div className="p-6 bg-card border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-200">
                  <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 animate-pulse-glow animate-delay-200">
                    <Zap className="h-6 w-6 text-[#C0C0C0]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Back-office Automation</h3>
                  <p className="text-muted-foreground">Sync payments, invoices, manifests</p>
                </div>

                <div className="p-6 bg-card border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-300">
                  <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 animate-pulse-glow animate-delay-300">
                    <BarChart3 className="h-6 w-6 text-[#C0C0C0]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Operations Intelligence</h3>
                  <p className="text-muted-foreground">Real-time dashboards & forecasts</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-center text-balance">
                We turn your operations into an intelligent system.
              </h2>
              <div className="space-y-8 mt-16">
                {[
                  {
                    step: "1",
                    title: "Audit",
                    desc: "We analyze where automation brings the fastest ROI (manual work, communication, data flow).",
                  },
                  {
                    step: "2",
                    title: "Design",
                    desc: "We blueprint your AI system: what connects, what automates, what predicts.",
                  },
                  { step: "3", title: "Build", desc: "We implement your custom agents, workflows, and data logic." },
                  { step: "4", title: "Optimize", desc: "We measure performance and expand to new departments." },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex gap-6 items-start animate-slide-in-right animate-delay-${(i + 1) * 100}`}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-[#C0C0C0]/10 border border-[#C0C0C0]/20 rounded-lg flex items-center justify-center text-xl font-bold text-[#C0C0C0] animate-pulse-glow">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-lg">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Book a Discovery Call
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Industry Impact Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">
                Real automation. Real impact.
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Travel consolidator",
                    result: "Reduced manual reporting by 75%, improved accuracy across 4 offices.",
                  },
                  {
                    title: "Hotel group",
                    result: "40% faster guest response times with an AI concierge trained on property data.",
                  },
                  { title: "Airline service partner", result: "Automated refund process, 60% fewer ticket errors." },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-card border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-fade-in-up animate-delay-${(i + 1) * 100}`}
                  >
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-lg text-muted-foreground">{item.result}</p>
                  </div>
                ))}
              </div>
              <p className="text-center text-muted-foreground mt-12 text-lg">
                Results vary — impact doesn't. The return is always measurable.
              </p>
            </div>
          </div>
        </section>

        {/* Why Engycs Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                We build systems that last, not demos that fade.
              </h2>
              <p className="text-xl text-muted-foreground mb-12 text-pretty">
                15 years in enterprise integrations. We've built APIs, CRMs and ERP extensions before "AI" was trendy.
                Our strength isn't hype — it's understanding how your operations actually work.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[
                  "Proven integrations (Amadeus, Booking.com, ERPNext, WhatsApp API)",
                  "Fast implementation, zero vendor lock-in",
                  "Ongoing optimization & support",
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-6 bg-background border border-border rounded-lg animate-fade-in-up animate-delay-${(i + 1) * 100}`}
                  >
                    <p className="text-lg">{item}</p>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black" asChild>
                <a href="https://hq.safarwise.com/build-an-ai-solution" target="_blank" rel="noopener noreferrer">
                  Start Your AI Project
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <NewsletterEmbed />
      <Footer />
      <BookingModal
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        title="Book a Discovery Call"
        description="Let's discuss how AI can transform your operations"
      />
    </div>
  )
}
