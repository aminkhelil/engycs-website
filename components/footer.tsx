import Link from "next/link"

export function Footer() {
  const navigation = {
    solutions: [
      { name: "AI Solutions", href: "/solutions" },
      { name: "Travel AI Agents", href: "/travelycs" },
      { name: "Hotel Automation", href: "/labeeb-ai" },
      { name: "Operations Intelligence", href: "/solutions" },
    ],
    products: [
      { name: "Travelycs", href: "#travelycs" },
      { name: "Labeeb AI", href: "#labeeb" },
      { name: "Safarwise", href: "#safarwise" },
    ],
    company: [
      { name: "About", href: "/studio" },
      { name: "Contact", href: "/contact" },
    ],
  }

  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <div className="text-2xl font-bold text-foreground">Engycs</div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">The AI Studio for Serious Companies</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Solutions</h3>
            <ul className="space-y-3">
              {navigation.solutions.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Products</h3>
            <ul className="space-y-3">
              {navigation.products.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/40">
          <p className="text-sm text-muted-foreground text-center">© 2026 Engycs Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
