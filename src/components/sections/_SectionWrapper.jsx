// ═══════════════════════════════════════════════════════════════════════════
// SECTION WRAPPER
// Composant HOC pour toutes les sections
// ═══════════════════════════════════════════════════════════════════════════

import { forwardRef } from 'react'
import { useEditorStore } from '@/stores/useEditorStore'
import { sections as sectionConfigs } from '@/config/sections'
import { cn } from '@/lib/cn'

/**
 * Wrapper pour toutes les sections
 * Gère la sélection, le hover, et l'overlay d'édition
 */
export const SectionWrapper = forwardRef(
  ({ section, children, className, ...props }, ref) => {
    const mode = useEditorStore((state) => state.mode)
    const selectedId = useEditorStore((state) => state.selectedId)
    const selectSection = useEditorStore((state) => state.selectSection)
    const setHoveredSection = useEditorStore((state) => state.setHoveredSection)

    const config = sectionConfigs[section.type]
    const isSelected = selectedId === section.id
    const isEditMode = mode === 'edit'

    const handleClick = (e) => {
      if (isEditMode) {
        e.stopPropagation()
        selectSection(section.id)
      }
    }

    return (
      <section
        ref={ref}
        id={section.type}
        data-section-id={section.id}
        data-section-name={config?.name || section.type}
        onClick={handleClick}
        onMouseEnter={() => isEditMode && setHoveredSection(section.id)}
        onMouseLeave={() => isEditMode && setHoveredSection(null)}
        className={cn(
          'relative',
          isEditMode && 'section-wrapper',
          isEditMode && isSelected && 'selected',
          !section.visible && 'hidden',
          className
        )}
        {...props}
      >
        {children}
      </section>
    )
  }
)

SectionWrapper.displayName = 'SectionWrapper'

export default SectionWrapper
