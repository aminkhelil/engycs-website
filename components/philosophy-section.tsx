import { Code2, Cpu, Layers } from "lucide-react"

export function PhilosophySection() {
  const highlights = [
    {
      icon: Layers,
      text: "Deep integration experience (Amadeus, ERP, Booking APIs)",
    },
    {
      icon: Code2,
      text: 'Real engineers, not "prompt wizards"',
    },
    {
      icon: Cpu,
      text: "Products born from practice: Travelycs, Labeeb AI, Safarwise",
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            We've built systems long before <span className="text-primary">"AI" was a buzzword.</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 text-pretty">
            For 15 years we've integrated APIs, built ERPs, and automated workflows for serious industries. Now we focus
            that same discipline on one mission:{" "}
            <span className="text-foreground font-medium">turning complexity into clarity with AI.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {highlights.map((highlight, index) => (
            <div key={index} className="flex items-start gap-4 p-6 rounded-lg bg-card border border-border/50">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <highlight.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed pt-1">{highlight.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
