import { Check } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function PricingSection({ section }) {
  const { content, items, variant } = section

  const getButtonClass = (highlighted) => {
    if (highlighted) {
      return 'bg-primary text-white hover:opacity-90'
    }
    return 'bg-gray-100 text-text hover:bg-gray-200'
  }

  if (variant === 'simple') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-3xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-6 bg-white rounded-xl shadow-sm">
                  <div>
                    <h3 className="font-semibold text-text">{item.name}</h3>
                    {item.description && <p className="text-sm text-text-muted">{item.description}</p>}
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary">{item.price}€</span>
                    {item.period && <span className="text-text-muted text-sm">/{item.period}</span>}
                  </div>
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
          <div className="max-w-4xl mx-auto text-center">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12">{content.title}</h2>}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {items.map((item) => (
                <div key={item.id}>
                  <h3 className="font-semibold text-text mb-2">{item.name}</h3>
                  <p className="text-4xl font-bold text-primary mb-2">{item.price}€</p>
                  {item.period && <p className="text-text-muted text-sm">/{item.period}</p>}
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
          {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 text-center">{content.title}</h2>}
          {content.subtitle && <p className="text-text-muted text-center mb-12">{content.subtitle}</p>}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item) => {
              const cardClass = item.highlighted ? 'ring-2 ring-primary scale-105' : ''
              return (
                <div key={item.id} className={"relative bg-white p-8 rounded-2xl shadow-lg " + cardClass}>
                  {item.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">Populaire</div>
                  )}
                  <h3 className="text-xl font-bold text-text mb-2">{item.name}</h3>
                  {item.description && <p className="text-sm text-text-muted mb-4">{item.description}</p>}
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-text">{item.price}€</span>
                    {item.period && <span className="text-text-muted">/{item.period}</span>}
                  </div>
                  {item.features && (
                    <ul className="space-y-3 mb-8">
                      {item.features.split('\n').map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-text-muted">
                          <Check size={16} className="text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a href="#contact" className={"block text-center py-3 px-6 rounded-full font-medium transition-all " + getButtonClass(item.highlighted)}>
                    {item.buttonText || 'Choisir'}
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default PricingSection