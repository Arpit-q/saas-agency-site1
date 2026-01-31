"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Nexus transformed our vision into a product that exceeded all expectations. Their technical expertise and commitment to quality is unmatched.",
    author: "Sarah Chen",
    title: "CEO, FinFlow",
    image: "/images/testimonial-1.jpg",
  },
  {
    quote: "Working with Nexus was the best decision we made for our startup. They delivered a scalable MVP in record time, helping us secure our Series A.",
    author: "Marcus Rodriguez",
    title: "Founder, MedConnect",
    image: "/images/testimonial-2.jpg",
  },
  {
    quote: "The team at Nexus doesn't just build software - they become true partners in your success. Their strategic insights were invaluable.",
    author: "Emily Thompson",
    title: "CTO, ShopSync",
    image: "/images/testimonial-3.jpg",
  },
]

export function Testimonials() {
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
            Testimonials
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-2xl border border-border/50 bg-card p-8"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <blockquote className="mt-4 text-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary font-semibold">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
