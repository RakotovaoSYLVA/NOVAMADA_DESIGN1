'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export const CTABanner = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="cta" className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <motion.div
        className="max-w-4xl mx-auto text-center rounded-3xl p-12 md:p-16"
        style={{
          background: `linear-gradient(135deg, #1B3A6B 0%, #2D5A8C 100%)`,
        }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-6"
          variants={containerVariants}
        >
          Prêt à Transformer Votre Vie?
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl mx-auto"
          variants={containerVariants}
        >
          Rejoignez plus de 100 000 apprenants qui ont déjà commencé leur voyage de transformation avec NovaMada.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={containerVariants}
        >
          <Button
            className="px-8 py-6 text-lg rounded-lg font-semibold hover:shadow-lg transition-shadow text-[#1B3A6B]"
            style={{ backgroundColor: '#E8760A' }}
          >
            Commencer Maintenant
            <ArrowRight className="ml-2" size={20} />
          </Button>

          <Button
            variant="outline"
            className="px-8 py-6 text-lg rounded-lg border-2 border-white font-semibold text-white hover:bg-white/10 transition-colors"
          >
            Voir les Cours
          </Button>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          className="mt-12 flex justify-center gap-8 flex-wrap text-white text-sm"
          variants={containerVariants}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">✓</span>
            <span>100% Sécurisé</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">✓</span>
            <span>30 Jours Satisfait ou Remboursé</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">✓</span>
            <span>Support 24/7</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
