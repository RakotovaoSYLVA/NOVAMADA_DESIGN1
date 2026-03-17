'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useMotionValue, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'

export const Stats = () => {
  const { ref, isInView } = useScrollAnimation()

  const stats = [
    { value: 100000, label: 'Utilisateurs Actifs', suffix: '+' },
    { value: 50, label: 'Cours Disponibles', suffix: '+' },
    { value: 95, label: 'Taux de Satisfaction', suffix: '%' },
    { value: 150, label: 'Pays Représentés', suffix: '+' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="stats"
      className="py-16 md:py-24 px-4 md:px-8 bg-white"
      ref={ref}
    >
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#1B3A6B' }}
          >
            Notre Impact
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Les chiffres parleront d'eux-mêmes sur l'impact et la portée de NovaMada.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-8 rounded-2xl border-2 border-gray-100 hover:border-[#E8760A] transition-colors"
              variants={itemVariants}
              whileHover={{ translateY: -5 }}
            >
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                isInView={isInView}
              />
              <p className="text-gray-600 mt-3">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

function StatCounter({
  value,
  suffix,
  isInView,
}: {
  value: number
  suffix: string
  isInView: boolean
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView) return

    const startTime = Date.now()
    const duration = 2000

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const current = Math.floor(value * progress)

      setDisplayValue(current)

      if (progress === 1) {
        clearInterval(timer)
      }
    }, 30)

    return () => clearInterval(timer)
  }, [isInView, value])

  return (
    <div>
      <p className="text-4xl md:text-5xl font-bold" style={{ color: '#E8760A' }}>
        {displayValue.toLocaleString()}{suffix}
      </p>
    </div>
  )
}
