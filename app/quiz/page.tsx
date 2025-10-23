'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type QuizOption = {
  label: string
  score: number
  helper?: string
}

type QuizQuestion = {
  id: string
  prompt: string
  options: QuizOption[]
}

type QuizSection = {
  title: string
  description: string
  questions: QuizQuestion[]
}

type FlatQuizQuestion = QuizQuestion & {
  sectionTitle: string
  sectionDescription: string
  sectionIndex: number
  questionIndex: number
}

const quizSections: QuizSection[] = [
  {
    title: 'Identity',
    description: 'Tell us about your organisation so we can tailor your AI playbook.',
    questions: [
      {
        id: 'identity-sector',
        prompt: 'Which sector do you primarily work in?',
        options: [
          { label: 'Travel agency', score: 2 },
          { label: 'Airline', score: 4 },
          { label: 'Hotel / Hospitality', score: 3 },
          { label: 'Tour operator', score: 2 },
          { label: 'Other', score: 1 },
        ],
      },
      {
        id: 'identity-size',
        prompt: 'How large is your organisation?',
        options: [
          { label: '1–10 employees', score: 1 },
          { label: '11–50 employees', score: 2 },
          { label: '51–200 employees', score: 3 },
          { label: '200+ employees', score: 4 },
        ],
      },
      {
        id: 'identity-role',
        prompt: 'What is your role?',
        options: [
          { label: 'Operations', score: 1 },
          { label: 'Marketing', score: 2 },
          { label: 'Sales', score: 2 },
          { label: 'IT / Digital', score: 4 },
          { label: 'Management', score: 3 },
        ],
      },
      {
        id: 'identity-manual-processes',
        prompt: 'How many processes in your work are fully manual today?',
        options: [
          { label: 'Almost everything', score: 1 },
          { label: 'Around half of them', score: 2 },
          { label: 'Less than 25%', score: 3 },
          { label: 'Almost none', score: 4 },
        ],
      },
      {
        id: 'identity-data-usage',
        prompt: 'How often do you use data (dashboards, reports, systems) to make decisions?',
        options: [
          { label: 'Rarely', score: 1 },
          { label: 'Occasionally', score: 2 },
          { label: 'Often', score: 3 },
          { label: 'Always', score: 4 },
        ],
      },
    ],
  },
  {
    title: 'Pain points & opportunities',
    description: 'Identify the bottlenecks and automation opportunities inside your operation.',
    questions: [
      {
        id: 'pain-repetitive-time',
        prompt: 'How much time is lost daily on repetitive tasks (emails, data entry, price updates)?',
        options: [
          { label: '0–1 hour', score: 4 },
          { label: '1–3 hours', score: 3 },
          { label: '3–5 hours', score: 2 },
          { label: 'More than 5 hours', score: 1 },
        ],
      },
      {
        id: 'pain-integration',
        prompt: 'How well are your systems integrated (CRM, bookings, finance, WhatsApp, etc.)?',
        options: [
          { label: 'Not integrated at all', score: 1 },
          { label: 'Limited integration', score: 2 },
          { label: 'Fairly well integrated', score: 3 },
          { label: 'Fully integrated', score: 4 },
        ],
      },
      {
        id: 'pain-profit-visibility',
        prompt: 'How much visibility do you have into profit per customer or booking?',
        options: [
          { label: 'None', score: 1 },
          { label: 'Basic', score: 2 },
          { label: 'Good', score: 3 },
          { label: 'Real-time', score: 4 },
        ],
      },
      {
        id: 'pain-missed-revenue',
        prompt: 'How often do you miss revenue because of slow follow-ups or poor communication?',
        options: [
          { label: 'Rarely', score: 4 },
          { label: 'Sometimes', score: 3 },
          { label: 'Often', score: 2 },
          { label: 'Very often', score: 1 },
        ],
      },
      {
        id: 'pain-reporting-time',
        prompt: 'How long does it take to produce management reports?',
        options: [
          { label: 'Minutes', score: 4 },
          { label: 'Hours', score: 3 },
          { label: 'Days', score: 2 },
          { label: "I don't produce them", score: 1 },
        ],
      },
      {
        id: 'pain-internal-comms',
        prompt: 'How efficient is internal communication between teams (sales ↔ operations ↔ finance)?',
        options: [
          { label: 'Chaotic', score: 1 },
          { label: 'Needs improvement', score: 2 },
          { label: 'Decent', score: 3 },
          { label: 'Highly streamlined', score: 4 },
        ],
      },
      {
        id: 'pain-ai-tools',
        prompt: 'How many AI tools are currently active in your workflow?',
        options: [
          { label: 'None', score: 1 },
          { label: '1–2 experiments', score: 2 },
          { label: 'A few tools (ChatGPT, Notion AI, etc.)', score: 3 },
          { label: 'Fully integrated AI processes', score: 4 },
        ],
      },
      {
        id: 'pain-response-speed',
        prompt: 'How quickly does your organisation respond to customer requests or changes?',
        options: [
          { label: 'Hours or days', score: 1 },
          { label: 'Within a few hours', score: 2 },
          { label: 'Almost instantly', score: 3 },
          { label: 'Fully automated', score: 4 },
        ],
      },
      {
        id: 'pain-biggest-frustration',
        prompt: 'Where is your biggest frustration right now?',
        options: [
          { label: 'Manual administration', score: 1 },
          { label: 'Lack of visibility', score: 2 },
          { label: 'Low margin or inefficiency', score: 3 },
          { label: 'Slow decision-making', score: 4 },
        ],
      },
      {
        id: 'pain-biggest-opportunity',
        prompt: 'What is the biggest opportunity you see with AI inside your organisation?',
        options: [
          { label: 'Work faster', score: 1 },
          { label: 'Deliver a better customer experience', score: 2 },
          { label: 'Increase margin', score: 3 },
          { label: 'Unlock new business models', score: 4 },
        ],
      },
    ],
  },
  {
    title: 'Readiness & maturity',
    description: 'Assess the appetite, resources, and commitment to scaling AI.',
    questions: [
      {
        id: 'readiness-tested',
        prompt: 'Has your team ever tested an AI project or automation?',
        options: [
          { label: 'No, never', score: 1 },
          { label: 'Yes, a small experiment', score: 2 },
          { label: 'Yes, an active project', score: 3 },
          { label: 'Yes, fully integrated', score: 4 },
        ],
      },
      {
        id: 'readiness-vision',
        prompt: 'How clear is your AI vision or roadmap?',
        options: [
          { label: 'No idea', score: 1 },
          { label: 'A few loose ideas', score: 2 },
          { label: 'Working plan in development', score: 3 },
          { label: 'Strategic roadmap', score: 4 },
        ],
      },
      {
        id: 'readiness-support',
        prompt: 'How much internal support is there for change or innovation?',
        options: [
          { label: 'No one talks about it', score: 1 },
          { label: 'A few champions', score: 2 },
          { label: 'Most people are open', score: 3 },
          { label: 'Full executive support', score: 4 },
        ],
      },
      {
        id: 'readiness-budget',
        prompt: 'How much budget is allocated for innovation/AI in 2025?',
        options: [
          { label: 'None', score: 1 },
          { label: 'Small pilot budget', score: 2 },
          { label: 'Allocated amount', score: 3 },
          { label: 'Recurring budget', score: 4 },
        ],
      },
      {
        id: 'readiness-timeline',
        prompt: 'How quickly do you want to see results from an AI implementation?',
        options: [
          { label: 'Within 12 months', score: 1 },
          { label: 'Within 6 months', score: 2 },
          { label: 'Within 3 months', score: 3 },
          { label: 'As fast as possible', score: 4 },
        ],
      },
    ],
  },
]

const quizQuestions: FlatQuizQuestion[] = quizSections.flatMap((section, sectionIndex) =>
  section.questions.map((question, questionIndex) => ({
    ...question,
    sectionTitle: section.title,
    sectionDescription: section.description,
    sectionIndex,
    questionIndex,
  })),
)

const totalQuestions = quizQuestions.length
const maxScore = totalQuestions * 4

type Answer = {
  score: number
  label: string
}

type ResultTier = {
  label: string
  min: number
  max: number
  description: string
  playbook: string
  ctaLabel: string
  ctaHelper: string
  ctaHref: string
}

const resultTiers: ResultTier[] = [
  {
    label: 'Explorer',
    min: 0,
    max: 35,
    description:
      'You are at the early stages of AI adoption with many manual processes and limited visibility. Focus on foundational automation wins.',
    playbook: 'AI Fundamentals for Travel Ops',
    ctaLabel: 'Get your fundamentals playbook',
    ctaHelper: 'Receive your baseline AI Playbook and uncover 3 quick wins.',
    ctaHref: 'https://cal.com/aminkhelil/engycs-discovery?playbook=explorer',
  },
  {
    label: 'Optimizer',
    min: 36,
    max: 60,
    description:
      'You have pockets of automation and experiments running. The next step is to connect systems, scale what works, and prove ROI.',
    playbook: 'Operational AI Blueprint',
    ctaLabel: 'Unlock your operational blueprint',
    ctaHelper: 'Download your personalised AI Playbook with 5 optimisation moves.',
    ctaHref: 'https://cal.com/aminkhelil/engycs-discovery?playbook=optimizer',
  },
  {
    label: 'Innovator',
    min: 61,
    max: 80,
    description:
      'You are operating with mature systems and active AI initiatives. Double down on orchestration, governance, and new revenue plays.',
    playbook: 'AI Scaling Framework for Travel Leaders',
    ctaLabel: 'Plan a free AI audit call',
    ctaHelper: 'Schedule a roadmap acceleration session with our AI team.',
    ctaHref: 'https://cal.com/aminkhelil/engycs-discovery?playbook=innovator',
  },
]

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<(Answer | null)[]>(
    () => Array(totalQuestions).fill(null) as (Answer | null)[],
  )
  const [isComplete, setIsComplete] = useState(false)

  const answeredCount = useMemo(() => answers.filter(Boolean).length, [answers])
  const progressPercentage = isComplete
    ? 100
    : Math.min(100, Math.round((answeredCount / totalQuestions) * 100))

  const currentQuestion = !isComplete ? quizQuestions[currentStep] : null
  const selectedAnswer = !isComplete ? answers[currentStep] : null

  const totalScore = useMemo(
    () =>
      answers.reduce((total, answer) => {
        if (!answer) return total
        return total + answer.score
      }, 0),
    [answers],
  )

  const resultTier = useMemo(() => {
    return (
      resultTiers.find((tier) => totalScore >= tier.min && totalScore <= tier.max) ?? resultTiers[0]
    )
  }, [totalScore])

  const answerSummaries = useMemo(() => {
    let pointer = 0
    return quizSections.map((section) => {
      const entries = section.questions.map((question) => {
        const answer = answers[pointer]
        pointer += 1
        return {
          question: question.prompt,
          answer: answer?.label ?? 'Not answered',
        }
      })
      return {
        title: section.title,
        description: section.description,
        entries,
      }
    })
  }, [answers])

  const handleOptionSelect = (option: QuizOption) => {
    if (!currentQuestion) return

    setAnswers((prev) => {
      const nextAnswers = [...prev]
      nextAnswers[currentStep] = { label: option.label, score: option.score }
      return nextAnswers
    })
  }

  const handleNext = () => {
    if (isComplete) return
    if (!selectedAnswer) return

    const isLastQuestion = currentStep === totalQuestions - 1
    if (isLastQuestion) {
      setIsComplete(true)
      return
    }

    setCurrentStep((step) => Math.min(step + 1, totalQuestions - 1))
  }

  const handlePrevious = () => {
    if (isComplete) {
      setIsComplete(false)
      setCurrentStep(totalQuestions - 1)
      return
    }

    setCurrentStep((step) => Math.max(step - 1, 0))
  }

  const handleRestart = () => {
    setAnswers(Array(totalQuestions).fill(null) as (Answer | null)[])
    setCurrentStep(0)
    setIsComplete(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-24">
        <section className="relative border-b border-border/60 bg-[radial-gradient(circle_at_top,_rgba(192,192,192,0.12),_transparent_60%)]">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl space-y-6 py-24 text-center lg:py-32">
              <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/70 px-4 py-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-[#C0C0C0]" />
                Interactive AI Readiness Quiz
              </span>
              <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
                Discover your travel AI maturity in minutes
              </h1>
              <p className="text-pretty text-lg text-muted-foreground md:text-xl">
                Answer 20 quick questions to benchmark your operations, score your automation readiness, and unlock a personalised playbook.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>
                    {isComplete
                      ? 'Quiz complete'
                      : `Question ${currentStep + 1} of ${totalQuestions}`}
                  </span>
                  <span>{progressPercentage}% done</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-[#C0C0C0] transition-all"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-border/60 bg-card/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur">
                {!isComplete && currentQuestion ? (
                  <div className="space-y-8">
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        Section {currentQuestion.sectionIndex + 1} — {currentQuestion.sectionTitle}
                      </p>
                      <h2 className="text-2xl font-semibold text-balance md:text-3xl">
                        {currentQuestion.prompt}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {currentQuestion.sectionDescription}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {currentQuestion.options.map((option) => {
                        const isSelected = selectedAnswer?.label === option.label
                        return (
                          <button
                            key={option.label}
                            onClick={() => handleOptionSelect(option)}
                            className={cn(
                              'w-full rounded-2xl border border-border/60 bg-background/60 p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C0C0C0] focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                              'hover:border-[#C0C0C0]/80 hover:bg-background/90 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)]',
                              isSelected &&
                                'border-[#C0C0C0] bg-[#C0C0C0]/10 shadow-[0_25px_55px_rgba(0,0,0,0.4)]',
                            )}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <span className="text-base font-medium leading-tight md:text-lg">{option.label}</span>
                              {isSelected && <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-[#C0C0C0]" />}
                            </div>
                            {option.helper ? (
                              <p className="mt-2 text-sm text-muted-foreground">{option.helper}</p>
                            ) : null}
                          </button>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                      <Button
                        variant="ghost"
                        className="gap-2 text-muted-foreground hover:text-foreground"
                        onClick={handlePrevious}
                        disabled={currentStep === 0}
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Previous
                      </Button>
                      <Button
                        className="gap-2 bg-[#C0C0C0] text-black hover:bg-[#a8a8a8]"
                        onClick={handleNext}
                        disabled={!selectedAnswer}
                      >
                        {currentStep === totalQuestions - 1 ? 'Show my results' : 'Next'}
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="space-y-3 text-center">
                      <span className="inline-flex items-center justify-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                        Results
                      </span>
                      <h2 className="text-balance text-3xl font-semibold md:text-4xl">
                        You are an {resultTier.label}
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        Score {totalScore} / {maxScore} · {resultTier.playbook}
                      </p>
                    </div>

                    <div className="space-y-4 rounded-2xl border border-border/60 bg-background/70 p-6">
                      <p className="text-base text-muted-foreground">{resultTier.description}</p>
                      <div className="space-y-3 rounded-xl bg-[#C0C0C0]/10 p-4 text-left text-sm text-muted-foreground">
                        <p className="font-medium text-foreground">Next best step</p>
                        <p>{resultTier.ctaHelper}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <Button asChild className="gap-2 bg-[#C0C0C0] text-black hover:bg-[#a8a8a8]">
                        <Link href={resultTier.ctaHref} target="_blank" rel="noreferrer">
                          {resultTier.ctaLabel}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" className="gap-2" onClick={handleRestart}>
                        <RefreshCw className="h-4 w-4" />
                        Retake the quiz
                      </Button>
                      <Button variant="ghost" className="gap-2" onClick={handlePrevious}>
                        <ArrowLeft className="h-4 w-4" />
                        Review last question
                      </Button>
                    </div>

                    <div className="space-y-6">
                      {answerSummaries.map((section) => (
                        <div key={section.title} className="space-y-3 rounded-2xl border border-border/40 bg-background/60 p-5">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                              {section.title}
                            </p>
                            <p className="text-sm text-muted-foreground">{section.description}</p>
                          </div>
                          <div className="space-y-3">
                            {section.entries.map((entry) => (
                              <div
                                key={`${section.title}-${entry.question}`}
                                className="rounded-xl border border-border/30 bg-background/70 p-4 text-sm"
                              >
                                <p className="font-medium text-foreground">{entry.question}</p>
                                <p className="text-muted-foreground">{entry.answer}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
