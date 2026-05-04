'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Camera, Video, Sparkles, ArrowRight } from 'lucide-react'

// Services data
const services = [
  {
    icon: Camera,
    title: 'Photography',
    description: 'From stunning portraits to breathtaking event coverage, we capture the essence of every moment with artistic precision.',
    features: ['Portrait Sessions', 'Fashion Shoots', 'Event Coverage', 'Product Photography'],
  },
  {
    icon: Video,
    title: 'Videography',
    description: 'Cinematic storytelling that brings your vision to life through motion, sound, and emotion.',
    features: ['Wedding Films', 'Commercial Videos', 'Music Videos', 'Documentary Style'],
  },
  {
    icon: Sparkles,
    title: 'Post-Production',
    description: 'Professional editing and color grading that transforms raw footage into polished masterpieces.',
    features: ['Color Grading', 'Photo Retouching', 'Video Editing', 'Motion Graphics'],
  },
]

export function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We offer a comprehensive range of creative services designed to tell your story 
            in the most compelling way possible.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="group relative p-8 border border-border hover:border-gold/50 transition-colors duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center border border-gold/50 text-gold mb-6 group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-500">
                <service.icon size={24} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-serif text-foreground mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 bg-gold rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Link */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-gold hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={14} />
              </Link>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-primary-foreground uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
          >
            View All Services
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
