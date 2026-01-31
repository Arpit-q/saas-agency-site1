"use client"

import { motion } from "framer-motion"

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We dive deep into your business goals, target audience, and technical requirements to create a comprehensive project roadmap.",
  },
  {
    number: "02",
    title: "Strategy & Design",
    description: "Our team crafts the perfect solution architecture and user experience design that aligns with your vision and objectives.",
  },
  {
    number: "03",
    title: "Development",
    description: "Using agile methodologies, we build your product iteratively with regular check-ins and transparent progress updates.",
  },
  {
    number: "04",
    title: "Testing & QA",
    description: "Rigorous testing ensures your product is bug-free, performant, and ready for real-world use before launch.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description: "We handle deployment, monitoring, and provide ongoing support to ensure your product&apos;s continued success.",
  },
]

export function Process() {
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
            Our Process
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            How We Work
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A proven methodology that ensures project success and client satisfaction.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-5">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-primary/10 md:block" />
              )}
              
              <div className="relative flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background">
                  <span className="text-lg font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
