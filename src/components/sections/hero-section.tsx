'use client'

import { Badge } from '@/components/ui/badge'
import { Mail, Phone, MapPin, Linkedin, ArrowDown, Download, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center space-y-10"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Badge variant="outline" className="px-4 py-1.5 text-sm font-medium bg-primary/5 border-primary/20 text-primary">
            Quality Assurance Engineer
          </Badge>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-foreground leading-[1.1]">
            Umesh Sanjay Mali
          </h1>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Ensuring Quality Through Precision Testing
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 md:gap-12"
        >
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">7+</div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1">Projects Delivered</div>
          </div>
          <div className="hidden sm:block w-px h-10 sm:h-12 bg-border" />
          <div className="text-center">
            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">30%</div>
            <div className="text-xs sm:text-sm text-muted-foreground mt-1">Issues Reduced</div>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="mailto:umeshmali748@gmail.com"
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground font-medium transition-all duration-200 hover:scale-105 text-sm sm:text-base"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">Email</span>
            <span className="sm:hidden">Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/umeshsmali/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all duration-200 hover:scale-105 text-sm sm:text-base"
          >
            <Linkedin className="w-4 h-4" />
            <span className="hidden sm:inline">LinkedIn</span>
            <span className="sm:hidden">LinkedIn</span>
          </a>
          <a
            href="https://drive.google.com/file/d/13pImx-r8OPzLy-QY3fkof6sVk3HFRsco/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white font-medium transition-all duration-200 hover:scale-105 text-sm sm:text-base"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Resume</span>
            <span className="sm:hidden">Resume</span>
          </a>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            <span className="text-sm sm:text-base">+91 7767080802</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            <span className="text-sm sm:text-base">Pune, Maharashtra</span>
          </div>
        </motion.div>

        {/* Key Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {['Playwright', 'Selenium', 'Python', 'Postman', 'JIRA'].map((skill, index) => (
            <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
              {skill}
            </Badge>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="pt-8"
        >
          <p className="text-sm text-muted-foreground mb-3">
            Scroll to learn more
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-flex items-center justify-center"
          >
            <ArrowDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
