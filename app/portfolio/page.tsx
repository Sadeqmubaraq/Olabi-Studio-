import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery'
import { VideoShowcase } from '@/components/portfolio/video-showcase'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'Explore our portfolio of cinematic photography and videography work. From portraits to fashion, events to street photography.',
}

// Portfolio page - showcases all our work
export default function PortfolioPage() {
  return (
    <>
      <Navigation />
      
      <main>
        {/* Hero section */}
        <PortfolioHero />
        
        {/* Filterable photo gallery with masonry layout */}
        <PortfolioGallery />
        
        {/* Video showcase section */}
        <VideoShowcase />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  )
}
