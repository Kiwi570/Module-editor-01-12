import { SectionWrapper } from './_SectionWrapper'

export function AboutSection({ section }) {
  const { content, variant, styles } = section

  if (variant === 'imageRight') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
              {content.name && <p className="text-xl text-primary font-medium mb-6">{content.name}</p>}
              {content.description && <p className="text-text-muted leading-relaxed whitespace-pre-line">{content.description}</p>}
            </div>
            <div className="relative">
              {content.image && (
                <img src={content.image} alt={content.name || 'About'} className="w-full h-96 object-cover rounded-2xl shadow-xl" />
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'centered') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-3xl mx-auto text-center">
            {content.image && (
              <img src={content.image} alt={content.name || 'About'} className="w-40 h-40 object-cover rounded-full mx-auto mb-8 shadow-xl" />
            )}
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
            {content.name && <p className="text-xl text-primary font-medium mb-6">{content.name}</p>}
            {content.description && <p className="text-text-muted leading-relaxed">{content.description}</p>}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-3xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
            {content.name && <p className="text-xl text-primary font-medium mb-6">{content.name}</p>}
            {content.description && <p className="text-text-muted leading-relaxed whitespace-pre-line">{content.description}</p>}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            {content.image && (
              <img src={content.image} alt={content.name || 'About'} className="w-full h-96 object-cover rounded-2xl shadow-xl" />
            )}
          </div>
          <div className="order-1 lg:order-2">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
            {content.name && <p className="text-xl text-primary font-medium mb-6">{content.name}</p>}
            {content.description && <p className="text-text-muted leading-relaxed whitespace-pre-line">{content.description}</p>}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default AboutSection
