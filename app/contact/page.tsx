import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { ContactHero } from '@/components/contact/contact-hero'
import { ContactForm } from '@/components/contact/contact-form'
import { ContactInfo } from '@/components/contact/contact-info'
import { MapSection } from '@/components/contact/map-section'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with OLABI Studio. Book a session, request a quote, or just say hello. We would love to hear about your project.',
}

// Contact page - contact form, info, and map
export default function ContactPage() {
  return (
    <>
      <Navigation />
      
      <main>
        {/* Hero section */}
        <ContactHero />
        
        {/* Contact form and info */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
        
        {/* Embedded map */}
        <MapSection />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  )
}
