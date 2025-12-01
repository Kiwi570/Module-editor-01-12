// ═══════════════════════════════════════════════════════════════════════════
// AUTO-SAVE HOOK
// Sauvegarde automatique dans le localStorage
// ═══════════════════════════════════════════════════════════════════════════

import { useEffect, useRef } from 'react'
import { useSiteStore } from '@/stores/useSiteStore'
import { applyThemeToCSS } from '@/config/themes'

const AUTO_SAVE_DELAY = 1000 // 1 seconde de debounce

/**
 * Hook pour l'auto-save et l'initialisation du thème
 */
export function useAutoSave() {
  const data = useSiteStore((state) => state.data)
  const saveToStorage = useSiteStore((state) => state.saveToStorage)
  const timeoutRef = useRef(null)
  const initializedRef = useRef(false)

  // Initialiser le thème au premier rendu
  useEffect(() => {
    if (!initializedRef.current) {
      initializedRef.current = true
      applyThemeToCSS(data.theme.id, data.theme.customColors)
    }
  }, [])

  // Auto-save avec debounce
  useEffect(() => {
    // Clear le timeout précédent
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Nouveau timeout pour sauvegarder
    timeoutRef.current = setTimeout(() => {
      saveToStorage()
    }, AUTO_SAVE_DELAY)

    // Cleanup
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [data, saveToStorage])

  // Sauvegarder avant de quitter la page
  useEffect(() => {
    const handleBeforeUnload = () => {
      saveToStorage()
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [saveToStorage])
}

export default useAutoSave
