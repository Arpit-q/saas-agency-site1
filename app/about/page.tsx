import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/hero"
import { Mission } from "@/components/about/mission"
import { Team } from "@/components/about/team"
import { Values } from "@/components/about/values"
import { AboutCTA } from "@/components/about/cta"

export const metadata: Metadata = {
  title: "About Us | Nexus Digital",
  description: "Meet the team behind Nexus Digital. We're a passionate group of engineers, designers, and strategists building exceptional digital products.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <Mission />
      <Team />
      <Values />
      <AboutCTA />
      <Footer />
    </main>
  )
}
