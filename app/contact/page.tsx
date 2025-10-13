import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterEmbed } from "@/components/newsletter-embed"
import { Users, Rocket, Sparkles } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
                Let's Build Together
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-100">
                Whether you're looking to join our team, start a new venture, or build an AI solution — we're here to
                help you succeed.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-card/50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
              <a
                href="https://hq.engycs.com/join-as-builder"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 bg-background border border-border rounded-lg text-center hover:border-[#C0C0C0]/50 transition-all animate-float block"
              >
                <div className="w-16 h-16 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-6 mx-auto animate-pulse-glow group-hover:scale-110 transition-transform">
                  <Users className="h-8 w-8 text-[#C0C0C0]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Become a Builder</h3>
                <p className="text-muted-foreground mb-4">
                  Join our team of engineers and AI specialists building the future of automation
                </p>
                <span className="text-[#C0C0C0] group-hover:underline">Join our team →</span>
              </a>

              <a
                href="https://hq.engycs.com/start-a-venture"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 bg-background border border-border rounded-lg text-center hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-100 block"
              >
                <div className="w-16 h-16 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-6 mx-auto animate-pulse-glow animate-delay-100 group-hover:scale-110 transition-transform">
                  <Rocket className="h-8 w-8 text-[#C0C0C0]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Start a Venture</h3>
                <p className="text-muted-foreground mb-4">
                  Partner with us to launch innovative AI-powered products and solutions
                </p>
                <span className="text-[#C0C0C0] group-hover:underline">Launch together →</span>
              </a>

              <a
                href="https://hq.engycs.com/build-an-ai-solution"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 bg-background border border-border rounded-lg text-center hover:border-[#C0C0C0]/50 transition-all animate-float animate-delay-200 block"
              >
                <div className="w-16 h-16 bg-[#C0C0C0]/10 rounded-lg flex items-center justify-center mb-6 mx-auto animate-pulse-glow animate-delay-200 group-hover:scale-110 transition-transform">
                  <Sparkles className="h-8 w-8 text-[#C0C0C0]" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">Start AI Project</h3>
                <p className="text-muted-foreground mb-4">
                  Transform your operations with custom AI systems designed for your business
                </p>
                <span className="text-[#C0C0C0] group-hover:underline">Get started →</span>
              </a>
            </div>
          </div>
        </section>

        <NewsletterEmbed />
      </main>
      <Footer />
    </div>
  )
}
