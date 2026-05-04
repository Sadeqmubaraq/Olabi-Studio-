'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

// Portfolio categories
const categories = ['All', 'Portrait', 'Fashion', 'Events', 'Cinematic', 'Street']

// Portfolio items - replace with your own images
const portfolioItems = [
  {
    id: 1,
    title: 'Urban Portrait',
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop',
    width: 800,
    height: 1000,
  },
  {
    id: 2,
    title: 'Fashion Editorial',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=1200&fit=crop',
    width: 800,
    height: 1200,
  },
  {
    id: 3,
    title: 'Wedding Ceremony',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop',
    width: 1200,
    height: 800,
  },
  {
    id: 4,
    title: 'Golden Hour',
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop',
    width: 800,
    height: 1000,
  },
  {
    id: 5,
    title: 'Street Stories',
    category: 'Street',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=1000&fit=crop',
    width: 800,
    height: 1000,
  },
  {
    id: 6,
    title: 'Fashion Week',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1200&fit=crop',
    width: 800,
    height: 1200,
  },
  {
    id: 7,
    title: 'Corporate Event',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&h=800&fit=crop',
    width: 1200,
    height: 800,
  },
  {
    id: 8,
    title: 'Studio Portrait',
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
    width: 800,
    height: 1000,
  },
  {
    id: 9,
    title: 'Night City',
    category: 'Street',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop',
    width: 1200,
    height: 800,
  },
  {
    id: 10,
    title: 'Cinematic Portrait',
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop',
    width: 800,
    height: 1000,
  },
  {
    id: 11,
    title: 'Runway Show',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1200&fit=crop',
    width: 800,
    height: 1200,
  },
  {
    id: 12,
    title: 'Concert Photography',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1200&h=800&fit=crop',
    width: 1200,
    height: 800,
  },
]

// Portfolio gallery with filter and masonry layout
export function PortfolioGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('All')
  const [lightboxImage, setLightboxImage] = useState<typeof portfolioItems[0] | null>(null)

  // Filter items based on selected category
  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:border-gold hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="break-inside-avoid"
              >
                <button
                  onClick={() => setLightboxImage(item)}
                  className="group relative block w-full overflow-hidden"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={item.width}
                    height={item.height}
                    className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-xl font-serif text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm uppercase tracking-widest text-gold">
                        {item.category}
                      </p>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-colors"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImage.image}
                alt={lightboxImage.title}
                width={lightboxImage.width}
                height={lightboxImage.height}
                className="max-h-[85vh] w-auto object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/90 to-transparent">
                <h3 className="text-2xl font-serif text-foreground">
                  {lightboxImage.title}
                </h3>
                <p className="text-sm uppercase tracking-widest text-gold mt-2">
                  {lightboxImage.category}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
