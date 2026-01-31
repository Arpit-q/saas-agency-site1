import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CaseStudiesHero } from "@/components/case-studies/hero"
import { CaseStudiesList } from "@/components/case-studies/list"
import { CaseStudiesCTA } from "@/components/case-studies/cta"

export const metadata: Metadata = {
  title: "Case Studies | Nexus Digital",
  description: "Explore our portfolio of successful SaaS products and digital solutions we've built for clients worldwide.",
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <CaseStudiesHero />
      <CaseStudiesList />
      <CaseStudiesCTA />
      <Footer />
    </main>
  )
}
