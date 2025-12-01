import { Star } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function TestimonialsSection({ section }) {
  const { content, items, variant, styles } = section
  const columns = styles?.columns || '3'

  const gridCols = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  }

  if (variant === 'large') {
    const item = items[0]
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-surface">
          <div className="max-w-4xl mx-auto text-center">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12">{content.title}</h2>}
            {item && (
              <div>
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-2xl md:text-3xl font-heading text-text mb-8 italic">"{item.content}"</blockquote>
                {item.avatar && <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full mx-auto mb-4 object-cover" />}
                <p className="font-semibold text-text">{item.name}</p>
                {item.role && <p className="text-sm text-text-muted">{item.role}</p>}
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className={`grid gap-8 ${gridCols[columns]}`}>
              {items.map((item) => (
                <div key={item.id} className="text-center">
                  <blockquote className="text-text-muted mb-4 italic">"{item.content}"</blockquote>
                  <p className="font-semibold text-text">{item.name}</p>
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
          <div className={`grid gap-6 ${gridCols[columns]}`}>
            {items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(parseInt(item.rating) || 5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-text-muted mb-6">"{item.content}"</blockquote>
                <div className="flex items-center gap-3">
                  {item.avatar && <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full object-cover" />}
                  <div>
                    <p className="font-semibold text-text">{item.name}</p>
                    {item.role && <p className="text-sm text-text-muted">{item.role}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default TestimonialsSection
