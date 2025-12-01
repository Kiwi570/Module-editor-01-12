// ═══════════════════════════════════════════════════════════════════════════
// TOAST STORE - Zustand
// Gestion des notifications toast
// ═══════════════════════════════════════════════════════════════════════════

import { create } from 'zustand'

/**
 * Store pour les notifications toast
 */
export const useToastStore = create((set, get) => ({
  // ═══════════════════════════════════════════════════════════
  // STATE
  // ═══════════════════════════════════════════════════════════
  
  toasts: [],
  
  // ═══════════════════════════════════════════════════════════
  // ACTIONS
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Ajoute un toast
   * @param {string} message - Message à afficher
   * @param {string} type - Type: 'success' | 'error' | 'warning' | 'info'
   * @param {number} duration - Durée en ms (défaut: 3000)
   */
  addToast: (message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random()
    
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }],
    }))
    
    // Auto-remove après duration
    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id)
      }, duration)
    }
    
    return id
  },
  
  /**
   * Supprime un toast par son ID
   */
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }))
  },
  
  /**
   * Supprime tous les toasts
   */
  clearAll: () => {
    set({ toasts: [] })
  },
  
  // ═══════════════════════════════════════════════════════════
  // SHORTCUTS
  // ═══════════════════════════════════════════════════════════
  
  success: (message, duration) => get().addToast(message, 'success', duration),
  error: (message, duration) => get().addToast(message, 'error', duration),
  warning: (message, duration) => get().addToast(message, 'warning', duration),
  info: (message, duration) => get().addToast(message, 'info', duration),
}))

export default useToastStore
