'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Manual Testing',
    icon: '📋',
    color: 'from-blue-500 to-blue-600',
    skills: ['Functional Testing', 'Regression Testing', 'Smoke & Sanity Testing', 'Integration Testing', 'End-to-End Testing']
  },
  {
    title: 'Test Planning',
    icon: '📝',
    color: 'from-purple-500 to-purple-600',
    skills: ['Exploratory Testing', 'Negative & Edge Case Testing', 'UAT', 'CR Validation', 'SDLC', 'STLC', 'Test Planning', 'Test Case Design', 'Test Execution', 'Defect Lifecycle Management', 'Bug Reporting & Tracking', 'Release Validation']
  },
  {
    title: 'Automation Testing',
    icon: '🤖',
    color: 'from-green-500 to-green-600',
    skills: ['UI Automation', 'Playwright (Python)', 'Selenium (Basic)', 'API Testing']
  },
  {
    title: 'API & Data Testing',
    icon: '🗄️',
    color: 'from-orange-500 to-orange-600',
    skills: ['Postman', 'API Integration Testing', 'SQL (Basic Queries)', 'Data Validation']
  },
  {
    title: 'AI/LLM Testing',
    icon: '🤖',
    color: 'from-pink-500 to-pink-600',
    skills: ['AI Workflow Testing', 'Prompt Validation', 'Response Accuracy Testing']
  },
  {
    title: 'Test Management',
    icon: '📊',
    color: 'from-cyan-500 to-cyan-600',
    skills: ['JIRA', 'ClickUp']
  },
  {
    title: 'Version Control',
    icon: '🔀',
    color: 'from-indigo-500 to-indigo-600',
    skills: ['Git', 'GitHub']
  },
  {
    title: 'Testing Tools',
    icon: '🔧',
    color: 'from-rose-500 to-rose-600',
    skills: ['BrowserStack', 'Cross-Browser Testing']
  },
  {
    title: 'Mobile Testing',
    icon: '📱',
    color: 'from-emerald-500 to-teal-600',
    skills: ['Web & Mobile Application Testing (Android/iOS)']
  },
  {
    title: 'Methodology',
    icon: '📐',
    color: 'from-amber-500 to-orange-600',
    skills: ['Agile/Scrum']
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-16"
      >
        {/* Section Header */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="px-4 py-1.5 bg-primary/10 border-primary/30 text-primary mb-4 inline-block">
              Skills & Technologies
            </Badge>
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive toolset and methodologies for delivering quality software
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="border-border/50 bg-background/60 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-3xl sm:text-4xl">{category.icon}</span>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold">{category.title}</h3>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 bg-secondary/50 hover:bg-secondary border-border/50 transition-all duration-200 hover:scale-110"
                      >
                        {skill}
                      </Badge>
                    ))}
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
