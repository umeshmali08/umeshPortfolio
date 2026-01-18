'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Mail, Phone, MapPin, Linkedin, GraduationCap, Calendar, Send, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'

const education = {
  degree: 'Bachelor of Engineering (B.E.) – Electrical',
  university: 'North Maharashtra University, Jalgaon',
  period: '2015 – 2019'
}

const languages = [
  { name: 'English', level: 'Professional', flag: '🇬🇧' },
  { name: 'Marathi', level: 'Native', flag: '🇮🇳' },
  { name: 'Hindi', level: 'Professional', flag: '🇮🇳' }
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto space-y-16"
      >
        {/* Section Header */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="px-4 py-1.5 bg-primary/5 border-primary/20 text-primary mb-4">
            Get in Touch
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open to opportunities and collaborations in quality assurance and automation testing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-border/50 bg-background/60 backdrop-blur-md h-full">
              <CardContent className="p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                {/* Header */}
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                    <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">Contact Information</h3>
                </div>

                {/* Contact Items */}
                <div className="space-y-3 sm:space-y-4">
                  <a
                    href="mailto:umeshmali748@gmail.com"
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-secondary/50 hover:bg-secondary/80 transition-all duration-200 group"
                  >
                    <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm text-muted-foreground">Email</p>
                      <p className="text-sm sm:text-base font-medium truncate">umeshmali748@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 text-primary">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-muted-foreground">Phone</p>
                      <p className="text-sm sm:text-base font-medium">+91 7767080802</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/10 text-primary">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs sm:text-sm text-muted-foreground">Location</p>
                      <p className="text-sm sm:text-base font-medium">Pune, Maharashtra, India</p>
                    </div>
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href="https://www.linkedin.com/in/umeshsmali/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white font-semibold transition-all duration-200 hover:scale-105 group"
                >
                  <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base">Connect on LinkedIn</span>
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </CardContent>
            </Card>
          </motion.div>

          {/* Education & Languages */}
          <div className="space-y-6">
            {/* Education Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 text-white">
                      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold">Education</h3>
                  </div>
                  <div className="space-y-2 sm:space-y-3 pt-1 sm:pt-2">
                    <div>
                      <p className="text-sm sm:text-base font-medium">{education.degree}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{education.university}</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-secondary/50 w-fit">
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      <span>{education.period}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Languages Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold">Languages</h3>
                  <div className="grid grid-cols-1 gap-2 sm:gap-3 pt-1 sm:pt-2">
                    {languages.map((lang) => (
                      <div key={lang.name} className="flex items-center justify-between p-2.5 sm:p-3 rounded-lg bg-secondary/50">
                        <div className="flex items-center gap-2 sm:gap-2.5">
                          <span className="text-lg sm:text-xl">{lang.flag}</span>
                          <span className="text-sm sm:text-base font-medium">{lang.name}</span>
                        </div>
                        <Badge variant="outline" className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 bg-muted/30">
                          {lang.level}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
