'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Mail, MapPin, Phone } from 'lucide-react'

// Footer component with contact info, quick links, and social media
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-serif tracking-wider text-foreground">
                OLABI<span className="text-gold">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Crafting cinematic visual stories that capture the essence of your most precious moments.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </motion.a>
              <motion.a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 flex items-center justify-center border border-border hover:border-gold hover:text-gold transition-colors"
                aria-label="TikTok"
              >
                {/* TikTok icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-foreground mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/services', label: 'Services' },
                { href: '/blog', label: 'Behind The Scenes' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-muted-foreground hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-foreground mb-6">
              Services
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>Portrait Photography</li>
              <li>Fashion Photography</li>
              <li>Event Coverage</li>
              <li>Cinematic Videography</li>
              <li>Photo & Video Editing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm uppercase tracking-widest text-foreground mb-6">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-gold" />
                <span>123 Creative Avenue<br />Los Angeles, CA 90001</span>
              </li>
              <li>
                <a 
                  href="mailto:hello@olabistudio.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors"
                >
                  <Mail size={18} className="flex-shrink-0 text-gold" />
                  <span>hello@olabistudio.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-muted-foreground hover:text-gold transition-colors"
                >
                  <Phone size={18} className="flex-shrink-0 text-gold" />
                  <span>+1 (234) 567-890</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} OLABI Studio. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
