"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Zap, Brain, BookOpen } from "lucide-react"
import Link from "next/link"

export function Hero() {
  const scrollToNewsletter = () => {
    const element = document.getElementById("newsletter")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-zinc-900 to-black">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-silver/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-silver/5 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-silver/3 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-block">
              <span className="text-silver text-sm font-medium tracking-wider uppercase animate-glow">
                The AI Studio for Serious Companies
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-slide-up">
              Your operations don't need another software.{" "}
              <span className="text-silver animate-glow">They need a system that thinks.</span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed animate-slide-up-delayed">
              You have your tools, dashboards and CRMs — but still your team drowns in manual work. We build connected
              AI systems that automate the chaos and give your company speed, accuracy and leverage.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-delayed">
              <Button
                asChild
                size="lg"
                className="bg-silver hover:bg-silver/90 text-black font-semibold px-8 py-6 text-lg group"
              >
                <Link href="https://hq.safarwise.com/build-an-ai-solution" target="_blank">
                  Start Your AI Project
                  <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                </Link>
              </Button>

              <Button
                onClick={scrollToNewsletter}
                size="lg"
                variant="outline"
                className="border-silver/30 hover:border-silver text-silver hover:bg-silver/10 px-8 py-6 text-lg group bg-transparent"
              >
                Get Playbook
                <BookOpen className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right visual elements */}
          <div className="relative h-[500px] animate-fade-in-delayed">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated icons */}
              <div className="relative w-full h-full">
                <div className="absolute top-1/4 left-1/4 animate-float">
                  <div className="p-6 bg-silver/10 rounded-2xl backdrop-blur-sm border border-silver/20">
                    <Brain className="w-12 h-12 text-silver" />
                  </div>
                </div>

                <div className="absolute top-1/3 right-1/4 animate-float-delayed">
                  <div className="p-6 bg-silver/10 rounded-2xl backdrop-blur-sm border border-silver/20">
                    <Zap className="w-12 h-12 text-silver" />
                  </div>
                </div>

                <div className="absolute bottom-1/3 left-1/3 animate-float">
                  <div className="p-6 bg-silver/10 rounded-2xl backdrop-blur-sm border border-silver/20">
                    <Sparkles className="w-12 h-12 text-silver" />
                  </div>
                </div>

                {/* Connecting lines */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <line
                    x1="30%"
                    y1="30%"
                    x2="70%"
                    y2="40%"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    className="animate-draw-line"
                  />
                  <line
                    x1="70%"
                    y1="40%"
                    x2="40%"
                    y2="70%"
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    className="animate-draw-line-delayed"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgb(192, 192, 192)" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="rgb(192, 192, 192)" stopOpacity="0.6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
