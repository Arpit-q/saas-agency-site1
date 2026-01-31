import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/hero"
import { ServicesList } from "@/components/services/services-list"
import { Process } from "@/components/services/process"
import { Technologies } from "@/components/services/technologies"
import { ServicesCTA } from "@/components/services/cta"

export const metadata: Metadata = {
  title: "Services | Nexus Digital",
  description: "End-to-end SaaS development services including MVP development, enterprise solutions, and technical consulting.",
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ServicesHero />
      <ServicesList />
      <Process />
      <Technologies />
      <ServicesCTA />
      <Footer />
    </main>
  )
}
