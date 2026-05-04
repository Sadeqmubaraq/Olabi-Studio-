'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, ChevronDown } from 'lucide-react'

// Hero section with fullscreen video background
export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  
  // Parallax effect on scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Video Background */}
      <motion.div 
        style={{ scale }}
        className="absolute inset-0"
      >
        {/* Using a cinematic video placeholder - replace with your own video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80"
        >
          {/* Add your video source here */}
          <source src="https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-photographer-taking-a-picture-with-a-dslr-camera-8772-large.mp4" type="video/mp4" />
        </video>
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-background/60" />
        
        {/* Cinematic vignette effect */}
        <div className="absolute inset-0 vignette" />
      </motion.div>

      {/* Hero Content */}
      <motion.div 
        style={{ opacity, y }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm md:text-base uppercase tracking-[0.3em] text-gold mb-6"
        >
          Photography &amp; Videography Studio
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif tracking-wide text-foreground max-w-5xl leading-tight text-balance"
        >
          Capturing Moments,{' '}
          <span className="text-gradient">Creating Art</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
        >
          We transform your precious moments into cinematic visual stories 
          that last a lifetime.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="/portfolio"
            className="group px-8 py-4 bg-gold text-primary-foreground uppercase tracking-widest text-sm hover:bg-gold-light transition-colors flex items-center gap-3"
          >
            View Our Work
            <motion.span
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              →
            </motion.span>
          </Link>
          
          <Link
            href="/contact"
            className="group px-8 py-4 border border-foreground/30 text-foreground uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors flex items-center gap-3"
          >
            <Play size={16} fill="currentColor" />
            Book a Session
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>

      {/* Side Text - Desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 z-10"
      >
        <p 
          className="text-xs uppercase tracking-widest text-muted-foreground"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Based in Los Angeles, CA
        </p>
      </motion.div>

      {/* Social Links - Desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-10 flex-col gap-4"
      >
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Instagram
        </a>
        <a 
          href="https://tiktok.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-widest text-muted-foreground hover:text-gold transition-colors"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          TikTok
        </a>
      </motion.div>
    </section>
  )
}
