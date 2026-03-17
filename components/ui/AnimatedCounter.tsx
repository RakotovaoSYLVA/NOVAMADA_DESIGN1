'use client'

import { motion } from 'framer-motion'

interface AnimatedCounterProps {
  from: number
  to: number
  duration?: number
  isInView: boolean
  suffix?: string
  decimals?: number
}

export const AnimatedCounter = ({
  from,
  to,
  duration = 2,
  isInView,
  suffix = '',
  decimals = 0,
}: AnimatedCounterProps) => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {isInView ? (
        <CountUp
          from={from}
          to={to}
          duration={duration}
          decimals={decimals}
          suffix={suffix}
        />
      ) : (
        <>{from}{suffix}</>
      )}
    </motion.span>
  )
}

function CountUp({
  from,
  to,
  duration,
  decimals,
  suffix,
}: Omit<AnimatedCounterProps, 'isInView'> & { suffix: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <CountUpInner
        from={from}
        to={to}
        duration={duration}
        decimals={decimals}
        suffix={suffix}
      />
    </motion.span>
  )
}

function CountUpInner({
  from,
  to,
  duration = 2,
  decimals = 0,
  suffix = '',
}: Omit<AnimatedCounterProps, 'isInView'> & { suffix: string }) {
  const [value, setValue] = React.useState(from)

  React.useEffect(() => {
    const startTime = Date.now()

    const timer = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const currentValue = from + (to - from) * progress

      setValue(parseFloat(currentValue.toFixed(decimals)))

      if (progress === 1) {
        clearInterval(timer)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [from, to, duration, decimals])

  return (
    <>
      {value}{suffix}
    </>
  )
}

import React from 'react'
