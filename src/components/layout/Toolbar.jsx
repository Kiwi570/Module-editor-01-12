// ═══════════════════════════════════════════════════════════════════════════
// TOOLBAR - Barre d'outils principale (mise a jour Phase 5 avec AI)
// ═══════════════════════════════════════════════════════════════════════════

import { 
  Undo2, 
  Redo2, 
  Monitor, 
  Tablet, 
  Smartphone, 
  Eye, 
  Edit3,
  Save,
  FileJson,
  Sparkles
} from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useToastStore } from '@/stores/useToastStore'
import { cn } from '@/lib/cn'

export function Toolbar() {
  const { device, setDevice, mode, setMode, openModal, toggleAIPanel, aiPanelOpen } = useEditorStore()
  const { data, saveToStorage } = useSiteStore()
  const { canUndo, canRedo, undo, redo } = useHistoryStore()
  const { success } = useToastStore()

  const handleSave = () => {
    saveToStorage()
    success('Site sauvegarde')
  }

  const handleExportImport = () => {
    openModal('exportImport')
  }

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">Y</span>
        </div>
        <div>
          <h1 className="font-semibold text-gray-900 text-sm">{data.name || 'Mon Site'}</h1>
          <p className="text-xs text-gray-400">Editeur</p>
        </div>
      </div>

      {/* Center - Device & Mode */}
      <div className="flex items-center gap-2">
        {/* Undo/Redo */}
        <div className="flex items-center gap-1 mr-2">
          <button
            onClick={undo}
            disabled={!canUndo}
            className={cn(
              'p-2 rounded-lg transition-colors',
              canUndo ? 'hover:bg-gray-100 text-gray-600' : 'text-gray-300 cursor-not-allowed'
            )}
            title="Annuler (Ctrl+Z)"
          >
            <Undo2 size={18} />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className={cn(
              'p-2 rounded-lg transition-colors',
              canRedo ? 'hover:bg-gray-100 text-gray-600' : 'text-gray-300 cursor-not-allowed'
            )}
            title="Refaire (Ctrl+Y)"
          >
            <Redo2 size={18} />
          </button>
        </div>

        {/* Separator */}
        <div className="w-px h-6 bg-gray-200" />

        {/* Device selector */}
        <div className="flex items-center bg-gray-100 rounded-lg p-1 ml-2">
          <DeviceButton 
            icon={Monitor} 
            active={device === 'desktop'} 
            onClick={() => setDevice('desktop')}
            title="Desktop"
          />
          <DeviceButton 
            icon={Tablet} 
            active={device === 'tablet'} 
            onClick={() => setDevice('tablet')}
            title="Tablette"
          />
          <DeviceButton 
            icon={Smartphone} 
            active={device === 'mobile'} 
            onClick={() => setDevice('mobile')}
            title="Mobile"
          />
        </div>

        {/* Separator */}
        <div className="w-px h-6 bg-gray-200 mx-2" />

        {/* Mode selector */}
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMode('edit')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
              mode === 'edit'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <Edit3 size={14} />
            Editer
          </button>
          <button
            onClick={() => setMode('preview')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
              mode === 'preview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            <Eye size={14} />
            Apercu
          </button>
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2">
        {/* AI Assistant */}
        <button
          onClick={toggleAIPanel}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
            aiPanelOpen
              ? 'bg-purple-100 text-purple-700'
              : 'text-gray-600 hover:bg-gray-100'
          )}
          title="Assistant IA"
        >
          <Sparkles size={18} />
          <span className="text-sm font-medium hidden md:inline">IA</span>
        </button>

        {/* Export/Import */}
        <button
          onClick={handleExportImport}
          className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="Export / Import"
        >
          <FileJson size={18} />
          <span className="text-sm font-medium hidden md:inline">Export</span>
        </button>

        {/* Save */}
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Save size={18} />
          <span className="text-sm font-medium hidden md:inline">Sauvegarder</span>
        </button>
      </div>
    </header>
  )
}

function DeviceButton({ icon: Icon, active, onClick, title }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'p-2 rounded-md transition-all',
        active
          ? 'bg-white text-gray-900 shadow-sm'
          : 'text-gray-500 hover:text-gray-700'
      )}
      title={title}
    >
      <Icon size={16} />
    </button>
  )
}

export default Toolbar
