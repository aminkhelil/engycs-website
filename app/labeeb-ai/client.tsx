"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle, Clock, Zap } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"

export default function LabeebAIClient() {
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
                The Assistant Framework
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up animate-delay-100">
                Trained on your data. Available 24/7.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-200">
                Labeeb AI is a conversational assistant that acts like a real team member — answering guest requests,
                handling quotes, or coordinating bookings — all in your tone, language and process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
                <Button
                  size="lg"
                  className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Meet Labeeb <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">
                Your AI colleague for travel and hospitality.
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Hotels", desc: "Guest concierge for rooms, dining & services" },
                  { title: "Travel", desc: "Agent assistant for quotes & itineraries" },
                  { title: "Airlines", desc: "Refund & customer service automation" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-background border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-${i * 100}`}
                  >
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-lg">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Key Results Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">
                Real impact, measurable results.
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { icon: Zap, stat: "40%", desc: "Less workload for front-office staff" },
                  { icon: Clock, stat: "24/7", desc: "Instant response on WhatsApp, chat or voice" },
                  { icon: MessageCircle, stat: "Zero-code", desc: "Integration with your systems" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-card border border-border rounded-lg text-center animate-fade-in-up animate-delay-${i * 100}`}
                  >
                    <div className="w-12 h-12 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-4 mx-auto animate-pulse-glow">
                      <item.icon className="h-6 w-6 text-[#C0C0C0]" />
                    </div>
                    <div className="text-4xl font-bold mb-2 text-[#C0C0C0]">{item.stat}</div>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Try the Assistant Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Embed */}
        <NewsletterEmbed />
      </main>
      <Footer />
      <BookingModal
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        title="Meet Labeeb AI"
        description="Experience how Labeeb can assist your team 24/7"
      />
    </div>
  )
}
