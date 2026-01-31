"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Project timelines vary based on complexity. A typical MVP takes 8-12 weeks, while more complex SaaS applications can take 4-6 months. We provide detailed timelines during our discovery phase.",
  },
  {
    question: "What is your pricing structure?",
    answer: "We offer both fixed-price and time-and-materials pricing depending on your needs. Most projects range from $25,000 for MVPs to $150,000+ for enterprise solutions. We provide detailed estimates after understanding your requirements.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, we offer flexible support and maintenance packages. These include bug fixes, feature updates, performance monitoring, and security updates. Many clients continue working with us long after launch.",
  },
  {
    question: "What technologies do you work with?",
    answer: "We specialize in modern web technologies including React, Next.js, Node.js, Python, and various cloud platforms. We choose the best tech stack for each project based on requirements, scalability needs, and team preferences.",
  },
  {
    question: "How do you handle communication during a project?",
    answer: "We believe in transparent communication. You'll have a dedicated project manager, access to our project management tools, weekly progress updates, and direct Slack access to your team for quick questions.",
  },
  {
    question: "Can you work with our existing team?",
    answer: "Absolutely. We often collaborate with in-house teams, providing additional expertise and bandwidth. We can integrate seamlessly with your existing workflows and tools.",
  },
]

export function FAQ() {
  return (
    <section className="bg-card py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            FAQ
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Common questions about working with us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-xl border border-border/50 bg-background px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
