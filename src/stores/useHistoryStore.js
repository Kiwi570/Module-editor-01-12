// ═══════════════════════════════════════════════════════════════════════════
// HISTORY STORE - Zustand
// Gestion de l'historique pour undo/redo
// ═══════════════════════════════════════════════════════════════════════════

import { create } from 'zustand'
import { useSiteStore } from './useSiteStore'

const MAX_HISTORY = 30

/**
 * Store pour l'historique des modifications
 */
export const useHistoryStore = create((set, get) => ({
  // ═══════════════════════════════════════════════════════════
  // STATE
  // ═══════════════════════════════════════════════════════════
  
  past: [],
  future: [],
  
  // ═══════════════════════════════════════════════════════════
  // GETTERS
  // ═══════════════════════════════════════════════════════════
  
  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
  
  // ═══════════════════════════════════════════════════════════
  // ACTIONS
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Sauvegarde l'état actuel dans l'historique
   * À appeler AVANT chaque modification
   */
  saveState: () => {
    const currentData = useSiteStore.getState().data
    const snapshot = JSON.stringify(currentData)
    
    set((state) => ({
      past: [...state.past, snapshot].slice(-MAX_HISTORY),
      future: [], // Vider le future car on crée une nouvelle branche
    }))
  },
  
  /**
   * Annule la dernière action
   */
  undo: () => {
    const { past } = get()
    if (past.length === 0) return
    
    // Sauvegarder l'état actuel dans future
    const currentData = useSiteStore.getState().data
    const currentSnapshot = JSON.stringify(currentData)
    
    // Récupérer le dernier état
    const previousSnapshot = past[past.length - 1]
    const previousData = JSON.parse(previousSnapshot)
    
    // Appliquer l'état précédent
    useSiteStore.getState().setData(previousData)
    
    // Mettre à jour l'historique
    set((state) => ({
      past: state.past.slice(0, -1),
      future: [currentSnapshot, ...state.future],
    }))
  },
  
  /**
   * Rétablit la dernière action annulée
   */
  redo: () => {
    const { future } = get()
    if (future.length === 0) return
    
    // Sauvegarder l'état actuel dans past
    const currentData = useSiteStore.getState().data
    const currentSnapshot = JSON.stringify(currentData)
    
    // Récupérer l'état suivant
    const nextSnapshot = future[0]
    const nextData = JSON.parse(nextSnapshot)
    
    // Appliquer l'état suivant
    useSiteStore.getState().setData(nextData)
    
    // Mettre à jour l'historique
    set((state) => ({
      past: [...state.past, currentSnapshot],
      future: state.future.slice(1),
    }))
  },
  
  /**
   * Réinitialise l'historique
   */
  clear: () => {
    set({ past: [], future: [] })
  },
}))

/**
 * Hook helper pour les actions avec historique
 * Wrap une action pour auto-sauvegarder avant exécution
 */
export function useWithHistory() {
  const saveState = useHistoryStore((state) => state.saveState)
  
  return (action) => {
    saveState()
    action()
  }
}

export default useHistoryStore
