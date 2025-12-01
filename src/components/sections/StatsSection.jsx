import * as Icons from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function StatsSection({ section }) {
  const { content, items, variant, styles } = section

  if (variant === 'cards') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {items.map((item) => {
                const IconComponent = Icons[item.icon] || Icons.Star
                return (
                  <div key={item.id} className="bg-white p-6 rounded-2xl shadow-lg text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <IconComponent size={24} />
                    </div>
                    <p className="text-3xl font-bold text-text mb-1">{item.value}</p>
                    <p className="text-sm text-text-muted">{item.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'banner') {
    return (
      <SectionWrapper section={section}>
        <div className="py-16 px-6 bg-primary">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
              {items.map((item) => (
                <div key={item.id}>
                  <p className="text-4xl md:text-5xl font-bold mb-2">{item.value}</p>
                  <p className="text-white/80">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-4xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="flex flex-wrap justify-center gap-12 md:gap-20">
              {items.map((item) => (
                <div key={item.id} className="text-center">
                  <p className="text-4xl md:text-5xl font-bold text-primary mb-1">{item.value}</p>
                  <p className="text-text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {items.map((item) => (
              <div key={item.id}>
                <p className="text-4xl md:text-5xl font-bold text-text mb-2">{item.value}</p>
                <p className="text-text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default StatsSection
