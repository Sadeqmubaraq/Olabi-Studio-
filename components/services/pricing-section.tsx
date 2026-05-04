'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'

// Pricing packages
const packages = [
  {
    name: 'Essential',
    price: '$499',
    description: 'Perfect for personal portraits and small projects',
    features: [
      '2-hour photo session',
      '1 location',
      '25 edited images',
      'Online gallery',
      '7-day delivery',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    price: '$999',
    description: 'Ideal for brands, events, and professional needs',
    features: [
      '4-hour photo session',
      'Multiple locations',
      '50+ edited images',
      'Online gallery & USB',
      '5-day delivery',
      '1 outfit change',
      'Basic retouching',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '$1,999',
    description: 'Complete package for ultimate creative projects',
    features: [
      'Full day coverage',
      'Unlimited locations',
      '100+ edited images',
      'Short video (2-3 min)',
      '3-day delivery',
      'Multiple outfit changes',
      'Advanced retouching',
      'Print-ready files',
    ],
    popular: false,
  },
]

// Pricing section with package cards
export function PricingSection() {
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
            Pricing
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mb-6">
            Investment Packages
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Transparent pricing for exceptional creative services. 
            Custom packages available upon request.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className={`relative p-8 border ${
                pkg.popular 
                  ? 'border-gold bg-card' 
                  : 'border-border'
              }`}
            >
              {/* Popular badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-primary-foreground text-xs uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-serif text-foreground mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {pkg.description}
                </p>
                <p className="text-4xl md:text-5xl font-serif text-gold">
                  {pkg.price}
                </p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-muted-foreground">
                    <Check size={18} className="text-gold flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`block w-full py-4 text-center uppercase tracking-widest text-sm transition-colors ${
                  pkg.popular
                    ? 'bg-gold text-primary-foreground hover:bg-gold-light'
                    : 'border border-foreground/30 text-foreground hover:border-gold hover:text-gold'
                }`}
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Custom Projects Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-muted-foreground mt-12"
        >
          Need a custom package? {' '}
          <Link href="/contact" className="text-gold hover:underline">
            Contact us
          </Link>
          {' '} for a personalized quote.
        </motion.p>
      </div>
    </section>
  )
}
