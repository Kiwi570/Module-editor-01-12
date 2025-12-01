// ═══════════════════════════════════════════════════════════════════════════
// ADD SECTION MODAL
// Modal pour ajouter une nouvelle section
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useToastStore } from '@/stores/useToastStore'
import { sections as sectionConfigs, SECTION_CATEGORIES, contentSectionTypes } from '@/config/sections'
import { cn } from '@/lib/cn'

/**
 * Modal pour ajouter une section
 */
export function AddSectionModal() {
  const { activeModal, closeModal } = useEditorStore()
  const { addSection, data } = useSiteStore()
  const saveState = useHistoryStore((state) => state.saveState)
  const { success } = useToastStore()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const isOpen = activeModal === 'addSection'

  // Grouper les sections par catégorie
  const categorizedSections = contentSectionTypes.reduce((acc, type) => {
    const config = sectionConfigs[type]
    if (!config) return acc
    
    const category = config.category || 'content'
    if (!acc[category]) acc[category] = []
    acc[category].push({ type, config })
    return acc
  }, {})

  // Sections déjà utilisées
  const usedTypes = data.sections.map(s => s.type)

  const handleAddSection = (type) => {
    saveState()
    addSection(type)
    success(`Section ${sectionConfigs[type].name} ajoutée`)
    closeModal()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Ajouter une section</h2>
                <p className="text-sm text-gray-500">Choisissez le type de section à ajouter</p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 px-6 py-3 border-b overflow-x-auto hide-scrollbar">
              <CategoryTab
                label="Tout"
                active={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
              />
              {Object.entries(SECTION_CATEGORIES).map(([key, cat]) => (
                <CategoryTab
                  key={key}
                  label={cat.name}
                  emoji={cat.emoji}
                  active={selectedCategory === key}
                  onClick={() => setSelectedCategory(key)}
                />
              ))}
            </div>

            {/* Sections list */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {contentSectionTypes
                  .filter(type => {
                    if (selectedCategory === 'all') return true
                    return sectionConfigs[type].category === selectedCategory
                  })
                  .map((type) => {
                    const config = sectionConfigs[type]
                    const isUsed = usedTypes.includes(type)
                    
                    return (
                      <SectionCard
                        key={type}
                        config={config}
                        isUsed={isUsed}
                        onClick={() => handleAddSection(type)}
                      />
                    )
                  })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/**
 * Onglet de catégorie
 */
function CategoryTab({ label, emoji, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
        active
          ? 'bg-violet-100 text-violet-700'
          : 'text-gray-500 hover:bg-gray-100'
      )}
    >
      {emoji && <span>{emoji}</span>}
      {label}
    </button>
  )
}

/**
 * Carte de section
 */
function SectionCard({ config, isUsed, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={false} // On autorise les doublons
      className={cn(
        'flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all',
        'hover:border-violet-300 hover:bg-violet-50',
        isUsed ? 'border-gray-100 bg-gray-50' : 'border-gray-200 bg-white'
      )}
    >
      {/* Emoji */}
      <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">
        {config.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-gray-900">{config.name}</h3>
          {isUsed && (
            <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
              déjà ajoutée
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
          {config.description}
        </p>
        
        {/* Variantes preview */}
        <div className="flex gap-1 mt-2">
          {config.variants.slice(0, 3).map((v) => (
            <span
              key={v.id}
              className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded"
            >
              {v.emoji} {v.name}
            </span>
          ))}
          {config.variants.length > 3 && (
            <span className="text-[10px] text-gray-400">
              +{config.variants.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Add icon */}
      <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
        <Plus size={16} />
      </div>
    </button>
  )
}

export default AddSectionModal
