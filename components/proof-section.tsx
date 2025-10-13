import { TrendingUp } from "lucide-react"

export function ProofSection() {
  const cases = [
    {
      industry: "Global travel company",
      result: "reduced 75% manual reporting through AI data sync.",
    },
    {
      industry: "Hotel chains",
      result: "cut guest response time from hours to minutes.",
    },
    {
      industry: "Airline services provider",
      result: "automated refund workflows, slashing backlog in half.",
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
            <TrendingUp className="w-8 h-8" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            Real systems. <span className="text-primary">Measurable impact.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {cases.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-colors"
            >
              <p className="text-base leading-relaxed">
                <span className="font-semibold text-foreground">{item.industry}</span>
                {" — "}
                <span className="text-muted-foreground">{item.result}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Every result is traceable — fewer steps, faster flow, higher profit.
          </p>
        </div>
      </div>
    </section>
  )
}
