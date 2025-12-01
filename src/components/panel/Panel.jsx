// ═══════════════════════════════════════════════════════════════════════════
// PANEL - Panneau d'édition contextuel
// ═══════════════════════════════════════════════════════════════════════════

import { motion } from 'framer-motion'
import { X, Type, Palette } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { sections as sectionConfigs } from '@/config/sections'
import { ContentEditor } from './editors/ContentEditor'
import { StyleEditor } from './editors/StyleEditor'
import { ItemsEditor } from './editors/ItemsEditor'
import { useState } from 'react'

export function Panel() {
  const { selectedId, selectedType, closePanel } = useEditorStore()
  const { data } = useSiteStore()
  const [activeTab, setActiveTab] = useState('content')

  // Trouver la section sélectionnée
  const getSelectedSection = () => {
    if (selectedType === 'header') return { type: 'header', ...data.header }
    if (selectedType === 'footer') return { type: 'footer', ...data.footer }
    return data.sections.find((s) => s.id === selectedId)
  }

  const section = getSelectedSection()
  const config = sectionConfigs[section?.type]

  if (!section || !config) return null

  return (
    <motion.aside
      className="editor-panel"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Header du Panel */}
      <div className="sticky top-0 bg-white border-b border-gray-100 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{config.icon}</span>
            <div>
              <h2 className="font-semibold text-gray-900">{config.name}</h2>
              <p className="text-xs text-gray-500">{config.description}</p>
            </div>
          </div>
          <button
            onClick={closePanel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={18} className="text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setActiveTab('content')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'content'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Type size={16} />
            Contenu
          </button>
          <button
            onClick={() => setActiveTab('style')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'style'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Palette size={16} />
            Style
          </button>
        </div>
      </div>

      {/* Contenu du Panel */}
      <div className="p-4">
        {activeTab === 'content' ? (
          <div className="space-y-6">
            <ContentEditor section={section} config={config} />
            {config.hasItems && (
              <ItemsEditor section={section} config={config} />
            )}
          </div>
        ) : (
          <StyleEditor section={section} config={config} />
        )}
      </div>
    </motion.aside>
  )
}

export default Panel
