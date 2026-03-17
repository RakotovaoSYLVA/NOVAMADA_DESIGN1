'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'

export const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
    },
  }

  return (
    <section
      id="hero"
      className="min-h-screen pt-24 pb-12 md:pt-32 md:pb-20 px-4 md:px-8 flex items-center bg-gradient-to-br from-white via-white to-[#F5F5F5]"
    >
      <motion.div
        className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Left Content */}
        <motion.div className="space-y-8">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white w-fit"
            variants={badgeVariants}
          >
            <Sparkles size={16} style={{ color: '#E8760A' }} />
            <span className="text-sm font-medium text-gray-700">
              Bienvenue sur NovaMada
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants}>
            <h1
              className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
              style={{ color: '#1B3A6B' }}
            >
              Déverrouillez
              <br />
              <span style={{ color: '#E8760A' }}>Votre Potentiel</span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl"
            variants={itemVariants}
          >
            Maîtrisez vos compétences, atteignez vos objectifs et rejoignez une communauté de plus de 100 000 apprenants motivés à travers le monde.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row gap-4 pt-4" variants={itemVariants}>
            <Button
              className="px-8 py-6 text-base rounded-lg text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
              style={{ backgroundColor: '#E8760A' }}
              onClick={() => scrollToSection('#solutions')}
            >
              Commencer Maintenant
              <ArrowRight className="ml-2" size={18} />
            </Button>
            <Button
              variant="outline"
              className="px-8 py-6 text-base rounded-lg border-2 font-semibold"
              style={{
                borderColor: '#1B3A6B',
                color: '#1B3A6B',
              }}
              onClick={() => scrollToSection('#about')}
            >
              En Savoir Plus
            </Button>
          </motion.div>

          {/* Trust Stats */}
          <motion.div className="flex gap-8 md:gap-12 pt-8" variants={itemVariants}>
            {[
              { number: '100K+', label: 'Utilisateurs' },
              { number: '50+', label: 'Cours' },
              { number: '95%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col">
                <p className="text-3xl md:text-4xl font-bold" style={{ color: '#1B3A6B' }}>
                  {stat.number}
                </p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right - Visual Element */}
        <motion.div
          className="hidden md:flex items-center justify-center"
          variants={itemVariants}
        >
          <motion.div
            className="relative w-full max-w-md aspect-square"
            animate="animate"
            variants={floatVariants}
          >
            {/* Animated Background Circles */}
            <div className="absolute inset-0 rounded-3xl" style={{ backgroundColor: '#E8760A', opacity: 0.05 }} />
            <motion.div
              className="absolute top-10 right-10 w-32 h-32 rounded-2xl"
              style={{ backgroundColor: '#E8760A', opacity: 0.1 }}
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            <motion.div
              className="absolute bottom-10 left-10 w-24 h-24 rounded-xl"
              style={{ backgroundColor: '#1B3A6B', opacity: 0.05 }}
              animate={{
                rotate: -360,
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* Center Element */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="text-center"
                animate={{
                  y: [-5, 5, -5],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <motion.div
                  className="text-7xl mb-4"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  🚀
                </motion.div>
                <p className="text-sm font-semibold" style={{ color: '#1B3A6B' }}>
                  Prêt à commencer?
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
