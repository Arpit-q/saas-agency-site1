"use client"

import { motion } from "framer-motion"
import { Code2, Rocket, LineChart, Lightbulb, Database, Shield, Zap, Users } from "lucide-react"

const services = [
  {
    id: "saas",
    icon: Code2,
    title: "SaaS Development",
    description: "Build scalable, secure, and feature-rich SaaS applications that users love.",
    features: [
      "Multi-tenant architecture design",
      "Subscription & billing integration",
      "User authentication & authorization",
      "Real-time features & notifications",
      "Analytics & reporting dashboards",
      "API development & documentation",
    ],
  },
  {
    id: "mvp",
    icon: Rocket,
    title: "MVP Development",
    description: "Validate your ideas quickly with a minimum viable product built for speed and learning.",
    features: [
      "Rapid prototyping & iteration",
      "Core feature prioritization",
      "User feedback integration",
      "Scalable foundation for growth",
      "Launch support & deployment",
      "Post-launch analytics setup",
    ],
  },
  {
    id: "enterprise",
    icon: LineChart,
    title: "Enterprise Solutions",
    description: "Custom enterprise software that streamlines operations and drives efficiency at scale.",
    features: [
      "Legacy system modernization",
      "Custom workflow automation",
      "Enterprise integrations",
      "High-availability architecture",
      "Compliance & security audits",
      "Dedicated support & maintenance",
    ],
  },
  {
    id: "consulting",
    icon: Lightbulb,
    title: "Technical Consulting",
    description: "Strategic guidance to help you make the right technology decisions.",
    features: [
      "Technology stack assessment",
      "Architecture review & design",
      "Code quality audits",
      "Performance optimization",
      "Team augmentation strategy",
      "Digital transformation roadmap",
    ],
  },
]

const additionalServices = [
  {
    icon: Database,
    title: "Database Design",
    description: "Optimized database architecture for performance and scalability.",
  },
  {
    icon: Shield,
    title: "Security Audits",
    description: "Comprehensive security assessments and vulnerability testing.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Speed up your applications with targeted optimizations.",
  },
  {
    icon: Users,
    title: "Team Augmentation",
    description: "Skilled developers to extend your existing team capacity.",
  },
]

export function ServicesList() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Main Services */}
        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="scroll-mt-32 rounded-2xl border border-border/50 bg-card p-8 md:p-12"
            >
              <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
                <div className="lg:w-1/2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <h2
                    className="mt-6 text-2xl font-bold md:text-3xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg text-muted-foreground">
                    {service.description}
                  </p>
                </div>
                <div className="lg:w-1/2">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    What&apos;s Included
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/20">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-24"
        >
          <h2
            className="text-center text-2xl font-bold md:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Additional Services
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl border border-border/50 bg-card/50 p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
