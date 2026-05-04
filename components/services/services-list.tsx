'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'
import { Camera, Video, Sparkles, Users, Heart, Building } from 'lucide-react'

// Services data
const services = [
  {
    icon: Camera,
    title: 'Portrait Photography',
    description: 'Professional portrait sessions that capture your personality and essence. Perfect for headshots, personal branding, and creative portraits.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop',
    features: [
      '2-4 hour sessions',
      'Professional lighting setup',
      'Multiple outfit changes',
      '50+ edited images',
      'Online gallery delivery',
    ],
  },
  {
    icon: Users,
    title: 'Fashion Photography',
    description: 'High-end fashion photography for lookbooks, campaigns, and editorial spreads. We bring your designs to life with cinematic visuals.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=400&fit=crop',
    features: [
      'Full day shoots',
      'Creative direction',
      'Hair & makeup coordination',
      'Studio or location',
      'High-resolution deliverables',
    ],
  },
  {
    icon: Heart,
    title: 'Wedding Coverage',
    description: 'Complete wedding photography and videography packages that capture every magical moment of your special day.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
    features: [
      'Full day coverage',
      'Second photographer',
      'Cinematic highlight film',
      'Engagement session included',
      'Premium album options',
    ],
  },
  {
    icon: Video,
    title: 'Commercial Videography',
    description: 'Professional video production for brands, businesses, and creative projects. From concept to final cut.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop',
    features: [
      'Pre-production planning',
      'Professional crew',
      '4K/6K recording',
      'Professional editing',
      'Licensed music',
    ],
  },
  {
    icon: Building,
    title: 'Event Coverage',
    description: 'Corporate events, conferences, parties, and celebrations captured with our signature cinematic style.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
    features: [
      'Multi-camera setup',
      'Same-day edits available',
      'Candid & formal shots',
      'Social media cuts',
      'Fast turnaround',
    ],
  },
  {
    icon: Sparkles,
    title: 'Post-Production',
    description: 'Professional editing, retouching, and color grading services to elevate your existing footage and images.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop',
    features: [
      'Color correction & grading',
      'Photo retouching',
      'Video editing',
      'Motion graphics',
      'Sound design',
    ],
  },
]

// Services list with detailed descriptions
export function ServicesList() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Services */}
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image - alternates sides */}
              <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative h-[300px] md:h-[400px] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Decorative frame */}
                <div className={`absolute -bottom-4 ${index % 2 === 1 ? '-left-4' : '-right-4'} w-full h-full border border-gold/30 -z-10`} />
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="w-14 h-14 flex items-center justify-center border border-gold/50 text-gold mb-6">
                  <service.icon size={24} />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-serif text-foreground mb-4">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
