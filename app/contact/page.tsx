import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactHero } from "@/components/contact/hero"
import { ContactForm } from "@/components/contact/form"
import { ContactInfo } from "@/components/contact/info"
import { FAQ } from "@/components/contact/faq"

export const metadata: Metadata = {
  title: "Contact Us | Nexus Digital",
  description: "Get in touch with our team to discuss your project. We offer free consultations for qualified projects.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ContactHero />
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
      <FAQ />
      <Footer />
    </main>
  )
}
