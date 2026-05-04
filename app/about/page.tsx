import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { AboutHero } from '@/components/about/about-hero'
import { OurStory } from '@/components/about/our-story'
import { TeamSection } from '@/components/about/team-section'
import { StatsSection } from '@/components/about/stats-section'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about OLABI Studio - our story, our team, and our passion for creating cinematic visual art that tells your story.',
}

// About page - tells the story of OLABI Studio
export default function AboutPage() {
  return (
    <>
      <Navigation />
      
      <main>
        {/* Hero section with page title */}
        <AboutHero />
        
        {/* Our story section */}
        <OurStory />
        
        {/* Stats and achievements */}
        <StatsSection />
        
        {/* Team members */}
        <TeamSection />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  )
}
