'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'

const skillCategories = [
  {
    title: 'Automation',
    skills: ['Playwright', 'Selenium']
  },
  {
    title: 'Programming Languages',
    skills: ['Python', 'Java']
  },
  {
    title: 'API Testing',
    skills: ['Postman']
  },
  {
    title: 'Test Management',
    skills: ['JIRA', 'ClickUp']
  },
  {
    title: 'Version Control',
    skills: ['GitHub']
  },
  {
    title: 'Platforms',
    skills: ['BrowserStack']
  },
  {
    title: 'Testing Types',
    skills: [
      'Functional Testing',
      'Regression Testing',
      'Mobile Application Testing',
      'Web Application Testing',
      'Integration Testing',
      'API Testing',
      'Manual Testing',
      'Automation Testing',
      'AI/LLM Testing',
      'UAT',
      'CR Validation'
    ]
  }
]

export function SkillsCard() {
  return (
    <div className="w-full h-full overflow-y-auto px-6 md:px-12 lg:px-24 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-8"
      >
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive skill set covering automation, manual testing, and quality assurance methodologies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm h-full">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-sm px-3 py-1"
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
    </div>
  )
}
