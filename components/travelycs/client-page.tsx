"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Button } from "@/components/ui/button"
import { ArrowRight, Database, FileText, Users, TrendingUp } from "lucide-react"
import Image from "next/image"
import { BookingModal } from "@/components/booking-modal"

export function TravelycsClientPage() {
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
                The Travel OS
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up animate-delay-100">
                Everything your spreadsheets can't do — done in one dashboard.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-200">
                Travelycs replaces manual booking sheets, customer lists and WhatsApp chaos with one clean system. Track
                clients, sales, payments and suppliers — in seconds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
                <Button
                  size="lg"
                  className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Platform Preview Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">
                  See your entire operation at a glance
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                  The Travelycs Desk gives you complete visibility into leads, bookings, customers, and tasks — all in
                  one intuitive interface.
                </p>
              </div>
              <div className="relative group animate-fade-in-up">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#C0C0C0]/20 via-[#C0C0C0]/40 to-[#C0C0C0]/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity animate-pulse-glow"></div>
                <div className="relative bg-card border border-[#C0C0C0]/30 rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/travelycs-dashboard.png"
                    alt="Travelycs Desk Dashboard Interface"
                    width={1920}
                    height={1080}
                    className="w-full h-auto"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Benefits Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">
                The back-office system built for real travel companies.
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    icon: Database,
                    title: "Centralized bookings & customer data",
                    desc: "All your client information, booking history, and preferences in one place",
                  },
                  {
                    icon: FileText,
                    title: "Auto-generated invoices and payment tracking",
                    desc: "Create professional invoices instantly and track payments in real-time",
                  },
                  {
                    icon: Users,
                    title: "Integrated supplier and partner management",
                    desc: "Manage relationships with hotels, airlines, and tour operators seamlessly",
                  },
                  {
                    icon: TrendingUp,
                    title: "Real-time reports and commission tracking",
                    desc: "See your business performance at a glance with live dashboards",
                  },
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
                <p className="text-3xl font-bold mb-4">
                  Agencies using Travelycs cut admin time by 60% and double their capacity per agent.
                </p>
              </div>
              <div className="mt-12">
                <Button
                  size="lg"
                  className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black"
                  onClick={() => setIsBookingOpen(true)}
                >
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        <NewsletterEmbed />
      </main>
      <Footer />
      <BookingModal
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
        title="Book a Travelycs Demo"
        description="See how Travelycs can transform your travel operations"
      />
    </div>
  )
}
