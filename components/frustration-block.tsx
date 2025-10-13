import { Button } from "@/components/ui/button"
import { AlertCircle, ArrowRight } from "lucide-react"

export function FrustrationBlock() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 text-destructive mb-6">
            <AlertCircle className="w-8 h-8" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            You don't have a people problem. <span className="text-primary">You have a process problem.</span>
          </h2>

          <div className="prose prose-lg prose-invert mx-auto mb-8">
            <p className="text-xl text-muted-foreground leading-relaxed">Every company hits the same wall:</p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Requests repeat. Data lives in 10 places. Reports arrive too late. Managers keep firefighting while
              competitors move faster.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-card border border-border/50 mb-8">
            <p className="text-base text-muted-foreground">
              <span className="font-semibold text-foreground">The hidden cost?</span> Lost focus, slow response, and
              teams that can't scale.
            </p>
          </div>

          <Button size="lg" variant="outline" className="group bg-transparent">
            Find your biggest automation gap
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
