"use client"

import Link from "next/link"
import { ArrowRight, Code2, Rocket, LineChart, Lightbulb } from "lucide-react"
import { motion } from "framer-motion"

const services = [
  {
    icon: Code2,
    title: "SaaS Development",
    description: "Full-stack development of scalable SaaS applications with modern architecture and best practices.",
    href: "/services#saas",
  },
  {
    icon: Rocket,
    title: "MVP Development",
    description: "Rapid prototyping and MVP development to validate your ideas and get to market faster.",
    href: "/services#mvp",
  },
  {
    icon: LineChart,
    title: "Enterprise Solutions",
    description: "Custom enterprise software that streamlines operations and drives efficiency at scale.",
    href: "/services#enterprise",
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    description: "Strategic guidance on technology decisions, architecture, and scaling your digital products.",
    href: "/services#consulting",
  },
]

export function ServicesPreview() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            What We Do
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Services Built for Growth
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We offer end-to-end digital product development services designed to help 
            ambitious businesses scale.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/50 hover:bg-card/80"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-muted-foreground">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center text-sm font-medium text-primary hover:underline"
          >
            View all services
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
