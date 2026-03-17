'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { CheckCircle2 } from 'lucide-react'

export const About = () => {
  const { ref, isInView } = useScrollAnimation()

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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const features = [
    {
      icon: '📚',
      title: 'Apprentissage Personnalisé',
      description: 'Des parcours adaptés à votre rythme et vos objectifs individuels.',
    },
    {
      icon: '🌟',
      title: 'Expertise Mondiale',
      description: 'Apprenez auprès des meilleurs experts dans leurs domaines.',
    },
    {
      icon: '👥',
      title: 'Communauté Active',
      description: 'Connectez-vous avec des milliers d\'apprenants partageant les mêmes idées.',
    },
    {
      icon: '🏆',
      title: 'Certifications',
      description: 'Obtenez des certifications reconnues pour valoriser votre profil.',
    },
  ]

  return (
    <section
      id="about"
      className="py-16 md:py-32 px-4 md:px-8 bg-gradient-to-b from-white to-[#F5F5F5]"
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
            Pourquoi Choisir
            <br />
            <span style={{ color: '#E8760A' }}>NovaMada?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nous combinons technologie moderne, expertise de classe mondiale et une communauté dynamique pour vous aider à réussir vos objectifs.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative p-8 rounded-2xl border border-gray-200 bg-white hover:border-[#E8760A] hover:shadow-xl transition-all duration-300"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Background Gradient on Hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-5 transition-opacity duration-300" style={{ backgroundColor: '#E8760A' }} />

              {/* Icon */}
              <motion.div
                className="text-5xl mb-5"
                variants={iconVariants}
              >
                {feature.icon}
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-5">
                  {feature.description}
                </p>

                {/* Check Mark */}
                <motion.div
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle2 size={18} style={{ color: '#E8760A' }} />
                  <span className="text-sm font-semibold" style={{ color: '#E8760A' }}>
                    Inclus dans tous les plans
                  </span>
                </motion.div>
              </div>

              {/* Border Accent */}
              <div
                className="absolute bottom-0 left-0 h-1 w-0 rounded-full group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: '#E8760A' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Text */}
        <motion.div
          className="text-center mt-16"
          variants={itemVariants}
        >
          <p className="text-gray-600 text-lg">
            Rejoignez une communauté de learners motivés{' '}
            <span style={{ color: '#E8760A' }} className="font-semibold">
              et transformez votre avenir
            </span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
