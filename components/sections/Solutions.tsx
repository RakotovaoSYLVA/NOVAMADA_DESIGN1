'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { CheckCircle } from 'lucide-react'

export const Solutions = () => {
  const { ref, isInView } = useScrollAnimation()

  const solutions = [
    {
      title: 'Parcours Structurés',
      features: [
        'Roadmaps claires et détaillées',
        'Étapes progressives et logiques',
        'Accompagnement d\'un mentor',
      ],
    },
    {
      title: 'Apprentissage Flexible',
      features: [
        'Apprenez à votre rythme',
        'Accès 24/7 aux ressources',
        'Téléchargez pour hors ligne',
      ],
    },
    {
      title: 'Tarification Accessible',
      features: [
        'Plans abordables pour tous',
        'Essai gratuit inclus',
        'Garantie 30 jours',
      ],
    },
    {
      title: 'Communauté Engagée',
      features: [
        'Forums et discussions actifs',
        'Groupes d\'études collaboratifs',
        'Événements réseau réguliers',
      ],
    },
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="solutions"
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
            Nos Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            NovaMada offre une plateforme complète pour transformer votre apprentissage.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className="p-8 rounded-2xl bg-gradient-to-br border-2 border-gray-100 hover:border-[#E8760A] transition-colors"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(232, 118, 10, 0.05) 0%, rgba(27, 58, 107, 0.05) 100%)`,
              }}
              variants={itemVariants}
              whileHover={{ translateY: -8 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: '#E8760A' }}
              >
                <CheckCircle size={24} color="white" />
              </div>
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#1B3A6B' }}>
                {solution.title}
              </h3>
              <ul className="space-y-3">
                {solution.features.map((feature, idx) => (
                  <li key={idx} className="flex gap-3 items-center">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: '#E8760A' }}
                    ></span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
