import { SectionWrapper } from './_SectionWrapper'
import { HeroSection } from './HeroSection'
import { ServicesSection } from './ServicesSection'
import { AboutSection } from './AboutSection'
import { TestimonialsSection } from './TestimonialsSection'
import { PricingSection } from './PricingSection'
import { FAQSection } from './FAQSection'
import { ContactSection } from './ContactSection'
import { GallerySection } from './GallerySection'
import { StatsSection } from './StatsSection'
import { TeamSection } from './TeamSection'
import { NewsletterSection } from './NewsletterSection'
import { CTASection } from './CTASection'

function HeaderSection({ section }) {
  const content = section?.content || {}
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-heading font-bold text-primary">
          {content.logo || 'YogaStudio'}
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {(content.links || [
            { label: 'Accueil', href: '#' },
            { label: 'Services', href: '#services' },
            { label: 'A propos', href: '#about' },
            { label: 'Tarifs', href: '#pricing' },
            { label: 'Contact', href: '#contact' },
          ]).map((link, i) => (
            <a key={i} href={link.href} className="text-text-muted hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="px-5 py-2 bg-primary text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
          {content.ctaText || 'Reserver'}
        </a>
      </div>
    </header>
  )
}

function FooterSection({ section }) {
  const content = section?.content || {}
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-400">
          {content.copyright || '2024 YogaStudio. Tous droits reserves.'}
        </p>
        <div className="flex gap-6">
          {(content.links || [
            { label: 'Mentions legales', href: '#' },
            { label: 'Confidentialite', href: '#' },
          ]).map((link, i) => (
            <a key={i} href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

const sectionComponents = {
  header: HeaderSection,
  hero: HeroSection,
  services: ServicesSection,
  about: AboutSection,
  testimonials: TestimonialsSection,
  pricing: PricingSection,
  faq: FAQSection,
  contact: ContactSection,
  gallery: GallerySection,
  stats: StatsSection,
  team: TeamSection,
  newsletter: NewsletterSection,
  cta: CTASection,
  footer: FooterSection,
}

function getSectionComponent(type) {
  return sectionComponents[type] || null
}

export {
  SectionWrapper,
  HeroSection,
  ServicesSection,
  AboutSection,
  TestimonialsSection,
  PricingSection,
  FAQSection,
  ContactSection,
  GallerySection,
  StatsSection,
  TeamSection,
  NewsletterSection,
  CTASection,
  HeaderSection,
  FooterSection,
  sectionComponents,
  getSectionComponent
}
