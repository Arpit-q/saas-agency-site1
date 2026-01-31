"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

const caseStudies = [
  {
    slug: "fintech-dashboard",
    title: "FinFlow",
    category: "Fintech SaaS",
    description: "A comprehensive financial management platform that helped increase user retention by 45%.",
    metrics: [
      { label: "Revenue Increase", value: "+280%" },
      { label: "User Growth", value: "50K+" },
    ],
    image: "/images/case-study-1.jpg",
  },
  {
    slug: "healthcare-platform",
    title: "MedConnect",
    category: "Healthcare",
    description: "Telemedicine platform connecting patients with healthcare providers, serving 100K+ consultations.",
    metrics: [
      { label: "Consultations", value: "100K+" },
      { label: "Time Saved", value: "60%" },
    ],
    image: "/images/case-study-2.jpg",
  },
  {
    slug: "ecommerce-solution",
    title: "ShopSync",
    category: "E-commerce",
    description: "Multi-vendor marketplace that processed $10M+ in transactions within the first year.",
    metrics: [
      { label: "GMV", value: "$10M+" },
      { label: "Conversion Rate", value: "+85%" },
    ],
    image: "/images/case-study-3.jpg",
  },
]

export function CaseStudiesPreview() {
  return (
    <section className="relative bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Work
            </span>
            <h2
              className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Case Studies
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Real results from real partnerships. See how we&apos;ve helped businesses 
              transform their digital presence.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center text-sm font-medium text-primary hover:underline"
          >
            View all case studies
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/case-studies/${study.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-background transition-all hover:border-primary/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                      {study.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                      {study.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {study.description}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border/50 pt-6">
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-2xl font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                          {metric.value}
                        </p>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
