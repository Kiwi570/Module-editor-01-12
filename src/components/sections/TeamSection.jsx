import { SectionWrapper } from './_SectionWrapper'

export function TeamSection({ section }) {
  const { content, items, variant, styles } = section
  const columns = styles?.columns || '3'

  const gridCols = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }

  if (variant === 'cards') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 text-center">{content.title}</h2>}
            {content.subtitle && <p className="text-text-muted text-center mb-12">{content.subtitle}</p>}
            <div className={`grid ${gridCols[columns]} gap-8`}>
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden group">
                  {item.image && (
                    <div className="aspect-square overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="p-6 text-center">
                    <h3 className="font-bold text-text text-lg">{item.name}</h3>
                    {item.role && <p className="text-primary font-medium text-sm mb-2">{item.role}</p>}
                    {item.bio && <p className="text-text-muted text-sm">{item.bio}</p>}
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
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className={`grid ${gridCols[columns]} gap-8`}>
              {items.map((item) => (
                <div key={item.id} className="text-center">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" />
                  )}
                  <h3 className="font-bold text-text">{item.name}</h3>
                  {item.role && <p className="text-text-muted text-sm">{item.role}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'list') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-3xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-6 p-4 bg-white rounded-xl shadow-sm">
                  {item.image && (
                    <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                  )}
                  <div>
                    <h3 className="font-bold text-text">{item.name}</h3>
                    {item.role && <p className="text-primary font-medium text-sm">{item.role}</p>}
                    {item.bio && <p className="text-text-muted text-sm mt-1">{item.bio}</p>}
                  </div>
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
          <div className={`grid ${gridCols[columns]} gap-8`}>
            {items.map((item) => (
              <div key={item.id} className="text-center">
                {item.image && (
                  <img src={item.image} alt={item.name} className="w-40 h-40 rounded-full object-cover mx-auto mb-4 shadow-lg" />
                )}
                <h3 className="font-bold text-text text-lg">{item.name}</h3>
                {item.role && <p className="text-primary font-medium text-sm mb-2">{item.role}</p>}
                {item.bio && <p className="text-text-muted text-sm">{item.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default TeamSection
