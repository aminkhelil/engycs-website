export const metadata = {
  title: "AI Solutions for Travel & Hospitality Operations | Engycs",
  description:
    "Enterprise AI solutions for travel operations, airline teams, and hospitality. Automate workflows, connect systems, and transform your operations with intelligent AI agents.",
  keywords: [
    "AI solutions for travel & hospitality",
    "ai in travel operations",
    "AI for Airline operations teams",
    "travel automation solutions",
    "hospitality AI systems",
    "enterprise travel AI",
  ],
  openGraph: {
    title: "AI Solutions for Travel & Hospitality Operations | Engycs",
    description: "Enterprise AI solutions that automate travel operations and connect your existing systems.",
    url: "https://engycs.com/solutions",
    type: "website",
  },
  alternates: {
    canonical: "https://engycs.com/solutions",
  },
}

import SolutionsClient from "./SolutionsClient"

export default function SolutionsPage() {
  return <SolutionsClient />
}
