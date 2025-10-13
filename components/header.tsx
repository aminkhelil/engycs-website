import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/engycs-logo.png"
              alt="Engycs Logo"
              width={32}
              height={32}
              className="animate-pulse-glow"
            />
            <div className="text-2xl font-bold text-foreground animate-pulse-glow">Engycs</div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/solutions" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              AI Solutions
            </Link>
            <div className="relative group">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Products
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link href="/travelycs" className="block px-4 py-2 text-sm hover:bg-muted rounded-t-lg">
                  Travelycs
                </Link>
                <Link href="/labeeb-ai" className="block px-4 py-2 text-sm hover:bg-muted">
                  Labeeb AI
                </Link>
                <Link href="/safarwise" className="block px-4 py-2 text-sm hover:bg-muted rounded-b-lg">
                  Safarwise
                </Link>
              </div>
            </div>
            <Link href="/studio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Studio
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Button size="sm" asChild className="bg-[#C0C0C0] hover:bg-[#A8A8A8] text-black">
              <a href="https://hq.safarwise.com/build-an-ai-solution" target="_blank" rel="noopener noreferrer">
                Start AI Project
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
