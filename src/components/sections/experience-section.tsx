'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Building, Briefcase, TrendingUp, Users } from 'lucide-react'
import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Neurabits Solution LLP',
    role: 'QA Engineer',
    period: 'Apr 2025 – Present',
    icon: <TrendingUp className="w-5 h-5" />,
    highlights: [
      'Performed end-to-end QA for Divas AI, including UI/UX, functional, API, and cross-role workflow testing',
      'Designed and developed Playwright (Python) automation framework for regression testing',
      'Utilized ChatGPT and Gemini for AI-assisted script generation, scenario expansion, and test optimization',
      'Executed feature validation and end-to-end workflow testing',
      'Reduced production issues by 20% through proactive regression cycles'
    ],
    metrics: ['20% Bug Reduction', 'AI-Powered Testing', 'Full Automation Framework']
  },
  {
    company: 'Fluper Technologies',
    role: 'Quality Analyst',
    period: 'Apr 2024 – Apr 2025',
    icon: <Users className="w-5 h-5" />,
    highlights: [
      'Executed functional and regression testing for Nuzul, Lanista Football, and Yumo Chat applications',
      'Performed UAT, localization testing, and CR validation ensuring seamless feature rollout',
      'Improved application stability by 30% through structured test cycles and defect analysis'
    ],
    metrics: ['30% Stability Improvement', 'Multi-Platform Testing', 'UAT Expert']
  },
  {
    company: 'Techjeux Private Limited',
    role: 'Software Tester',
    period: 'Nov 2021 – Mar 2024',
    icon: <Briefcase className="w-5 h-5" />,
    highlights: [
      'Led QA efforts for the Super4 Fantasy Gaming application',
      'Collaborated with development and product teams, reducing resolution time by 25%',
      'Enhanced release quality by identifying and reporting high-impact defects',
      'Increased test coverage through structured functional and regression testing'
    ],
    metrics: ['25% Faster Resolution', 'Gaming Domain Expert', '100% Coverage']
  }
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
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
            Work Experience
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Professional Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            4 years of experience ensuring quality across diverse industries and domains
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-border/50 bg-background/60 backdrop-blur-md hover:border-primary/50 transition-colors duration-300">
                <CardContent className="p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                  {/* Header */}
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2 md:space-y-3">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary/10 text-primary">
                          {exp.icon}
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold">{exp.company}</h3>
                          <div className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground">
                            <Briefcase className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                            <span className="text-sm sm:text-base">{exp.role}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-muted/50">
                      <Calendar className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-muted-foreground" />
                      <span className="text-xs sm:text-sm font-medium">{exp.period}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.metrics.map((metric, idx) => (
                      <Badge key={idx} variant="secondary" className="px-2 sm:px-3 py-1 text-xs sm:text-sm">
                        {metric}
                      </Badge>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 sm:space-y-3">
                    <h4 className="text-xs sm:text-sm font-semibold text-foreground flex items-center gap-2">
                      <span>Key Contributions</span>
                    </h4>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 sm:gap-3 text-muted-foreground text-sm sm:text-base leading-relaxed"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 sm:mt-2.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
