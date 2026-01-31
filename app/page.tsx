import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/home/hero"
import { ServicesPreview } from "@/components/home/services-preview"
import { CaseStudiesPreview } from "@/components/home/case-studies-preview"
import { Testimonials } from "@/components/home/testimonials"
import { CTA } from "@/components/home/cta"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <ServicesPreview />
      <CaseStudiesPreview />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
