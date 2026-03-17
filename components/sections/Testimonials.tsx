'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useCarousel } from '@/hooks/useCarousel'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

export const Testimonials = () => {
  const { ref, isInView } = useScrollAnimation()
  const { emblaRef, emblaApi, selectedIndex } = useCarousel({
    autoplay: true,
    autoplayInterval: 6000,
  })

  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Développeuse Web',
      content: 'NovaMada m\'a transformée. J\'ai appris plus en 3 mois qu\'en 2 ans auparavant. Merci!',
      avatar: '👩‍💻',
      rating: 5,
    },
    {
      name: 'Jean Martin',
      role: 'Entrepreneur',
      content: 'La communauté ici est incroyable. J\'ai trouvé mes futurs associés grâce à NovaMada.',
      avatar: '👨‍💼',
      rating: 5,
    },
    {
      name: 'Sophie Laurent',
      role: 'Manager',
      content: 'Les cours sont bien structurés et faciles à suivre. Je recommande vivement!',
      avatar: '👩‍🎓',
      rating: 5,
    },
    {
      name: 'Thomas Dupont',
      role: 'Freelancer',
      content: 'Avec NovaMada, j\'ai doublé mes revenus en 6 mois. Investissement rentable!',
      avatar: '👨‍💻',
      rating: 5,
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

  const onPrevClick = () => {
    if (emblaApi) emblaApi.scrollPrev()
  }

  const onNextClick = () => {
    if (emblaApi) emblaApi.scrollNext()
  }

  return (
    <section
      id="testimonials"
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
            Ce que Disent nos Utilisateurs
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des milliers d\'utilisateurs satisfaits nous font confiance pour leur développement personnel.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="overflow-hidden rounded-2xl" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="min-w-full md:min-w-1/2 lg:min-w-1/3 px-4">
                <motion.div
                  className="p-8 rounded-2xl bg-gradient-to-br border-2 border-gray-100 h-full"
                  style={{
                    backgroundImage: `linear-gradient(135deg, rgba(232, 118, 10, 0.05) 0%, rgba(27, 58, 107, 0.05) 100%)`,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        style={{ fill: '#E8760A', color: '#E8760A' }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{testimonial.avatar}</div>
                    <div>
                      <p className="font-bold" style={{ color: '#1B3A6B' }}>
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={onPrevClick}
            className="p-3 rounded-full border-2 border-gray-200 hover:border-[#E8760A] transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} style={{ color: '#1B3A6B' }} />
          </button>

          {/* Indicators */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor:
                    index === selectedIndex ? '#E8760A' : '#E0E0E0',
                }}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>

          <button
            onClick={onNextClick}
            className="p-3 rounded-full border-2 border-gray-200 hover:border-[#E8760A] transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} style={{ color: '#1B3A6B' }} />
          </button>
        </div>
      </motion.div>
    </section>
  )
}
