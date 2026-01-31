"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { motion } from "framer-motion"

export const caseStudies = [
  {
    slug: "fintech-dashboard",
    title: "FinFlow",
    category: "Fintech SaaS",
    description: "A comprehensive financial management platform that revolutionized how small businesses handle their finances. Built with real-time analytics, automated reporting, and seamless integrations.",
    challenge: "Small businesses were struggling with fragmented financial tools and manual processes that wasted hours each week.",
    solution: "We built an all-in-one platform that consolidates banking, invoicing, expense tracking, and reporting into a single intuitive dashboard.",
    metrics: [
      { label: "Revenue Increase", value: "+280%" },
      { label: "User Growth", value: "50K+" },
      { label: "Time Saved", value: "10hrs/week" },
      { label: "Customer Retention", value: "94%" },
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Plaid API"],
    image: "/images/case-study-1.jpg",
    featured: true,
  },
  {
    slug: "healthcare-platform",
    title: "MedConnect",
    category: "Healthcare",
    description: "A telemedicine platform connecting patients with healthcare providers, enabling virtual consultations and streamlining medical record management.",
    challenge: "Healthcare providers needed a secure, HIPAA-compliant platform to deliver remote care efficiently.",
    solution: "We developed a comprehensive telehealth solution with video consultations, appointment scheduling, and integrated EHR.",
    metrics: [
      { label: "Consultations", value: "100K+" },
      { label: "Provider Network", value: "500+" },
      { label: "Patient Satisfaction", value: "4.9/5" },
      { label: "Wait Time Reduced", value: "75%" },
    ],
    technologies: ["React", "Node.js", "MongoDB", "WebRTC", "AWS"],
    image: "/images/case-study-2.jpg",
    featured: true,
  },
  {
    slug: "ecommerce-solution",
    title: "ShopSync",
    category: "E-commerce",
    description: "A multi-vendor marketplace platform that processed over $10M in transactions within its first year, connecting thousands of sellers with buyers.",
    challenge: "The client needed a scalable marketplace that could handle high traffic volumes while providing excellent seller and buyer experiences.",
    solution: "We built a robust marketplace with advanced search, real-time inventory, automated payouts, and comprehensive analytics.",
    metrics: [
      { label: "GMV Year 1", value: "$10M+" },
      { label: "Active Sellers", value: "2,500+" },
      { label: "Conversion Rate", value: "+85%" },
      { label: "Page Load Time", value: "<1.5s" },
    ],
    technologies: ["Next.js", "GraphQL", "PostgreSQL", "Elasticsearch", "Stripe Connect"],
    image: "/images/case-study-3.jpg",
    featured: true,
  },
  {
    slug: "productivity-app",
    title: "TaskFlow",
    category: "Productivity SaaS",
    description: "A project management and collaboration platform designed for remote teams, featuring real-time updates and smart automation.",
    challenge: "Remote teams were struggling with disconnected tools and lack of visibility into project progress.",
    solution: "We created an intuitive workspace combining task management, team communication, and workflow automation.",
    metrics: [
      { label: "Daily Active Users", value: "25K+" },
      { label: "Tasks Completed", value: "1M+" },
      { label: "Team Productivity", value: "+40%" },
      { label: "NPS Score", value: "72" },
    ],
    technologies: ["React", "Node.js", "Redis", "Socket.io", "PostgreSQL"],
    image: "/images/case-study-1.jpg",
    featured: false,
  },
  {
    slug: "analytics-platform",
    title: "DataPulse",
    category: "Analytics",
    description: "A real-time business intelligence platform that transforms raw data into actionable insights through interactive dashboards.",
    challenge: "Businesses were drowning in data but lacked the tools to extract meaningful insights quickly.",
    solution: "We built a powerful analytics engine with drag-and-drop dashboard creation and automated reporting.",
    metrics: [
      { label: "Data Points/Day", value: "5B+" },
      { label: "Report Generation", value: "10x faster" },
      { label: "Enterprise Clients", value: "150+" },
      { label: "Uptime", value: "99.99%" },
    ],
    technologies: ["Python", "Apache Kafka", "ClickHouse", "React", "D3.js"],
    image: "/images/case-study-2.jpg",
    featured: false,
  },
  {
    slug: "education-platform",
    title: "LearnHub",
    category: "EdTech",
    description: "An online learning platform with interactive courses, live sessions, and AI-powered personalized learning paths.",
    challenge: "Traditional e-learning platforms lacked engagement and personalization, leading to high dropout rates.",
    solution: "We developed an adaptive learning system with gamification, progress tracking, and peer collaboration features.",
    metrics: [
      { label: "Active Learners", value: "100K+" },
      { label: "Course Completion", value: "+65%" },
      { label: "Courses Offered", value: "500+" },
      { label: "Average Rating", value: "4.8/5" },
    ],
    technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "Mux"],
    image: "/images/case-study-3.jpg",
    featured: false,
  },
]

export function CaseStudiesList() {
  const featuredStudies = caseStudies.filter((study) => study.featured)
  const otherStudies = caseStudies.filter((study) => !study.featured)

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Featured Case Studies */}
        <div className="space-y-8">
          {featuredStudies.map((study, index) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={`/case-studies/${study.slug}`}
                className="group grid gap-8 rounded-2xl border border-border/50 bg-card p-6 transition-all hover:border-primary/50 md:p-8 lg:grid-cols-2 lg:gap-12"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-secondary">
                  <Image
                    src={study.image || "/placeholder.svg"}
                    alt={study.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-sm font-medium text-primary">{study.category}</span>
                  <div className="mt-2 flex items-start justify-between">
                    <h2
                      className="text-2xl font-bold md:text-3xl"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {study.title}
                    </h2>
                    <ArrowUpRight className="h-6 w-6 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <p className="mt-4 text-muted-foreground">{study.description}</p>
                  <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {study.metrics.slice(0, 4).map((metric) => (
                      <div key={metric.label}>
                        <p className="text-xl font-bold text-primary" style={{ fontFamily: 'var(--font-display)' }}>
                          {metric.value}
                        </p>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Other Case Studies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h2
            className="text-2xl font-bold md:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            More Projects
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherStudies.map((study, index) => (
              <motion.div
                key={study.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/50 bg-card transition-all hover:border-primary/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                    <Image
                      src={study.image || "/placeholder.svg"}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-full bg-primary/20 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                        {study.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                        {study.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2">
                      {study.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border/50 pt-4">
                      {study.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label}>
                          <p className="font-bold text-primary">{metric.value}</p>
                          <p className="text-xs text-muted-foreground">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
