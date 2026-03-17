'use client'

import { motion } from 'framer-motion'

const logos = [
  '🌟',
  '💡',
  '🎯',
  '🚀',
  '🏆',
  '📱',
]

export const LogoBar = () => {
  return (
    <section className="bg-white py-12 md:py-16 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-gray-600 text-sm font-semibold mb-8 uppercase tracking-widest">
          Trusted by leading companies
        </p>
        
        <motion.div
          className="flex justify-center items-center gap-12 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              className="text-4xl"
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
