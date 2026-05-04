import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { ServicesHero } from '@/components/services/services-hero'
import { ServicesList } from '@/components/services/services-list'
import { PricingSection } from '@/components/services/pricing-section'
import { ProcessSection } from '@/components/services/process-section'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our photography and videography services. From portrait sessions to full commercial productions, we offer packages for every need.',
}

// Services page - details our offerings and pricing
export default function ServicesPage() {
  return (
    <>
      <Navigation />
      
      <main>
        {/* Hero section */}
        <ServicesHero />
        
        {/* Detailed services list */}
        <ServicesList />
        
        {/* Our process */}
        <ProcessSection />
        
        {/* Pricing packages */}
        <PricingSection />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  )
}
