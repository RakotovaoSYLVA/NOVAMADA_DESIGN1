'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ArrowRight } from 'lucide-react'

export const HowItWorks = () => {
  const { ref, isInView } = useScrollAnimation()

  const steps = [
    {
      number: '01',
      title: 'Créez Votre Compte',
      description: 'Inscrivez-vous en quelques secondes et commencez votre voyage d\'apprentissage.',
    },
    {
      number: '02',
      title: 'Explorez les Cours',
      description: 'Parcourez notre bibliothèque de 50+ cours dans diverses catégories.',
    },
    {
      number: '03',
      title: 'Apprenez à Votre Rythme',
      description: 'Suivez le contenu structuré avec vidéos, exercices et ressources.',
    },
    {
      number: '04',
      title: 'Obtenez une Certification',
      description: 'Complétez le cours et recevez une certification reconnue.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="how-it-works"
      className="py-16 md:py-24 px-4 md:px-8"
      style={{ backgroundColor: '#F5F5F5' }}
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
            Comment ça Marche
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quatre étapes simples pour commencer votre transformation personnelle.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-4 md:gap-6">
          {steps.map((step, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="relative">
                {/* Step Card */}
                <div className="p-8 rounded-2xl bg-white border-2 border-gray-100 hover:border-[#E8760A] transition-colors h-full">
                  <div
                    className="text-4xl font-bold mb-4"
                    style={{ color: '#E8760A' }}
                  >
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: '#1B3A6B' }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>

                {/* Arrow between steps (hidden on mobile) */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                    <ArrowRight
                      size={24}
                      style={{ color: '#E8760A' }}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
