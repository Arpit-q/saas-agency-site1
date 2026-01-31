"use client"

import { motion } from "framer-motion"
import { Mail, MapPin, Clock, MessageSquare } from "lucide-react"

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us an email anytime",
    value: "hello@nexusdigital.com",
    href: "mailto:hello@nexusdigital.com",
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Our headquarters",
    value: "San Francisco, CA",
    href: "#",
  },
  {
    icon: Clock,
    title: "Response Time",
    description: "Average response time",
    value: "Within 24 hours",
    href: null,
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    description: "Chat with our team",
    value: "Available 9am-6pm PST",
    href: "#",
  },
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-8"
    >
      <div>
        <h2
          className="text-2xl font-bold"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Get in Touch
        </h2>
        <p className="mt-2 text-muted-foreground">
          Have a question or want to discuss your project? We&apos;re here to help.
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((detail) => (
          <div
            key={detail.title}
            className="flex items-start gap-4 rounded-xl border border-border/50 bg-card p-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <detail.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold">{detail.title}</h3>
              <p className="text-sm text-muted-foreground">{detail.description}</p>
              {detail.href ? (
                <a
                  href={detail.href}
                  className="mt-1 text-sm font-medium text-primary hover:underline"
                >
                  {detail.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-medium text-primary">{detail.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border/50 bg-card p-6">
        <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          What Happens Next?
        </h3>
        <ol className="mt-4 space-y-4">
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              1
            </span>
            <div>
              <p className="font-medium">We review your request</p>
              <p className="text-sm text-muted-foreground">
                Our team reviews your project details within 24 hours.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              2
            </span>
            <div>
              <p className="font-medium">Discovery call</p>
              <p className="text-sm text-muted-foreground">
                We schedule a call to discuss your needs in detail.
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              3
            </span>
            <div>
              <p className="font-medium">Proposal & kickoff</p>
              <p className="text-sm text-muted-foreground">
                Receive a detailed proposal and start your project.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </motion.div>
  )
}
