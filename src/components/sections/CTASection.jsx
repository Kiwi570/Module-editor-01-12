import { ArrowRight } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function CTASection({ section }) {
  const { content, variant } = section
  const title = content?.title
  const subtitle = content?.subtitle
  const buttonText = content?.buttonText || 'Commencer'
  const buttonLink = content?.buttonLink || '#contact'
  const secondaryText = content?.secondaryButtonText
  const secondaryLink = content?.secondaryButtonLink || '#'

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-16 px-6 bg-background">
          <div className="max-w-2xl mx-auto text-center">
            {title && <h2 className="text-2xl md:text-3xl font-heading font-bold text-text mb-6">{title}</h2>}
            <a href={buttonLink} className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
              <span>{buttonText}</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'banner') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-primary">
          <div className="max-w-4xl mx-auto text-center text-white">
            {title && <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{title}</h2>}
            {subtitle && <p className="text-white/80 mb-8 text-lg">{subtitle}</p>}
            <a href={buttonLink} className="inline-block px-8 py-4 bg-white text-primary rounded-full font-medium hover:bg-gray-100 transition-colors">{buttonText}</a>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'split') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-surface">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              {title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-2">{title}</h2>}
              {subtitle && <p className="text-text-muted">{subtitle}</p>}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={buttonLink} className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:opacity-90 transition-opacity text-center">{buttonText}</a>
              {secondaryText && <a href={secondaryLink} className="px-8 py-4 border-2 border-text text-text rounded-full font-medium hover:bg-text hover:text-white transition-all text-center">{secondaryText}</a>}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          {title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{title}</h2>}
          {subtitle && <p className="text-text-muted mb-8 text-lg">{subtitle}</p>}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={buttonLink} className="px-8 py-4 bg-primary text-white rounded-full font-medium hover:opacity-90 transition-opacity">{buttonText}</a>
            {secondaryText && <a href={secondaryLink} className="px-8 py-4 border-2 border-gray-300 text-text rounded-full font-medium hover:border-text transition-colors">{secondaryText}</a>}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default CTASection
