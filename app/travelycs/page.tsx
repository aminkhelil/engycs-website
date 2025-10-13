import { TravelycsClientPage } from "@/components/travelycs/client-page"

export const metadata = {
  title: "Travelycs - AI for Travel Companies and Operators | Engycs",
  description:
    "The complete travel operations system for travel companies and operators. Manage bookings, customers, payments, and suppliers in one intelligent dashboard. AI-powered travel management.",
  keywords: [
    "AI for Travel companies and Operators",
    "travel operations system",
    "travel agency software",
    "booking management system",
    "travel CRM",
    "AI travel management",
  ],
  openGraph: {
    title: "Travelycs - AI for Travel Companies and Operators",
    description: "Complete travel operations system with AI-powered automation for travel companies.",
    url: "https://engycs.com/travelycs",
    type: "website",
  },
  alternates: {
    canonical: "https://engycs.com/travelycs",
  },
}

export default function TravelycsPage() {
  return <TravelycsClientPage />
}
