"use client"

import { motion } from "framer-motion"

export function CaseStudiesHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-1/4 top-0 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Work
          </span>
          <h1
            className="mt-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Case Studies
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
            Real results from real partnerships. Explore how we&apos;ve helped businesses 
            transform their digital presence and achieve measurable growth.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
