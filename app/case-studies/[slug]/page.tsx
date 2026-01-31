import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { caseStudies } from "@/components/case-studies/list"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)
  
  if (!study) {
    return {
      title: "Case Study Not Found | Nexus Digital",
    }
  }

  return {
    title: `${study.title} Case Study | Nexus Digital`,
    description: study.description,
  }
}

export async function generateStaticParams() {
  if (!Array.isArray(caseStudies)) {
    console.error("caseStudies is not an array:", caseStudies)
    return []
  }

  return caseStudies.map((study) => ({
    slug: study.slug,
  }))
}


export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = caseStudies.find((s) => s.slug === slug)

  if (!study) {
    notFound()
  }

  const currentIndex = caseStudies.findIndex((s) => s.slug === slug)
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length]
  const prevStudy = caseStudies[(currentIndex - 1 + caseStudies.length) % caseStudies.length]

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <Link
            href="/case-studies"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Case Studies
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-medium text-primary">{study.category}</span>
              <h1
                className="mt-2 text-4xl font-bold tracking-tight md:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {study.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {study.description}
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-2xl font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                      {metric.value}
                    </p>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-2xl bg-secondary">
              <Image
                src={study.image || "/placeholder.svg"}
                alt={study.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  The Challenge
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {study.challenge}
                </p>
              </div>

              <div>
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Our Solution
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {study.solution}
                </p>
              </div>

              <div className="rounded-2xl border border-border/50 bg-card p-8">
                <h2
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Results
                </h2>
                <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p className="text-3xl font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                        {metric.value}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-xl border border-border/50 bg-card p-6">
                <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                  Technologies Used
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border/50 bg-card p-6">
                <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                  Want Similar Results?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Let&apos;s discuss how we can help you achieve your business goals.
                </p>
                <Button asChild className="mt-4 w-full">
                  <Link href="/contact">
                    Start a Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-border/50 bg-card py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <Link
              href={`/case-studies/${prevStudy.slug}`}
              className="group flex items-center gap-4 text-left"
            >
              <ArrowLeft className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-sm text-muted-foreground">Previous</p>
                <p className="font-semibold">{prevStudy.title}</p>
              </div>
            </Link>
            <Link
              href={`/case-studies/${nextStudy.slug}`}
              className="group flex items-center gap-4 text-right"
            >
              <div>
                <p className="text-sm text-muted-foreground">Next</p>
                <p className="font-semibold">{nextStudy.title}</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
