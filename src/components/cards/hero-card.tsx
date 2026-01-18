'use client'

import { Badge } from '@/components/ui/badge'
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroCard() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center space-y-8"
      >
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground">
            Umesh Sanjay Mali
          </h1>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Badge variant="outline" className="text-base px-4 py-2">
              Quality Analyst
            </Badge>
            <Badge variant="secondary" className="text-base px-4 py-2">
              QA Engineer
            </Badge>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground"
        >
          <a
            href="mailto:umeshmali748@gmail.com"
            className="flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span>umeshmali748@gmail.com</span>
          </a>
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            <span>+91 7767080802</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>Pune, Maharashtra</span>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href="https://linkedin.com/in/umeshsmali"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent hover:text-accent-foreground transition-all"
          >
            <Linkedin className="w-5 h-5" />
            <span>LinkedIn</span>
          </a>
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
        >
          QA Engineer with 4 years of experience in manual and automation testing
          across diverse domains. Skilled in test planning, requirement analysis,
          and automation using Playwright (Python) and Selenium.
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="pt-8"
        >
          <p className="text-sm text-muted-foreground mb-2">
            Scroll or use arrow keys to navigate
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 mx-auto border-2 border-border rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-muted-foreground rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
