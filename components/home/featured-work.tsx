'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

// Featured work items - replace images with your own
const featuredWorks = [
  {
    id: 1,
    title: 'Urban Portrait',
    category: 'Portrait',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1000&fit=crop',
    href: '/portfolio',
  },
  {
    id: 2,
    title: 'Fashion Editorial',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=600&fit=crop',
    href: '/portfolio',
  },
  {
    id: 3,
    title: 'Golden Hour',
    category: 'Cinematic',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop',
    href: '/portfolio',
  },
  {
    id: 4,
    title: 'Street Stories',
    category: 'Street',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=600&fit=crop',
    href: '/portfolio',
  },
]

export function FeaturedWork() {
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
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-gold mb-4">
              Featured Work
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-foreground">
              Selected Projects
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors"
          >
            <span className="text-sm uppercase tracking-widest">View All Work</span>
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Large featured item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-2 lg:row-span-2"
          >
            <Link href={featuredWorks[0].href} className="group block relative overflow-hidden h-[400px] md:h-full min-h-[500px]">
              <Image
                src={featuredWorks[0].image}
                alt={featuredWorks[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-xs uppercase tracking-widest text-gold mb-2">
                  {featuredWorks[0].category}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif text-foreground group-hover:text-gold transition-colors">
                  {featuredWorks[0].title}
                </h3>
              </div>
              {/* Hover Arrow */}
              <div className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-foreground/30 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight size={20} className="text-foreground" />
              </div>
            </Link>
          </motion.div>

          {/* Smaller items */}
          {featuredWorks.slice(1).map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
            >
              <Link href={work.href} className="group block relative overflow-hidden h-[300px] md:h-[250px]">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-gold mb-2">
                    {work.category}
                  </p>
                  <h3 className="text-xl font-serif text-foreground group-hover:text-gold transition-colors">
                    {work.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
