import { Zap, Link2, BarChart3, CheckCircle2 } from "lucide-react"

export function TransformationBlock() {
  const features = [
    {
      icon: Link2,
      title: "Data connected",
      description: "All your tools talking to each other",
    },
    {
      icon: Zap,
      title: "Work automated",
      description: "Repetitive tasks handled by AI",
    },
    {
      icon: BarChart3,
      title: "Results measured",
      description: "Clear visibility across teams",
    },
  ]

  const benefits = ["Reduce manual ops by up to 60%", "Faster client response", "Clear visibility across teams"]

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            We replace manual workflows with <span className="text-primary">intelligent systems.</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
            Engycs Builders connects your tools, trains custom AI-agents on your data, and automates the work your team
            hates doing — from follow-ups to forecasting.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mb-4">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 max-w-3xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50">
              <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
