'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

interface UseCardScrollProps {
  totalCards: number
  threshold?: number
}

interface UseCardScrollReturn {
  activeCard: number
  isScrolling: boolean
  scrollToCard: (index: number) => void
}

/**
 * Custom hook that maps vertical scroll to horizontal card sliding.
 * Creates a deck-of-cards presentation effect where vertical scroll
 * transitions between full-width cards.
 */
export function useCardScroll({
  totalCards,
  threshold = 50
}: UseCardScrollProps): UseCardScrollReturn {
  const [activeCard, setActiveCard] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const isProgrammaticScroll = useRef(false)

  const handleScroll = useCallback(() => {
    // Skip if we're in the middle of a programmatic scroll
    if (isProgrammaticScroll.current) {
      return
    }

    const currentScrollY = window.scrollY
    const windowHeight = window.innerHeight
    const currentCardIndex = Math.round(currentScrollY / windowHeight)

    // Update active card based on scroll position
    if (currentCardIndex !== activeCard && currentCardIndex >= 0 && currentCardIndex < totalCards) {
      setActiveCard(currentCardIndex)
    }
  }, [activeCard, totalCards])

  const handleWheel = useCallback((e: WheelEvent) => {
    // Skip if we're in the middle of a programmatic scroll
    if (isProgrammaticScroll.current || isScrolling) {
      e.preventDefault()
      return
    }

    const scrollDelta = e.deltaY
    const windowHeight = window.innerHeight

    // Determine scroll direction
    const isScrollingDown = scrollDelta > 0
    const isScrollingUp = scrollDelta < 0

    // Only trigger if scroll threshold is met
    if (Math.abs(scrollDelta) < threshold) {
      return
    }

    e.preventDefault()

    setActiveCard((prev) => {
      let nextCard = prev

      if (isScrollingDown && prev < totalCards - 1) {
        nextCard = prev + 1
      } else if (isScrollingUp && prev > 0) {
        nextCard = prev - 1
      }

      // Only update if card actually changed
      if (nextCard !== prev) {
        // Mark as programmatic scroll
        isProgrammaticScroll.current = true
        setIsScrolling(true)

        // Smooth scroll to the card's vertical position
        window.scrollTo({
          top: nextCard * windowHeight,
          behavior: 'smooth'
        })

        // Reset programmatic scroll flag after animation
        setTimeout(() => {
          isProgrammaticScroll.current = false
          setIsScrolling(false)
        }, 600)
      }

      return nextCard
    })
  }, [isScrolling, threshold, totalCards])

  useEffect(() => {
    // Set initial scroll position
    window.scrollTo(0, 0)

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Touch events for mobile
    let touchStartY = 0
    let touchEndY = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.changedTouches[0].screenY
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndY = e.changedTouches[0].screenY
      handleSwipe()
    }

    const handleSwipe = () => {
      const swipeThreshold = 50
      const diff = touchStartY - touchEndY

      if (Math.abs(diff) > swipeThreshold) {
        const isSwipeDown = diff < 0
        const isSwipeUp = diff > 0

        setActiveCard((prev) => {
          let nextCard = prev

          if (isSwipeUp && prev < totalCards - 1) {
            nextCard = prev + 1
          } else if (isSwipeDown && prev > 0) {
            nextCard = prev - 1
          }

          if (nextCard !== prev) {
            window.scrollTo({
              top: nextCard * window.innerHeight,
              behavior: 'smooth'
            })
          }

          return nextCard
        })
      }
    }

    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleWheel, handleScroll, totalCards])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        setActiveCard((prev) => {
          if (prev < totalCards - 1) {
            const nextCard = prev + 1
            window.scrollTo({
              top: nextCard * window.innerHeight,
              behavior: 'smooth'
            })
            return nextCard
          }
          return prev
        })
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        setActiveCard((prev) => {
          if (prev > 0) {
            const nextCard = prev - 1
            window.scrollTo({
              top: nextCard * window.innerHeight,
              behavior: 'smooth'
            })
            return nextCard
          }
          return prev
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [totalCards])

  const scrollToCard = useCallback((index: number) => {
    if (index >= 0 && index < totalCards) {
      setActiveCard(index)
      window.scrollTo({
        top: index * window.innerHeight,
        behavior: 'smooth'
      })
    }
  }, [totalCards])

  return {
    activeCard,
    isScrolling,
    scrollToCard
  }
}
