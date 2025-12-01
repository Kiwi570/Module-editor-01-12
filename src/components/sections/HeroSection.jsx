import { ChevronDown } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function HeroSection({ section }) {
  const { content, variant, styles } = section
  const height = styles?.height || '100vh'
  const overlayOpacity = styles?.overlayOpacity || 40

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="flex items-center justify-center bg-background" style={{ minHeight: '80vh' }}>
          <div className="max-w-3xl mx-auto px-6 text-center">
            {content.subtitle && (
              <p className="text-sm uppercase tracking-widest text-primary mb-4">{content.subtitle}</p>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text mb-6">{content.title}</h1>
            {content.description && (
              <p className="text-lg text-text-muted mb-8">{content.description}</p>
            )}
            {content.buttonText && (
              <a href={content.buttonLink || '#'} className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all">
                {content.buttonText}
              </a>
            )}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'split') {
    return (
      <SectionWrapper section={section}>
        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ minHeight: height }}>
          <div className="flex items-center justify-center p-8 lg:p-16 bg-background">
            <div className="max-w-lg">
              {content.subtitle && (
                <p className="text-sm uppercase tracking-widest text-primary mb-4">{content.subtitle}</p>
              )}
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-text mb-6">{content.title}</h1>
              {content.description && (
                <p className="text-lg text-text-muted mb-8">{content.description}</p>
              )}
              {content.buttonText && (
                <a href={content.buttonLink || '#'} className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition-all">
                  {content.buttonText}
                </a>
              )}
            </div>
          </div>
          <div
            className="bg-cover bg-center min-h-[50vh] lg:min-h-0"
            style={{ backgroundImage: content.backgroundImage ? `url(${content.backgroundImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          />
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'bold') {
    return (
      <SectionWrapper section={section}>
        <div
          className="relative flex items-center justify-center bg-cover bg-center"
          style={{ minHeight: height, backgroundImage: content.backgroundImage ? `url(${content.backgroundImage})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
        >
          <div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity / 100 }} />
          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-8 leading-none">{content.title}</h1>
            {content.buttonText && (
              <a href={content.buttonLink || '#'} className="inline-flex items-center gap-2 border-2 border-white text-white px-10 py-5 text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all">
                {content.buttonText}
              </a>
            )}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div
        className="relative flex items-center justify-center bg-cover bg-center"
        style={{ minHeight: height, backgroundImage: content.backgroundImage ? `url(${content.backgroundImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
      >
        <div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity / 100 }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-white text-center">
          {content.subtitle && (
            <p className="text-sm md:text-base uppercase tracking-widest text-white/80 mb-4 font-medium">{content.subtitle}</p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">{content.title}</h1>
          {content.description && (
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">{content.description}</p>
          )}
          {content.buttonText && (
            <a href={content.buttonLink || '#'} className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all hover:scale-105">
              {content.buttonText}
            </a>
          )}
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <ChevronDown size={32} />
        </div>
      </div>
    </SectionWrapper>
  )
}

export default HeroSection
