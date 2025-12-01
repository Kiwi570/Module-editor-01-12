// ═══════════════════════════════════════════════════════════════════════════
// CANVAS
// Zone centrale de prévisualisation du site
// ═══════════════════════════════════════════════════════════════════════════

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { sections as sectionConfigs } from '@/config/sections'
import { cn } from '@/lib/cn'

// Import des composants de sections
import {
  HeaderSection,
  FooterSection,
  sectionComponents,
} from '@/components/sections'

/**
 * Canvas principal de l'éditeur
 */
export function Canvas() {
  const { device, mode, selectedId, selectedType, selectSection, selectGlobal, clearSelection } = useEditorStore()
  const { data } = useSiteStore()
  const canvasRef = useRef(null)

  // Tailles selon le device
  const deviceSizes = {
    desktop: { width: '100%', maxWidth: '1400px' },
    tablet: { width: '768px', maxWidth: '768px' },
    mobile: { width: '375px', maxWidth: '375px' },
  }

  const handleBackgroundClick = (e) => {
    if (e.target === canvasRef.current) {
      clearSelection()
    }
  }

  return (
    <div 
      ref={canvasRef}
      className="editor-canvas"
      onClick={handleBackgroundClick}
    >
      <motion.div
        className="canvas-frame"
        style={deviceSizes[device]}
        layout
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="h-full overflow-y-auto hide-scrollbar">
          {/* Header */}
          {data.header.visible && (
            <SectionWrapper
              type="header"
              name={sectionConfigs.header.name}
              isSelected={selectedType === 'header'}
              isPreview={mode === 'preview'}
              onClick={() => selectGlobal('header')}
            >
              <HeaderSection data={data.header} />
            </SectionWrapper>
          )}

          {/* Sections de contenu */}
          {data.sections.map((section) => {
            if (!section.visible) return null
            
            const SectionComponent = sectionComponents[section.type]
            if (!SectionComponent) return null

            return (
              <SectionWrapper
                key={section.id}
                type={section.type}
                name={sectionConfigs[section.type]?.name || section.type}
                isSelected={selectedId === section.id}
                isPreview={mode === 'preview'}
                onClick={() => selectSection(section.id)}
              >
                <SectionComponent section={section} />
              </SectionWrapper>
            )
          })}

          {/* Footer */}
          {data.footer.visible && (
            <SectionWrapper
              type="footer"
              name={sectionConfigs.footer.name}
              isSelected={selectedType === 'footer'}
              isPreview={mode === 'preview'}
              onClick={() => selectGlobal('footer')}
            >
              <FooterSection data={data.footer} />
            </SectionWrapper>
          )}

          {/* Message si aucune section */}
          {data.sections.length === 0 && (
            <div className="flex items-center justify-center h-96 text-gray-400">
              <div className="text-center">
                <p className="text-lg mb-2">Aucune section</p>
                <p className="text-sm">Ajoutez une section depuis le panneau de gauche</p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

/**
 * Wrapper pour la sélection des sections
 */
function SectionWrapper({ children, type, name, isSelected, isPreview, onClick }) {
  if (isPreview) {
    return <div>{children}</div>
  }

  return (
    <div
      className={cn(
        'section-wrapper',
        isSelected && 'selected'
      )}
      data-section-name={name}
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
    >
      {children}
    </div>
  )
}

export default Canvas
