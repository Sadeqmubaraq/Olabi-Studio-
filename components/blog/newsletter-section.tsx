'use client'

import { useState, useRef, FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Check } from 'lucide-react'

// Newsletter signup section
export function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    // Simulate subscription - replace with actual newsletter integration
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubscribed(true)
  }

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 flex items-center justify-center border border-gold/50 text-gold mx-auto mb-8">
            <Mail size={28} />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Stay Inspired
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Subscribe to our newsletter for exclusive behind-the-scenes content, 
            photography tips, and early access to special offers.
          </p>

          {isSubscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 text-gold"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-gold rounded-full">
                <Check size={20} />
              </div>
              <span className="text-lg">Thank you for subscribing!</span>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground text-center sm:text-left"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gold text-primary-foreground uppercase tracking-widest text-sm hover:bg-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="text-xs text-muted-foreground mt-6">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
