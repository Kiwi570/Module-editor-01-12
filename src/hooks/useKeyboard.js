// ═══════════════════════════════════════════════════════════════════════════
// KEYBOARD HOOK
// Gestion des raccourcis clavier globaux
// ═══════════════════════════════════════════════════════════════════════════

import { useEffect } from 'react'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'

/**
 * Hook pour les raccourcis clavier globaux
 */
export function useKeyboard() {
  const { undo, redo, canUndo, canRedo } = useHistoryStore()
  const { clearSelection, togglePreview, mode } = useEditorStore()
  const { saveToStorage } = useSiteStore()

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignorer si on est dans un input/textarea
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        // Sauf pour Escape
        if (e.key === 'Escape') {
          e.target.blur()
        }
        return
      }

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0
      const cmdKey = isMac ? e.metaKey : e.ctrlKey

      // Cmd/Ctrl + Z = Undo
      if (cmdKey && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        if (canUndo()) undo()
      }

      // Cmd/Ctrl + Shift + Z = Redo (ou Cmd/Ctrl + Y)
      if (cmdKey && ((e.key === 'z' && e.shiftKey) || e.key === 'y')) {
        e.preventDefault()
        if (canRedo()) redo()
      }

      // Cmd/Ctrl + S = Save
      if (cmdKey && e.key === 's') {
        e.preventDefault()
        saveToStorage()
      }

      // Escape = Deselect
      if (e.key === 'Escape') {
        clearSelection()
      }

      // P = Toggle Preview (quand pas dans un input)
      if (e.key === 'p' && !cmdKey) {
        togglePreview()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo, canUndo, canRedo, clearSelection, togglePreview, saveToStorage])
}

export default useKeyboard
