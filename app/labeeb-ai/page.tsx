import LabeebAIClient from "./client"

export const metadata = {
  title: "Labeeb AI - Hotel Operations & AI for Travel Agencies | Engycs",
  description:
    "24/7 AI assistant for hotel operations and travel agencies. Automate guest requests, bookings, and customer service with conversational AI trained on your data.",
  keywords: [
    "Hotel operations",
    "AI for travel agencies",
    "hotel AI assistant",
    "travel agency automation",
    "AI concierge",
    "hotel guest services AI",
  ],
  openGraph: {
    title: "Labeeb AI - Hotel Operations & AI for Travel Agencies",
    description: "24/7 AI assistant that handles guest requests, bookings, and customer service automatically.",
    url: "https://engycs.com/labeeb-ai",
    type: "website",
  },
  alternates: {
    canonical: "https://engycs.com/labeeb-ai",
  },
}

export default function LabeebAIPage() {
  return <LabeebAIClient />
}
