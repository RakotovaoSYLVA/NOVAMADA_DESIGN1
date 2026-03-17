'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const FAQ = () => {
  const { ref, isInView } = useScrollAnimation()

  const faqs = [
    {
      question: 'Est-ce que je peux essayer gratuitement?',
      answer: 'Oui! Tous les utilisateurs peuvent accéder à 5 cours gratuits pour tester la plateforme avant de passer à un plan payant.',
    },
    {
      question: 'Comment fonctionne l\'abonnement mensuel?',
      answer: 'Vous pouvez vous abonner mois par mois sans engagement. Vous pouvez annuler à tout moment avant votre date de renouvellement.',
    },
    {
      question: 'Les certificats sont-ils reconnus?',
      answer: 'Oui, nos certificats sont reconnus par l\'industrie et peuvent être ajoutés à votre profil LinkedIn.',
    },
    {
      question: 'Puis-je télécharger les cours?',
      answer: 'Les téléchargements sont disponibles pour les utilisateurs du plan Pro et Entreprise.',
    },
    {
      question: 'Quelle est la politique d\'annulation?',
      answer: 'Nous offrons une garantie 30 jours satisfait ou remboursé pour tous les plans payants.',
    },
    {
      question: 'Comment puis-je obtenir du support?',
      answer: 'Vous pouvez nous contacter par email, chat en direct ou via notre communauté. Le support prioritaire est disponible pour les plans Pro.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section
      id="faq"
      className="py-16 md:py-24 px-4 md:px-8"
      style={{ backgroundColor: '#F5F5F5' }}
      ref={ref}
    >
      <motion.div
        className="max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="text-center mb-12" variants={itemVariants}>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#1B3A6B' }}
          >
            Questions Fréquemment Posées
          </h2>
          <p className="text-lg text-gray-600">
            Trouvez les réponses aux questions courantes sur NovaMada.
          </p>
        </motion.div>

        <motion.div variants={containerVariants}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="px-6 py-2 bg-white rounded-xl border-2 border-gray-100 hover:border-[#E8760A] transition-colors"
                >
                  <AccordionTrigger
                    className="text-left font-semibold hover:no-underline"
                    style={{ color: '#1B3A6B' }}
                  >
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 mt-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </motion.div>
    </section>
  )
}
