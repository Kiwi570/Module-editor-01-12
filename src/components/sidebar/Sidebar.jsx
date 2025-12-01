// ═══════════════════════════════════════════════════════════════════════════
// SIDEBAR
// Panneau latéral gauche avec onglets
// ═══════════════════════════════════════════════════════════════════════════

import { motion } from 'framer-motion'
import { Layout, Palette, Settings } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { SectionList } from './SectionList'
import { ThemeSelector } from './ThemeSelector'
import { SiteSettings } from './SiteSettings'
import { cn } from '@/lib/cn'

const tabs = [
  { id: 'sections', label: 'Sections', icon: Layout },
  { id: 'theme', label: 'Thème', icon: Palette },
  { id: 'settings', label: 'Site', icon: Settings },
]

/**
 * Sidebar principale avec 3 onglets
 */
export function Sidebar() {
  const sidebarTab = useEditorStore((state) => state.sidebarTab)
  const setSidebarTab = useEditorStore((state) => state.setSidebarTab)

  return (
    <motion.aside
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -280, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="editor-sidebar"
    >
      {/* Onglets */}
      <div className="flex border-b">
        {tabs.map((tab) => (
          <TabButton
            key={tab.id}
            icon={tab.icon}
            label={tab.label}
            active={sidebarTab === tab.id}
            onClick={() => setSidebarTab(tab.id)}
          />
        ))}
      </div>

      {/* Contenu de l'onglet actif */}
      <div className="flex-1 overflow-y-auto">
        {sidebarTab === 'sections' && <SectionList />}
        {sidebarTab === 'theme' && <ThemeSelector />}
        {sidebarTab === 'settings' && <SiteSettings />}
      </div>
    </motion.aside>
  )
}

/**
 * Bouton d'onglet
 */
function TabButton({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-all',
        active
          ? 'text-violet-600 border-b-2 border-violet-500 bg-violet-50/50'
          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      )}
    >
      <Icon size={14} />
      {label}
    </button>
  )
}

export default Sidebar
