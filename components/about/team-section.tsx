'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Instagram } from 'lucide-react'

// Team members data - replace with real team info
const team = [
  {
    name: 'Alex Olabi',
    role: 'Founder & Lead Photographer',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=600&fit=crop',
    instagram: '#',
  },
  {
    name: 'Sarah Chen',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=600&fit=crop',
    instagram: '#',
  },
  {
    name: 'Marcus Johnson',
    role: 'Lead Videographer',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&h=600&fit=crop',
    instagram: '#',
  },
  {
    name: 'Emma Williams',
    role: 'Post-Production Specialist',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=600&fit=crop',
    instagram: '#',
  },
]

// Team section showing team members
export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
            The Team
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            Meet the Creatives
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our talented team of photographers, videographers, and editors work 
            together to bring your vision to life.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              {/* Image */}
              <div className="relative h-[350px] md:h-[400px] overflow-hidden mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay with social link */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <a 
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-gold text-gold hover:bg-gold hover:text-primary-foreground transition-colors"
                    aria-label={`${member.name}'s Instagram`}
                  >
                    <Instagram size={20} />
                  </a>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-xl font-serif text-foreground mb-1">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
