// ═══════════════════════════════════════════════════════════════════════════
// EDITOR LAYOUT - Layout principal (mise a jour Phase 5 avec AI)
// ═══════════════════════════════════════════════════════════════════════════

import { AnimatePresence } from 'framer-motion'
import { useEditorStore } from '@/stores/useEditorStore'
import { Toolbar } from './Toolbar'
import { Sidebar } from '@/components/sidebar/Sidebar'
import { Canvas } from '@/components/canvas/Canvas'
import { Panel } from '@/components/panel/Panel'
import { AddSectionModal } from '@/components/modals/AddSectionModal'
import { ExportImportModal } from '@/components/modals/ExportImportModal'
import { AIAssistantPanel } from '@/components/ai/AIAssistantPanel'

export function EditorLayout() {
  const sidebarOpen = useEditorStore((state) => state.sidebarOpen)
  const panelOpen = useEditorStore((state) => state.panelOpen)
  const selectedType = useEditorStore((state) => state.selectedType)
  const aiPanelOpen = useEditorStore((state) => state.aiPanelOpen)

  return (
    <div className="editor-layout">
      {/* Toolbar en haut */}
      <Toolbar />

      {/* Zone principale */}
      <div className="editor-main">
        {/* Sidebar gauche */}
        <AnimatePresence>
          {sidebarOpen && <Sidebar />}
        </AnimatePresence>

        {/* Canvas central */}
        <Canvas />

        {/* Panel droit (si section selectionnee) */}
        <AnimatePresence>
          {panelOpen && selectedType && <Panel />}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AddSectionModal />
      <ExportImportModal />

      {/* AI Assistant Panel */}
      <AIAssistantPanel />
    </div>
  )
}

export default EditorLayout
