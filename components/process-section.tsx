import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Map reality",
      description: "We identify your highest-leverage workflows to automate first.",
    },
    {
      number: "02",
      title: "Build smart systems",
      description: "We design, integrate and train AI agents around your operations.",
    },
    {
      number: "03",
      title: "Scale impact",
      description: "We optimize, expand and let your teams do 10× more with the same resources.",
    },
  ]

  return (
    <section id="process" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            From scattered to <span className="text-primary">systemized.</span>
          </h2>
          <p className="text-lg text-muted-foreground">We don't sell theory. We install momentum.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="mb-4">
                <span className="text-6xl font-bold text-primary/20">{step.number}</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-6 lg:-right-8">
                  <ArrowRight className="w-6 h-6 text-primary/30" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="group" asChild>
            <a href="https://hq.safarwise.com/build-an-ai-solution" target="_blank" rel="noopener noreferrer">
              Start a Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
