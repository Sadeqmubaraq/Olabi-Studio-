'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

// Blog posts data - replace with actual blog posts
const blogPosts = [
  {
    id: 1,
    title: 'Behind the Fashion Editorial: A Day with Vogue',
    excerpt: 'Take a look behind the scenes of our latest fashion editorial shoot for Vogue Magazine. From concept to final images.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&h=500&fit=crop',
    category: 'Fashion',
    date: '2024-01-15',
    readTime: '5 min read',
    slug: 'fashion-editorial-vogue',
  },
  {
    id: 2,
    title: '5 Tips for Perfect Natural Lighting',
    excerpt: 'Master the art of natural light photography with these essential tips from our lead photographer.',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=500&fit=crop',
    category: 'Tips & Tutorials',
    date: '2024-01-10',
    readTime: '8 min read',
    slug: 'natural-lighting-tips',
  },
  {
    id: 3,
    title: 'Wedding Season Prep: What Couples Should Know',
    excerpt: 'Essential tips for couples preparing for their wedding photography and videography experience.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=500&fit=crop',
    category: 'Weddings',
    date: '2024-01-05',
    readTime: '6 min read',
    slug: 'wedding-season-prep',
  },
  {
    id: 4,
    title: 'The Art of Cinematic Color Grading',
    excerpt: 'Discover the secrets behind our signature cinematic look and how we achieve those rich, moody tones.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=500&fit=crop',
    category: 'Post-Production',
    date: '2024-01-01',
    readTime: '7 min read',
    slug: 'cinematic-color-grading',
  },
  {
    id: 5,
    title: 'Portrait Session: Capturing Authentic Emotions',
    excerpt: 'How we create a comfortable environment to capture genuine emotions and authentic moments in our portrait sessions.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=500&fit=crop',
    category: 'Portraits',
    date: '2023-12-28',
    readTime: '4 min read',
    slug: 'authentic-portraits',
  },
  {
    id: 6,
    title: 'Gear Talk: Our Favorite Camera Equipment',
    excerpt: 'A detailed look at the cameras, lenses, and gear we use to create stunning visuals for our clients.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=500&fit=crop',
    category: 'Gear',
    date: '2023-12-20',
    readTime: '10 min read',
    slug: 'favorite-camera-gear',
  },
]

// Format date to readable string
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// Blog grid component
export function BlogGrid() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Featured Post - First post gets larger treatment */}
        <motion.article
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <Link href={`/blog/${blogPosts[0].slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-[300px] md:h-[400px] overflow-hidden">
              <Image
                src={blogPosts[0].image}
                alt={blogPosts[0].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-gold mb-4 block">
                {blogPosts[0].category}
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground mb-4 group-hover:text-gold transition-colors">
                {blogPosts[0].title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {blogPosts[0].excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2">
                  <Calendar size={14} />
                  {formatDate(blogPosts[0].date)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} />
                  {blogPosts[0].readTime}
                </span>
              </div>
              <span className="inline-flex items-center gap-2 text-gold uppercase tracking-widest text-sm group-hover:gap-3 transition-all">
                Read More
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </motion.article>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative h-[250px] overflow-hidden mb-6">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <span className="text-xs uppercase tracking-widest text-gold mb-3 block">
                  {post.category}
                </span>
                <h3 className="text-xl font-serif text-foreground mb-3 group-hover:text-gold transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button className="px-8 py-4 border border-border text-foreground uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors">
            Load More Posts
          </button>
        </motion.div>
      </div>
    </section>
  )
}
