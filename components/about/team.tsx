"use client"

import { motion } from "framer-motion"
import { Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Alex Rivera",
    role: "Founder & CEO",
    bio: "Former engineering lead at Stripe. 15+ years in software development.",
    initials: "AR",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Jordan Lee",
    role: "CTO",
    bio: "Ex-Google engineer. Expert in distributed systems and cloud architecture.",
    initials: "JL",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sam Patel",
    role: "Head of Design",
    bio: "Previously at Airbnb. Passionate about creating delightful user experiences.",
    initials: "SP",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Morgan Chen",
    role: "Head of Engineering",
    bio: "10+ years building scalable SaaS products. Open source contributor.",
    initials: "MC",
    linkedin: "#",
    twitter: "#",
  },
]

export function Team() {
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
            Our Team
          </span>
          <h2
            className="mt-4 text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Meet the Leadership
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Industry veterans with a passion for building exceptional products.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-border/50 bg-card p-6 text-center transition-all hover:border-primary/50"
            >
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/20 text-2xl font-bold text-primary">
                {member.initials}
              </div>
              <h3 className="mt-6 text-lg font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                {member.name}
              </h3>
              <p className="text-sm text-primary">{member.role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
              <div className="mt-4 flex justify-center gap-3">
                <a
                  href={member.linkedin}
                  className="text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`${member.name}'s LinkedIn`}
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={member.twitter}
                  className="text-muted-foreground transition-colors hover:text-primary"
                  aria-label={`${member.name}'s Twitter`}
                >
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
