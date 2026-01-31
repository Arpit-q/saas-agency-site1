"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export function CTA() {
  return (
    <section className="relative py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2
            className="text-3xl font-bold tracking-tight md:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Ready to Build Something{" "}
            <span className="text-primary">Exceptional</span>?
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Let&apos;s discuss your project and explore how we can help you achieve 
            your business goals with a custom digital solution.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="group">
              <Link href="/contact">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/case-studies">
                See Our Work
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Free consultation for qualified projects. No commitment required.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
