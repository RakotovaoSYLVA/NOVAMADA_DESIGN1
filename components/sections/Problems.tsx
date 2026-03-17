'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ArrowRight } from 'lucide-react'

export const Problems = () => {
  const { ref, isInView } = useScrollAnimation()

  const problems = [
    {
      icon: '🎯',
      title: 'Manque de Direction',
      description: 'Difficile de savoir par où commencer et quel chemin suivre pour atteindre vos objectifs.',
      color: '#FF6B6B',
    },
    {
      icon: '⏱️',
      title: 'Manque de Temps',
      description: 'La vie est occupée et trouver du temps pour l\'apprentissage est un défi majeur.',
      color: '#4ECDC4',
    },
    {
      icon: '💰',
      title: 'Coûts Élevés',
      description: 'La formation de qualité est souvent coûteuse et inaccessible au grand public.',
      color: '#FFD93D',
    },
    {
      icon: '🤝',
      title: 'Isolement',
      description: 'L\'apprentissage solitaire peut être démotivant sans support communautaire.',
      color: '#A8E6CF',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: 90 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, delay: 0.1, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="problems"
      className="py-16 md:py-32 px-4 md:px-8 bg-white"
      ref={ref}
    >
      <motion.div
        className="max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Header */}
        <motion.div className="text-center mb-20" variants={itemVariants}>
          <h2
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            style={{ color: '#1B3A6B' }}
          >
            Les Défis que Vous
            <br />
            <span style={{ color: '#E8760A' }}>Rencontrez</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nous comprenons les obstacles qui vous empêchent de réaliser votre potentiel. C'est pour cela que nous avons créé NovaMada.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 mb-12">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-[#E8760A] hover:shadow-2xl transition-all duration-300 overflow-hidden"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Accent Top Bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ backgroundColor: problem.color }}
              />

              {/* Icon Container with Background */}
              <motion.div
                className="relative inline-flex items-center justify-center w-16 h-16 rounded-xl mb-5 group-hover:shadow-lg transition-all duration-300"
                style={{ backgroundColor: problem.color, opacity: 0.15 }}
                variants={iconVariants}
              >
                <span className="text-4xl">{problem.icon}</span>
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-5">
                {problem.description}
              </p>

              {/* Learn More Link */}
              <motion.div
                className="inline-flex items-center gap-2 font-semibold group/link cursor-pointer"
                style={{ color: '#E8760A' }}
                whileHover={{ x: 5 }}
              >
                <span className="text-sm">Voir la solution</span>
                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          className="text-center"
          variants={itemVariants}
        >
          <p className="text-gray-600 text-lg mb-6">
            Tous ces problèmes ont une solution sur NovaMada
          </p>
          <div
            className="inline-block px-6 py-3 rounded-full font-semibold text-white"
            style={{ backgroundColor: '#E8760A' }}
          >
            ✓ Découvrez nos solutions →
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
