'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const navItems = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À Propos', href: '#about' },
  { label: 'Problèmes', href: '#problems' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Tarification', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (href: string) => {
    setIsOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold" style={{ color: '#1B3A6B' }}>
          Nova
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href)}
              className="text-gray-700 hover:text-[#1B3A6B] transition-colors text-sm font-medium"
            >
              {item.label}
            </button>
          ))}
          <Button
            className="rounded-lg px-6 text-white"
            style={{ backgroundColor: '#E8760A' }}
            onClick={() => scrollToSection('#cta')}
          >
            Commencer
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? (
            <X size={24} color="#1B3A6B" />
          ) : (
            <Menu size={24} color="#1B3A6B" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-[#1B3A6B] transition-colors text-sm font-medium text-left"
              >
                {item.label}
              </button>
            ))}
            <Button
              className="w-full rounded-lg text-white"
              style={{ backgroundColor: '#E8760A' }}
              onClick={() => scrollToSection('#cta')}
            >
              Commencer
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
