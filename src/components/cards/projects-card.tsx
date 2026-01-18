'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { ExternalLink, Globe, Smartphone } from 'lucide-react'
import { motion } from 'framer-motion'

const projects = [
  {
    name: 'Divas AI',
    domain: 'Community Collaboration Platform',
    platform: 'Web Application + Admin',
    period: 'Apr 2025 – Oct 2025',
    url: 'https://divasai.com/',
    description: 'AI-powered collaboration and volunteer management platform used by organizations, communities, and NGOs to run projects, assign tasks, and manage contributors.',
    features: [
      'Role-based Testing (Volunteer, Collaborator, Admin)',
      'Project Creation, Permissions & Collaboration',
      'Task Assignment & Workflow Logic',
      'AI Integrations (ChatGPT/Gemini)',
      'UI/UX, Functional & API Testing',
      'Playwright Automation Framework'
    ]
  },
  {
    name: 'Mediastar',
    domain: 'Public Records & Case Management',
    platform: 'Web Application',
    period: 'Apr 2025 – Present',
    url: 'https://ewumediastar.com/dashboard',
    description: 'Smart tool for a YouTube investigative team to manage legal requests, using AI to automatically classify and route emails.',
    features: [
      'Email-to-Case Extraction',
      'AI Case Matching',
      'Spam/Junk Filtering',
      'Attachment Processing (PDF, DOCX, Image, Video)',
      '"File Received" Logic',
      'API Validation'
    ]
  },
  {
    name: 'GigTap',
    domain: 'Recruitment / Marketplace',
    platform: 'Android App + Web Application + Admin Panel',
    period: 'Sept 2025 – Present',
    url: 'https://gigtap.in/dashboard/home',
    description: 'Job marketplace designed for daily-wage, part-time, and full-time grey-collar workers such as electricians, masons, carpenters, and factory workers.',
    features: [
      'WhatsApp Login & OTP',
      'Role Validation (Jobseeker/Employer)',
      'Shramik Card Generation',
      'Gig Posting & Admin Approval',
      'Job Application Flow',
      'Real-time Notifications'
    ]
  },
  {
    name: 'Nuzul',
    domain: 'Property Management',
    platform: 'Web + Mobile',
    period: 'Apr 2024 – Apr 2025',
    url: 'https://www.nuzul.io/home',
    description: 'Complete property rental and property management system designed for owners to list apartments, manage availability, and track bookings.',
    features: [
      'Property Listing & Editing',
      'Availability Calendar & Scheduling',
      'Booking Flow (Host/Guest)',
      'Payment Gateway Integration',
      'Google Maps API Validation'
    ]
  },
  {
    name: 'Lanista',
    domain: 'Sports / Coaching',
    platform: 'Web + Mobile',
    period: 'Apr 2024 – Apr 2025',
    url: 'https://www.lanistafootball.com/',
    description: 'Sports academy management system designed for players, coaches, and training institutes to manage performance tracking and training schedules.',
    features: [
      'Role-Based Access (Player / Coach / Admin)',
      'Training Session Assignment',
      'Performance Tracking & Evaluation',
      'Attendance Management',
      'Localization & Multi-language Testing'
    ]
  },
  {
    name: 'Yumo Chat',
    domain: 'Social Networking / Dating',
    platform: 'Android + iOS',
    period: 'Apr 2024 – Apr 2025',
    url: '',
    description: 'Modern dating platform that connects users through a secure and personalized experience with matching algorithms.',
    features: [
      'User Onboarding & Profile Setup',
      'Matching Algorithm',
      'Real-time Chat & Call',
      'Privacy & Block Settings',
      'Notifications',
      'Media Uploads'
    ]
  },
  {
    name: 'Super4',
    domain: 'Fantasy Gaming / Sports',
    platform: 'Android + iOS',
    period: 'Nov 2021 – Mar 2024',
    url: '',
    description: 'Fantasy cricket gaming app where users create teams using player credits and join contests during live matches.',
    features: [
      'Team Creation & Credits Logic',
      'Player Selection Rules',
      'Contest Joining & Payments',
      'Live Match Score Syncing',
      'Leaderboard Calculations',
      'Wallet Transactions'
    ]
  }
]

export function ProjectsCard() {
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
            Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diverse portfolio across Community Collaboration, Public Records, Property Management, Sports Coaching, Social Networking, and Fantasy Gaming
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.08 }}
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8 space-y-6">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-2xl font-semibold">{project.name}</h3>
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>Visit</span>
                          </a>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{project.domain}</Badge>
                        <Badge variant="secondary" className="flex items-center gap-1">
                          {project.platform.includes('Android') || project.platform.includes('iOS') ? (
                            <Smartphone className="w-3 h-3" />
                          ) : (
                            <Globe className="w-3 h-3" />
                          )}
                          <span>{project.platform}</span>
                        </Badge>
                      </div>
                    </div>
                    <span className="text-sm text-muted-foreground">{project.period}</span>
                  </div>

                  {/* Description */}
                  <p className="text-base text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-foreground">Key Testing Areas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <Badge
                          key={feature}
                          variant="outline"
                          className="text-sm px-3 py-1"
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

        {/* Portfolio Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center pt-4"
        >
          <a
            href="https://dust-crab-bc6.notion.site/Project-Portfolio-Details-1d51fbd67a7c80468013ca1b29039f54?pvs=4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base text-primary hover:text-primary/80 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            <span>View Complete Project Portfolio</span>
          </a>
        </motion.div>
      </motion.div>
    </div>
  )
}
