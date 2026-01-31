"use client"

import { motion } from "framer-motion"

export function Mission() {
  return (
    <section className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Mission
            </span>
            <h2
              className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Empowering Businesses Through Technology
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe that exceptional software can transform businesses and create 
              lasting impact. Our mission is to partner with visionary founders and 
              help them bring their ideas to life through thoughtful design and 
              robust engineering.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Every project we take on is treated as our own. We don&apos;t just build 
              software; we become invested partners in your success, committed to 
              delivering results that exceed expectations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Story
            </span>
            <h2
              className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              From Startup to Scale
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Founded in 2018 by a team of engineers from leading tech companies, 
              Nexus Digital started with a simple goal: make world-class software 
              development accessible to ambitious startups.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Today, we&apos;ve grown into a team of 50+ talented individuals serving 
              clients across 12 countries. Our portfolio includes fintech platforms, 
              healthcare solutions, e-commerce systems, and enterprise applications 
              that collectively serve millions of users.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
