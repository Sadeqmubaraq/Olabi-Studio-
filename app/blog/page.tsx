import type { Metadata } from 'next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'
import { BlogHero } from '@/components/blog/blog-hero'
import { BlogGrid } from '@/components/blog/blog-grid'
import { NewsletterSection } from '@/components/blog/newsletter-section'

export const metadata: Metadata = {
  title: 'Behind The Scenes',
  description: 'Go behind the scenes with OLABI Studio. Discover our creative process, tips, tutorials, and stories from our latest shoots.',
}

// BTS Blog page - behind the scenes content
export default function BlogPage() {
  return (
    <>
      <Navigation />
      
      <main>
        {/* Hero section */}
        <BlogHero />
        
        {/* Blog posts grid */}
        <BlogGrid />
        
        {/* Newsletter signup */}
        <NewsletterSection />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  )
}
