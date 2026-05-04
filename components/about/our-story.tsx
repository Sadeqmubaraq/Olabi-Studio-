'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

// Our Story section - tells the brand's history and philosophy
export function OurStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] md:h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1551651653-c5186a1fbba2?w=800&h=1000&fit=crop"
                alt="OLABI Studio founder with camera"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-full h-full border border-gold/30 -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
              Our Story
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-8">
              Passion Meets Precision
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Founded in 2018, OLABI Studio began as a dream shared by a group of passionate 
                visual artists who believed that every moment deserves to be captured with 
                cinematic excellence.
              </p>
              <p>
                What started as a small photography studio has evolved into a full-service 
                creative agency, serving clients from intimate portrait sessions to large-scale 
                commercial productions.
              </p>
              <p>
                Our philosophy is simple: we don&apos;t just take pictures or shoot videos. We craft 
                visual narratives that evoke emotion, preserve memories, and tell stories that 
                transcend time.
              </p>
              <p>
                Every project we undertake is treated as a unique canvas, where we blend technical 
                expertise with artistic vision to create something truly extraordinary.
              </p>
            </div>

            {/* Signature */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-2xl font-serif text-gradient">Olabi</p>
              <p className="text-sm text-muted-foreground mt-2">Founder & Creative Director</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
