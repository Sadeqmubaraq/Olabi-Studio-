import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { LoadingScreen } from '@/components/loading-screen'
import { HeroSection } from '@/components/home/hero-section'
import { FeaturedWork } from '@/components/home/featured-work'
import { ServicesPreview } from '@/components/home/services-preview'
import { Testimonials } from '@/components/home/testimonials'
import { CTASection } from '@/components/home/cta-section'

// Homepage for OLABI Studio
// This is the main landing page showcasing the photography/videography brand
export default function HomePage() {
  return (
    <>
      {/* Loading screen animation on initial load */}
      <LoadingScreen />
      
      {/* Main navigation bar - sticky on scroll */}
      <Navigation />
      
      <main>
        {/* Hero section with fullscreen video background */}
        <HeroSection />
        
        {/* Featured portfolio work in bento grid layout */}
        <FeaturedWork />
        
        {/* Services overview - Photography, Videography, Post-Production */}
        <ServicesPreview />
        
        {/* Client testimonials carousel */}
        <Testimonials />
        
        {/* Call-to-action section */}
        <CTASection />
      </main>
      
      {/* Footer with contact info and links */}
      <Footer />
      
      {/* Back to top button - appears on scroll */}
      <BackToTop />
    </>
  )
}
