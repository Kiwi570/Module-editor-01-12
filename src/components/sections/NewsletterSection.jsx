import { Mail } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function NewsletterSection({ section }) {
  const { content, variant } = section

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-16 px-6 bg-background">
          <div className="max-w-xl mx-auto text-center">
            {content.title && <h2 className="text-2xl font-heading font-bold text-text mb-4">{content.title}</h2>}
            <form className="flex gap-2">
              <input
                type="email"
                placeholder={content.placeholder || 'Votre email'}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
                {content.buttonText || "S'inscrire"}
              </button>
            </form>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'banner') {
    return (
      <SectionWrapper section={section}>
        <div className="py-12 px-6 bg-primary">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-white text-center md:text-left">
              {content.title && <h2 className="text-2xl font-heading font-bold mb-1">{content.title}</h2>}
              {content.subtitle && <p className="text-white/80">{content.subtitle}</p>}
            </div>
            <form className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder={content.placeholder || 'Votre email'}
                className="flex-1 md:w-64 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="px-6 py-3 bg-white text-primary rounded-xl font-medium hover:bg-gray-100 transition-colors">
                {content.buttonText || "S'inscrire"}
              </button>
            </form>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-surface">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <Mail size={28} />
          </div>
          {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
          {content.subtitle && <p className="text-text-muted mb-8">{content.subtitle}</p>}
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder={content.placeholder || 'Votre email'}
              className="flex-1 px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="px-8 py-4 bg-primary text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
              {content.buttonText || "S'inscrire"}
            </button>
          </form>
          {content.note && <p className="text-xs text-text-muted mt-4">{content.note}</p>}
        </div>
      </div>
    </SectionWrapper>
  )
}

export default NewsletterSection
