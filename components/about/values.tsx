"use client"

import { motion } from "framer-motion"
import { Target, Heart, Zap, Users } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We hold ourselves to the highest standards. Every line of code, every design decision, every interaction reflects our commitment to quality.",
  },
  {
    icon: Heart,
    title: "Partnership",
    description: "We don't just build software; we build relationships. Your success is our success, and we're invested in your long-term growth.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "We stay at the forefront of technology, continuously learning and adapting to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Transparency",
    description: "Clear communication, honest timelines, and no surprises. We believe trust is built through transparency.",
  },
]

export function Values() {
  return (
    <section className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Values
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            What We Stand For
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            These core values guide every decision we make and every project we deliver.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-xl border border-border/50 bg-background p-6"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <value.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
