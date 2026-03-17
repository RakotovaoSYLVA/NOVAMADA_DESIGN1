import { useMotionValue, useTransform } from 'framer-motion'
import { useEffect } from 'react'

interface UseCounterProps {
  from: number
  to: number
  duration?: number
  isInView: boolean
}

export const useCounter = ({
  from,
  to,
  duration = 2,
  isInView,
}: UseCounterProps) => {
  const count = useMotionValue(from)
  const rounded = useTransform(count, Math.round)

  useEffect(() => {
    if (!isInView) return

    let animationFrame: ReturnType<typeof requestAnimationFrame>
    const startTime = Date.now()

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const value = from + (to - from) * progress

      count.set(value)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, from, to, duration, count])

  return rounded
}
