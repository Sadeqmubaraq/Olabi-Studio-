'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Map section with embedded Google Maps
export function MapSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="bg-card">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="relative h-[400px] md:h-[500px]"
      >
        {/* Google Maps Embed - Replace with your actual location */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.0556858561914!2d-118.2467693!3d34.0522342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c7b85dea2a93%3A0x1ff47c3ceb7bb2d5!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="OLABI Studio Location"
          className="absolute inset-0"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/50 to-transparent" />
        
        {/* Location Card */}
        <div className="absolute bottom-8 left-8 md:left-12 right-8 md:right-auto max-w-sm p-6 glass">
          <h3 className="text-lg font-serif text-foreground mb-2">
            Visit Our Studio
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            123 Creative Avenue<br />
            Los Angeles, CA 90001
          </p>
          <a
            href="https://maps.google.com/?q=Los+Angeles,+CA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm uppercase tracking-widest text-gold hover:underline"
          >
            Get Directions →
          </a>
        </div>
      </motion.div>
    </section>
  )
}
