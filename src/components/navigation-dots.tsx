'use client'

import { motion } from 'framer-motion'

interface NavigationDotsProps {
  totalCards: number
  activeCard: number
  onNavigate: (index: number) => void
}

export function NavigationDots({ totalCards, activeCard, onNavigate }: NavigationDotsProps) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {Array.from({ length: totalCards }).map((_, index) => (
        <button
          key={index}
          onClick={() => onNavigate(index)}
          className="group relative flex items-center justify-center"
          aria-label={`Navigate to section ${index + 1}`}
        >
          {/* Dot */}
          <motion.div
            className="w-2 h-2 rounded-full bg-muted-foreground/50 group-hover:bg-muted-foreground transition-colors"
            animate={{
              scale: index === activeCard ? 1.5 : 1,
              backgroundColor: index === activeCard ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground) / 0.5)'
            }}
            transition={{ duration: 0.2 }}
          />
        </button>
      ))}
    </div>
  )
}
