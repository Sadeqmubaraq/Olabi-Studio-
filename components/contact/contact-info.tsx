'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Mail, Phone, Clock, Instagram, MessageCircle } from 'lucide-react'

// Contact information component
export function ContactInfo() {
  const infoRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(infoRef, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={infoRef}
      initial={{ opacity: 0, x: 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-8">
        Contact Information
      </h2>

      {/* Contact Details */}
      <div className="space-y-8 mb-12">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 flex items-center justify-center border border-gold/50 text-gold flex-shrink-0">
            <MapPin size={20} />
          </div>
          <div>
            <h3 className="text-foreground font-medium mb-1">Studio Location</h3>
            <p className="text-muted-foreground">
              123 Creative Avenue<br />
              Los Angeles, CA 90001
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 flex items-center justify-center border border-gold/50 text-gold flex-shrink-0">
            <Mail size={20} />
          </div>
          <div>
            <h3 className="text-foreground font-medium mb-1">Email</h3>
            <a 
              href="mailto:hello@olabistudio.com" 
              className="text-muted-foreground hover:text-gold transition-colors"
            >
              hello@olabistudio.com
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 flex items-center justify-center border border-gold/50 text-gold flex-shrink-0">
            <Phone size={20} />
          </div>
          <div>
            <h3 className="text-foreground font-medium mb-1">Phone</h3>
            <a 
              href="tel:+1234567890" 
              className="text-muted-foreground hover:text-gold transition-colors"
            >
              +1 (234) 567-890
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 flex items-center justify-center border border-gold/50 text-gold flex-shrink-0">
            <Clock size={20} />
          </div>
          <div>
            <h3 className="text-foreground font-medium mb-1">Working Hours</h3>
            <p className="text-muted-foreground">
              Mon - Fri: 9:00 AM - 6:00 PM<br />
              Sat: By appointment only
            </p>
          </div>
        </div>
      </div>

      {/* Social & Quick Contact */}
      <div className="border-t border-border pt-8">
        <h3 className="text-sm uppercase tracking-widest text-foreground mb-6">
          Connect With Us
        </h3>

        <div className="flex flex-wrap gap-4">
          {/* WhatsApp */}
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 bg-[#25D366] text-white hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/olabistudio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 border border-border text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            <Instagram size={20} />
            Instagram
          </a>

          {/* TikTok */}
          <a
            href="https://tiktok.com/@olabistudio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 border border-border text-foreground hover:border-gold hover:text-gold transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
            TikTok
          </a>
        </div>
      </div>

      {/* Response Time Note */}
      <div className="mt-8 p-6 border border-gold/30 bg-gold/5">
        <p className="text-sm text-muted-foreground">
          <span className="text-gold font-medium">Quick Response:</span> We typically respond 
          to all inquiries within 24 hours. For urgent matters, please reach out via WhatsApp 
          or phone.
        </p>
      </div>
    </motion.div>
  )
}
