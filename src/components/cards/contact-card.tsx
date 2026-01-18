'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Phone, MapPin, Linkedin, GraduationCap, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

const education = {
  degree: 'Bachelor of Engineering (B.E.) – Electrical',
  university: 'North Maharashtra University, Jalgaon',
  period: '2015 – 2019'
}

const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Marathi', level: 'Native' },
  { name: 'Hindi', level: 'Professional' }
]

export function ContactCard() {
  return (
    <div className="w-full h-full overflow-y-auto px-6 md:px-12 lg:px-24 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto space-y-8"
      >
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open to opportunities and collaborations in quality assurance and automation testing
          </p>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-2xl font-semibold">Contact Information</h3>
              <div className="space-y-4">
                <a
                  href="mailto:umeshmali748@gmail.com"
                  className="flex items-center gap-4 text-lg text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <span>umeshmali748@gmail.com</span>
                </a>
                <div className="flex items-center gap-4 text-lg text-muted-foreground">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <span>+91 7767080802</span>
                </div>
                <div className="flex items-center gap-4 text-lg text-muted-foreground">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <span>Pune, Maharashtra, India</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <a
                  href="https://linkedin.com/in/umeshsmali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
                >
                  <Linkedin className="w-5 h-5" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-semibold">Education</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-xl font-medium">{education.degree}</p>
                  <p className="text-lg text-muted-foreground">{education.university}</p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{education.period}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8 space-y-6">
              <h3 className="text-2xl font-semibold">Languages</h3>
              <div className="flex flex-wrap gap-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-base px-4 py-2">
                      {lang.name}
                    </Badge>
                    <span className="text-sm text-muted-foreground">({lang.level})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}
