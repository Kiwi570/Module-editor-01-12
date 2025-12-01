import { SectionWrapper } from './_SectionWrapper'

export function GallerySection({ section }) {
  const { content, items, variant, styles } = section
  const columns = styles?.columns || '3'

  const gridCols = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  }

  const gaps = {
    'none': 'gap-0',
    'small': 'gap-2',
    'medium': 'gap-4',
  }

  const gap = gaps[styles?.gap] || 'gap-4'
  const rounded = styles?.rounded !== false

  if (variant === 'masonry') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 text-center">{content.title}</h2>}
            {content.subtitle && <p className="text-text-muted text-center mb-12">{content.subtitle}</p>}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
              {items.map((item, index) => (
                <div key={item.id} className="break-inside-avoid">
                  <img
                    src={item.image}
                    alt={item.caption || `Image ${index + 1}`}
                    className={`w-full object-cover ${rounded ? 'rounded-xl' : ''}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'fullwidth') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 bg-background">
          {content.title && (
            <div className="px-6 mb-12 text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>
              {content.subtitle && <p className="text-text-muted">{content.subtitle}</p>}
            </div>
          )}
          <div className={`grid ${gridCols[columns]} ${gaps['none']}`}>
            {items.map((item, index) => (
              <div key={item.id} className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.caption || `Image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 text-center">{content.title}</h2>}
          {content.subtitle && <p className="text-text-muted text-center mb-12">{content.subtitle}</p>}
          <div className={`grid ${gridCols[columns]} ${gap}`}>
            {items.map((item, index) => (
              <div key={item.id} className="group relative overflow-hidden aspect-square">
                <img
                  src={item.image}
                  alt={item.caption || `Image ${index + 1}`}
                  className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${rounded ? 'rounded-xl' : ''}`}
                />
                {item.caption && styles?.showCaption && (
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white font-medium">{item.caption}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default GallerySection
