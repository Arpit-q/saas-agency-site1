"use client"

import { motion } from "framer-motion"

const technologies = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "Svelte"],
  backend: ["Node.js", "Python", "Go", "PostgreSQL", "MongoDB", "Redis"],
  cloud: ["AWS", "Vercel", "Google Cloud", "Docker", "Kubernetes", "Terraform"],
  tools: ["GitHub", "Figma", "Linear", "Stripe", "Auth0", "Supabase"],
}

export function Technologies() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Tech Stack
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Technologies We Use
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We leverage modern, battle-tested technologies to build robust and scalable solutions.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(technologies).map(([category, techs], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="rounded-xl border border-border/50 bg-card p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
                {category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {techs.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
