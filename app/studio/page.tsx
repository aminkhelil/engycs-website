import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
                We've built systems long before "AI" was a buzzword.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-100">
                For 15 years we've integrated APIs, built ERPs, and automated workflows for serious industries. Now we
                focus that same discipline on one mission: turning complexity into clarity with AI.
              </p>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {[
                  {
                    title: "Deep integration experience",
                    desc: "Amadeus, ERP, Booking APIs — we've connected them all",
                  },
                  {
                    title: "Real engineers, not 'prompt wizards'",
                    desc: "15 years of building enterprise systems that actually work",
                  },
                  {
                    title: "Products born from practice",
                    desc: "Travelycs, Labeeb AI, and Safarwise — built from real-world needs",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-background border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all animate-slide-in-left animate-delay-${i * 100}`}
                  >
                    <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground text-lg">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl lg:text-5xl font-bold mb-16 text-center text-balance">Meet the team</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    name: "Amin",
                    role: "Founder",
                    desc: "Visionary leader with 15 years of enterprise system experience",
                    image: "/images/team/amin.jpg", // Added Amin's image
                  },
                  {
                    name: "Anes",
                    role: "Tech Lead",
                    desc: "Architecting robust AI solutions and leading technical strategy",
                    image: "/images/team/anes.jpeg",
                  },
                  {
                    name: "Fahed",
                    role: "AI Engineer",
                    desc: "Building intelligent systems that solve complex problems",
                    image: "/images/team/fahed.jpeg",
                  },
                  {
                    name: "Hadj",
                    role: "AI Engineer",
                    desc: "Crafting advanced AI workflows and integrations",
                    image: "/images/team/hadj.png",
                  },
                  {
                    name: "Justin",
                    role: "AI Consultant",
                    desc: "Strategic advisor bringing deep AI expertise to client projects",
                    image: "/images/team/justin.jpeg",
                  },
                  {
                    name: "Labeeb",
                    role: "AI Colleague",
                    desc: "Our AI assistant helping us build better solutions",
                    image: "/images/team/labeeb.png",
                  },
                ].map((member, i) => (
                  <div
                    key={i}
                    className={`p-8 bg-card border border-border rounded-lg text-center hover:border-[#C0C0C0]/50 transition-all animate-fade-in-up animate-delay-${i * 100} group`}
                  >
                    <div className="w-32 h-32 mx-auto mb-4 relative overflow-hidden rounded-full border-2 border-[#C0C0C0]/20 group-hover:border-[#C0C0C0] transition-all animate-pulse-glow">
                      {member.image ? (
                        <Image
                          src={member.image || "/placeholder.svg"}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#C0C0C0]/10 flex items-center justify-center">
                          <span className="text-4xl font-bold text-[#C0C0C0]">{member.name.charAt(0)}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                    <p className="text-[#C0C0C0] mb-3">{member.role}</p>
                    <p className="text-muted-foreground">{member.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Ready to work with serious builders?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's design a system that actually works for your business.
              </p>
              <Button size="lg" asChild className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black">
                <a href="https://hq.safarwise.com/build-an-ai-solution" target="_blank" rel="noopener noreferrer">
                  Start a Project
                </a>
              </Button>
            </div>
          </div>
        </section>

        <NewsletterEmbed />
      </main>
      <Footer />
    </div>
  )
}
