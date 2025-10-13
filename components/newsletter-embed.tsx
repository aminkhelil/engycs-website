"use client"

import { useEffect } from "react"

export function NewsletterEmbed() {
  useEffect(() => {
    // Load Beehiiv embed script
    const script = document.createElement("script")
    script.src = "https://subscribe-forms.beehiiv.com/embed.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  return (
    <section id="newsletter" className="py-16 bg-gradient-to-b from-black to-zinc-900">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Get the <span className="text-silver">AI Playbook</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              Join industry leaders receiving insights on AI automation for travel & hospitality operations.
            </p>
          </div>

          <div className="flex justify-center">
            <iframe
              src="https://subscribe-forms.beehiiv.com/149ac7d1-bd5f-4e9d-929d-93ef4f2d238d"
              className="beehiiv-embed"
              data-test-id="beehiiv-embed"
              frameBorder="0"
              scrolling="no"
              style={{
                width: "893px",
                height: "339px",
                margin: 0,
                borderRadius: "0px",
                backgroundColor: "transparent",
                maxWidth: "100%",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
