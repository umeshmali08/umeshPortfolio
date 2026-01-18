'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ExternalLink, Globe, Smartphone, FolderOpen, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const projects = [
  {
    name: 'Divas AI',
    domain: 'Community Collaboration Platform',
    platform: 'Web + Admin',
    period: 'Apr 2025 – Present',
    url: 'https://divasai.com/',
    description: 'AI-powered collaboration and volunteer management platform used by organizations, communities, and NGOs.',
    features: ['Role-Based Access', 'AI Integrations', 'Playwright Automation'],
    color: 'from-violet-500 to-purple-600'
  },
  {
    name: 'EWU Media Star',
    domain: 'Public Records & Case Management',
    platform: 'Web Application',
    period: 'Apr 2025 – Present',
    url: 'https://ewumediastar.com/dashboard',
    description: 'Smart tool for a YouTube investigative team to manage legal requests using AI for email classification.',
    features: ['AI Case Matching', 'Spam Filtering', 'Email-to-Case'],
    color: 'from-blue-500 to-cyan-600'
  },
  {
    name: 'GigTap',
    domain: 'Recruitment Marketplace',
    platform: 'Android + Web + Admin',
    period: 'Sept 2025 – Present',
    url: 'https://gigtap.in/',
    description: 'Job marketplace for grey-collar workers including electricians, masons, carpenters, and factory workers.',
    features: ['WhatsApp OTP', 'Shramik Card', 'Real-time Notifications'],
    color: 'from-emerald-500 to-teal-600'
  },
  {
    name: 'Nuzul',
    domain: 'Property Management',
    platform: 'Web + Mobile',
    period: 'Apr 2024 – Apr 2025',
    url: 'https://www.nuzul.io/home',
    description: 'Complete property rental and management system with multi-property support and automated availability calendars.',
    features: ['Booking Flow', 'Payment Gateway', 'Google Maps API'],
    color: 'from-orange-500 to-red-600'
  },
  {
    name: 'Lanista',
    domain: 'Sports Coaching Platform',
    platform: 'Web + Mobile',
    period: 'Apr 2024 – Apr 2025',
    url: 'https://www.lanistafootball.com/',
    description: 'Sports academy management system for tracking player performance and managing training schedules.',
    features: ['Performance Tracking', 'Training Sessions', 'Attendance Mgmt'],
    color: 'from-green-500 to-emerald-600'
  },
  {
    name: 'Yumo Chat',
    domain: 'Social Networking / Dating',
    platform: 'Android + iOS',
    period: 'Apr 2024 – Apr 2025',
    url: '',
    description: 'Modern dating platform with secure matching algorithm and real-time communication features.',
    features: ['Matching Algorithm', 'Real-time Chat', 'Privacy Controls'],
    color: 'from-pink-500 to-rose-600'
  },
  {
    name: 'Super4',
    domain: 'Fantasy Gaming',
    platform: 'Android + iOS',
    period: 'Nov 2021 – Mar 2024',
    url: '',
    description: 'Fantasy cricket gaming app with live match data sync, wallet transactions, and real-time scoring.',
    features: ['Live Match Sync', 'Wallet System', 'Leaderboards'],
    color: 'from-amber-500 to-orange-600'
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto space-y-16"
      >
        {/* Section Header */}
        <div className="text-center space-y-4">
          <Badge variant="outline" className="px-4 py-1.5 bg-primary/5 border-primary/20 text-primary mb-4">
            Featured Work
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Project Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diverse projects across Community Collaboration, Public Records, Property Management, 
            Sports Coaching, Social Networking, and Fantasy Gaming
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="border-border/50 bg-background/60 backdrop-blur-md hover:border-primary/50 transition-all duration-300 hover:shadow-xl group h-full flex flex-col">
                <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4 md:space-y-5 flex-1 flex flex-col">
                  {/* Header */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                      <div className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${project.color} text-white flex-shrink-0`}>
                        <FolderOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors flex-shrink-0"
                        >
                          <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          <span className="hidden sm:inline">Visit</span>
                          <span className="sm:hidden">View</span>
                        </a>
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold group-hover:text-primary transition-colors">{project.name}</h3>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-2">
                        <Badge variant="outline" className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1">
                          {project.domain}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 flex items-center gap-0.5 sm:gap-1">
                          {project.platform.includes('Android') || project.platform.includes('iOS') ? (
                            <Smartphone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          ) : (
                            <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          )}
                          <span>{project.platform}</span>
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <h4 className="text-[10px] sm:text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Key Focus
                    </h4>
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {project.features.map((feature) => (
                        <Badge
                          key={feature}
                          variant="outline"
                          className="text-[10px] sm:text-xs px-1.5 sm:px-2.5 py-0.5 sm:py-1 bg-muted/30 border-muted/50"
                        >
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Projects */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center pt-6"
        >
        </motion.div>
      </motion.div>
    </section>
  )
}
