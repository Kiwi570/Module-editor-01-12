// ═══════════════════════════════════════════════════════════════════════════
// SERVICES SECTION
// Présentation des cours et services avec 6 variantes
// ═══════════════════════════════════════════════════════════════════════════

import * as Icons from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'
import { cn } from '@/lib/cn'

/**
 * Section Services avec variantes
 */
export function ServicesSection({ section }) {
  const { content, items, variant, styles } = section

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            {content.subtitle && (
              <p className="text-sm uppercase tracking-widest text-primary mb-2">
                {content.subtitle}
              </p>
            )}
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text">
              {content.title}
            </h2>
          </div>

          {/* Items */}
          <ServicesList items={items} variant={variant} styles={styles} />
        </div>
      </div>
    </SectionWrapper>
  )
}

/**
 * Liste des services selon la variante
 */
function ServicesList({ items, variant, styles }) {
  const columns = styles?.columns || '4'
  const cardStyle = styles?.cardStyle || 'elevated'
  const showIcon = styles?.showIcon !== false

  const gridCols = {
    '2': 'grid-cols-1 md:grid-cols-2',
    '3': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    '4': 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  // Variante List
  if (variant === 'list') {
    return (
      <div className="space-y-4 max-w-2xl mx-auto">
        {items.map((item) => (
          <ServiceListItem key={item.id} item={item} showIcon={showIcon} />
        ))}
      </div>
    )
  }

  // Variante Icons (focus sur les icônes)
  if (variant === 'icons') {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((item) => (
          <ServiceIconItem key={item.id} item={item} />
        ))}
      </div>
    )
  }

  // Variantes Grid / Cards / Compact / Minimal
  return (
    <div className={cn('grid gap-6', gridCols[columns])}>
      {items.map((item) => (
        <ServiceCard
          key={item.id}
          item={item}
          variant={variant}
          cardStyle={cardStyle}
          showIcon={showIcon}
        />
      ))}
    </div>
  )
}

/**
 * Carte service standard
 */
function ServiceCard({ item, variant, cardStyle, showIcon }) {
  const IconComponent = Icons[item.icon] || Icons.Sparkles

  const cardStyles = {
    elevated: 'bg-white shadow-lg hover:shadow-xl',
    outlined: 'bg-white border-2 border-gray-100 hover:border-primary',
    flat: 'bg-surface hover:bg-gray-50',
  }

  const isCompact = variant === 'compact'
  const isMinimal = variant === 'minimal'

  return (
    <div
      className={cn(
        'rounded-2xl p-6 transition-all duration-300 group',
        cardStyles[cardStyle],
        isCompact && 'p-4',
        isMinimal && 'bg-transparent shadow-none hover:shadow-none text-center'
      )}
    >
      {showIcon && (
        <div
          className={cn(
            'w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors',
            'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white',
            isCompact && 'w-10 h-10',
            isMinimal && 'mx-auto'
          )}
        >
          <IconComponent size={isCompact ? 20 : 24} />
        </div>
      )}

      <h3
        className={cn(
          'font-heading font-semibold text-text mb-2',
          isCompact ? 'text-base' : 'text-lg'
        )}
      >
        {item.title}
      </h3>

      {item.description && !isCompact && (
        <p className="text-sm text-text-muted leading-relaxed">
          {item.description}
        </p>
      )}
    </div>
  )
}

/**
 * Item liste (variante list)
 */
function ServiceListItem({ item, showIcon }) {
  const IconComponent = Icons[item.icon] || Icons.Sparkles

  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
      {showIcon && (
        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
          <IconComponent size={24} />
        </div>
      )}
      <div>
        <h3 className="font-heading font-semibold text-text mb-1">
          {item.title}
        </h3>
        {item.description && (
          <p className="text-sm text-text-muted">
            {item.description}
          </p>
        )}
      </div>
    </div>
  )
}

/**
 * Item icône (variante icons)
 */
function ServiceIconItem({ item }) {
  const IconComponent = Icons[item.icon] || Icons.Sparkles

  return (
    <div className="text-center group">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
        <IconComponent size={32} />
      </div>
      <h3 className="font-heading font-semibold text-text">
        {item.title}
      </h3>
    </div>
  )
}

export default ServicesSection
