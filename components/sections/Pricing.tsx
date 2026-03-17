'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Button } from '@/components/ui/button'
import { CheckCircle } from 'lucide-react'

export const Pricing = () => {
  const { ref, isInView } = useScrollAnimation()

  const plans = [
    {
      name: 'Débutant',
      price: 'Gratuit',
      description: 'Parfait pour commencer',
      features: [
        'Accès à 5 cours',
        'Communauté en ligne',
        'Support par email',
        'Certificat de participation',
      ],
      highlight: false,
    },
    {
      name: 'Pro',
      price: '29€',
      period: '/mois',
      description: 'Pour les apprenants sérieux',
      features: [
        'Accès illimité aux cours',
        'Vidéos téléchargeables',
        'Support prioritaire',
        'Mentorat personnalisé',
        'Certificats officiels',
        'Accès à la communauté privée',
      ],
      highlight: true,
    },
    {
      name: 'Entreprise',
      price: 'Sur Devis',
      description: 'Pour les grandes organisations',
      features: [
        'Tous les avantages Pro',
        'Formation personnalisée',
        'Support dédiée 24/7',
        'Analytics avancées',
        'API d\'intégration',
        'Contrats SLA',
      ],
      highlight: false,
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
      id="pricing"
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
            Tarification Simple & Transparente
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins et commencez à apprendre aujourd'hui.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`rounded-2xl p-8 border-2 transition-all ${
                plan.highlight
                  ? 'border-[#E8760A] shadow-lg scale-105 md:scale-100'
                  : 'border-gray-200'
              }`}
              style={{
                backgroundColor: plan.highlight ? '#FFF8F0' : 'white',
              }}
              variants={itemVariants}
              whileHover={{ translateY: -10 }}
            >
              {plan.highlight && (
                <div
                  className="text-xs font-bold uppercase tracking-widest mb-4 inline-block px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: '#E8760A' }}
                >
                  Populaire
                </div>
              )}

              <h3
                className="text-2xl font-bold mb-2"
                style={{ color: '#1B3A6B' }}
              >
                {plan.name}
              </h3>
              <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold" style={{ color: '#E8760A' }}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                )}
              </div>

              <Button
                className="w-full mb-8 py-6 rounded-lg font-semibold text-white"
                style={{
                  backgroundColor: plan.highlight ? '#E8760A' : '#1B3A6B',
                }}
              >
                Commencer
              </Button>

              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <CheckCircle
                      size={20}
                      style={{ color: '#E8760A', flexShrink: 0 }}
                      className="mt-0.5"
                    />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
