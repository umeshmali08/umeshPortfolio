'use client'

import { motion, MotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface PortfolioCardProps {
  index: number
  activeCard: number
  totalCards: number
  children: ReactNode
  className?: string
}

/**
 * Full-screen portfolio card with horizontal slide animation.
 * When active: centered with full opacity
 * When previous: slides to the left
 * When next: slides to the right
 */
export function PortfolioCard({
  index,
  activeCard,
  totalCards,
  children,
  className = ''
}: PortfolioCardProps) {
  const isActive = index === activeCard
  const isPrevious = index < activeCard
  const isNext = index > activeCard

  // Calculate distance from active card for parallax effect
  const distance = Math.abs(index - activeCard)
  const scale = isActive ? 1 : 0.95
  const opacity = isActive ? 1 : distance > 1 ? 0 : 0.3

  // Determine position based on card relation to active card
  let xPosition = '0%'
  let zIndex = 10

  if (isActive) {
    xPosition = '0%'
    zIndex = 10
  } else if (isPrevious) {
    // Previous cards slide to the left
    xPosition = '-100%'
    zIndex = 10 - distance
  } else if (isNext) {
    // Next cards slide to the right
    xPosition = '100%'
    zIndex = 10 - distance
  }

  return (
    <motion.div
      className={`fixed inset-0 w-full h-screen flex items-center justify-center bg-background ${className}`}
      initial={{
        x: index > 0 ? '100%' : '0%',
        opacity: index === 0 ? 1 : 0.3
      }}
      animate={{
        x: xPosition,
        scale,
        opacity,
        zIndex
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 30,
        opacity: { duration: 0.4 }
      }}
      style={{
        zIndex
      }}
    >
      {children}
    </motion.div>
  )
}
