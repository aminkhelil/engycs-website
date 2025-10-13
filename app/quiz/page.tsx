import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
                Take the AI Assessment
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty animate-fade-in-up animate-delay-100">
                Get your free automation roadmap in 3 minutes. Discover where AI can have the biggest impact on your
                operations.
              </p>
            </div>
          </div>
        </section>

        {/* Quiz Content */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="p-8 bg-card border border-border rounded-lg animate-fade-in-up animate-delay-200">
                <h2 className="text-2xl font-bold mb-6">Let's understand your operations</h2>
                <div className="space-y-6">
                  <div className="p-6 bg-background border border-border rounded-lg hover:border-[#C0C0C0]/50 transition-all cursor-pointer">
                    <h3 className="text-lg font-semibold mb-2">What's your biggest operational challenge?</h3>
                    <div className="space-y-3 mt-4">
                      {[
                        "Manual data entry and reporting",
                        "Slow customer response times",
                        "Disconnected systems and tools",
                        "Lack of real-time insights",
                      ].map((option, i) => (
                        <label
                          key={i}
                          className="flex items-center space-x-3 p-3 bg-card rounded hover:bg-muted cursor-pointer transition-colors"
                        >
                          <input type="radio" name="challenge" className="w-4 h-4" />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 bg-background border border-border rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">What industry are you in?</h3>
                    <div className="space-y-3 mt-4">
                      {["Travel & Tourism", "Hospitality & Hotels", "Airlines & Transportation", "Other"].map(
                        (option, i) => (
                          <label
                            key={i}
                            className="flex items-center space-x-3 p-3 bg-card rounded hover:bg-muted cursor-pointer transition-colors"
                          >
                            <input type="radio" name="industry" className="w-4 h-4" />
                            <span>{option}</span>
                          </label>
                        ),
                      )}
                    </div>
                  </div>

                  <Button size="lg" className="w-full bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black">
                    Get My Roadmap <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
