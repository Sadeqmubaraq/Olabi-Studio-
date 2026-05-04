'use client'

import { useState, useRef, FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Loader2 } from 'lucide-react'

// Contact form component
export function ContactForm() {
  const formRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(formRef, { once: true, margin: '-100px' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission - replace with actual form handling
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <motion.div
      ref={formRef}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-8">
        Send Us a Message
      </h2>

      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-8 border border-gold/50 text-center"
        >
          <div className="w-16 h-16 flex items-center justify-center border border-gold text-gold mx-auto mb-6">
            <Send size={24} />
          </div>
          <h3 className="text-xl font-serif text-foreground mb-4">
            Message Sent!
          </h3>
          <p className="text-muted-foreground">
            Thank you for reaching out. We&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
                First Name *
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground"
                placeholder="John"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
                Last Name *
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                required
                className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground"
                placeholder="Doe"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground"
              placeholder="john@example.com"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground"
              placeholder="+1 (234) 567-890"
            />
          </div>

          {/* Service Type */}
          <div>
            <label htmlFor="service" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Service Interested In
            </label>
            <select
              id="service"
              name="service"
              className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground"
            >
              <option value="" className="bg-background">Select a service</option>
              <option value="portrait" className="bg-background">Portrait Photography</option>
              <option value="fashion" className="bg-background">Fashion Photography</option>
              <option value="wedding" className="bg-background">Wedding Coverage</option>
              <option value="commercial" className="bg-background">Commercial Videography</option>
              <option value="event" className="bg-background">Event Coverage</option>
              <option value="editing" className="bg-background">Post-Production</option>
              <option value="other" className="bg-background">Other</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm uppercase tracking-widest text-muted-foreground mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="w-full px-4 py-3 bg-transparent border border-border focus:border-gold outline-none transition-colors text-foreground resize-none"
              placeholder="Tell us about your project..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-gold text-primary-foreground uppercase tracking-widest text-sm hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </motion.div>
  )
}
