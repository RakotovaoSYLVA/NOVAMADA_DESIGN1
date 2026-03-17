'use client'

import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react'

const footerSections = [
  {
    title: 'Produit',
    links: [
      { label: 'Fonctionnalités', href: '#' },
      { label: 'Tarification', href: '#pricing' },
      { label: 'Applications', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Ressources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Guide', href: '#' },
      { label: 'Support', href: '#' },
      { label: 'Tutoriels', href: '#' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À Propos', href: '#about' },
      { label: 'Carrières', href: '#' },
      { label: 'Presse', href: '#' },
      { label: 'Contactez-nous', href: '#' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { label: 'Confidentialité', href: '#' },
      { label: 'Conditions', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Licence', href: '#' },
    ],
  },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
]

export const Footer = () => {
  return (
    <footer className="bg-[#1B3A6B] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Nova</h3>
            <p className="text-gray-300 text-sm">
              Transformez votre potentiel en réalité avec NovaMada.
            </p>
          </div>

          {/* Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-gray-400 text-sm">
            <p>
              © {new Date().getFullYear()} NovaMada. Tous les droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
