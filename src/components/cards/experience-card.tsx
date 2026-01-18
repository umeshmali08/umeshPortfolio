'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Building, Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Neurabits Solution LLP',
    role: 'QA Engineer',
    period: 'Apr 2025 – Present',
    highlights: [
      'Performed end-to-end QA for Divas AI, including UI/UX, functional, API, and cross-role workflow testing',
      'Designed and developed Playwright (Python) automation framework for regression testing',
      'Utilized ChatGPT and Gemini for AI-assisted script generation, scenario expansion, and test optimization',
      'Executed feature validation and end-to-end workflow testing',
      'Reduced production issues by 20% through proactive regression cycles'
    ]
  },
  {
    company: 'Fluper Technologies',
    role: 'Quality Analyst',
    period: 'Apr 2024 – Apr 2025',
    highlights: [
      'Executed functional and regression testing for Nuzul, Lanista Football, and Yumo Chat applications',
      'Performed UAT, localization testing, and CR validation ensuring seamless feature rollout',
      'Improved application stability by 30% through structured test cycles and defect analysis'
    ]
  },
  {
    company: 'Techjeux Private Limited',
    role: 'Software Tester',
    period: 'Nov 2021 – Mar 2024',
    highlights: [
      'Led QA efforts for the Super4 Fantasy Gaming application',
      'Collaborated with development and product teams, reducing resolution time by 25%',
      'Enhanced release quality by identifying and reporting high-impact defects',
      'Increased test coverage through structured functional and regression testing'
    ]
  }
]

export function ExperienceCard() {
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
            Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            4 years of professional experience in quality assurance across diverse domains
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8 space-y-6">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Building className="w-5 h-5 text-muted-foreground" />
                        <h3 className="text-2xl font-semibold">{exp.company}</h3>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-lg">{exp.role}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                        <span className="text-base leading-relaxed">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
