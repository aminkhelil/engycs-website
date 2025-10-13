"use client"

export function LogoStrip() {
  const logos = [
    { name: "Amadeus", width: 140 },
    { name: "Hyatt", width: 100 },
    { name: "IATA", width: 90 },
    { name: "Expedia", width: 120 },
    { name: "Google", width: 110 },
    { name: "OpenAI", width: 100 },
    { name: "N8N", width: 80 },
  ]

  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos]

  return (
    <section className="py-16 border-y border-border/40 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by leading travel, hospitality and transport companies
        </p>

        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center px-8 flex-shrink-0"
                style={{ width: `${logo.width + 64}px` }}
              >
                <div className="text-2xl font-bold text-muted-foreground/60 hover:text-foreground transition-colors">
                  {logo.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
