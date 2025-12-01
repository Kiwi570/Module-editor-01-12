// ═══════════════════════════════════════════════════════════════════════════
// SITE STORE - Zustand
// Gestion des données du site (contenu, sections, thème)
// ═══════════════════════════════════════════════════════════════════════════

import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { defaultSiteData, createSection, generateId } from '@/config/defaults'
import { applyThemeToCSS, getTheme } from '@/config/themes'

const STORAGE_KEY = 'yoga-editor-v32-site'

/**
 * Charge les données depuis le localStorage
 */
function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return { ...defaultSiteData, ...parsed }
    }
  } catch (e) {
    console.error('Erreur chargement localStorage:', e)
  }
  return defaultSiteData
}

/**
 * Store principal pour les données du site
 */
export const useSiteStore = create(
  immer((set, get) => ({
    // ═══════════════════════════════════════════════════════════
    // STATE
    // ═══════════════════════════════════════════════════════════
    
    data: loadFromStorage(),
    
    // ═══════════════════════════════════════════════════════════
    // GETTERS
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Récupère une section par son ID
     */
    getSection: (id) => {
      return get().data.sections.find(s => s.id === id) || null
    },
    
    /**
     * Récupère l'index d'une section
     */
    getSectionIndex: (id) => {
      return get().data.sections.findIndex(s => s.id === id)
    },
    
    // ═══════════════════════════════════════════════════════════
    // SITE SETTINGS
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Met à jour les infos du site (nom, description)
     */
    updateSiteInfo: (updates) => {
      set((state) => {
        Object.assign(state.data, updates)
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    // ═══════════════════════════════════════════════════════════
    // THEME
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Change le thème
     */
    setTheme: (themeId) => {
      set((state) => {
        state.data.theme.id = themeId
        state.data.theme.customColors = {}
        state.data.updatedAt = new Date().toISOString()
      })
      // Appliquer les CSS
      applyThemeToCSS(themeId)
    },
    
    /**
     * Met à jour une couleur personnalisée
     */
    updateThemeColor: (colorKey, value) => {
      set((state) => {
        state.data.theme.customColors[colorKey] = value
        state.data.updatedAt = new Date().toISOString()
      })
      // Appliquer les CSS
      const { data } = get()
      applyThemeToCSS(data.theme.id, data.theme.customColors)
    },
    
    /**
     * Réinitialise les couleurs personnalisées
     */
    resetThemeColors: () => {
      set((state) => {
        state.data.theme.customColors = {}
        state.data.updatedAt = new Date().toISOString()
      })
      const { data } = get()
      applyThemeToCSS(data.theme.id)
    },
    
    // ═══════════════════════════════════════════════════════════
    // HEADER / FOOTER (Global sections)
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Met à jour le header ou footer
     */
    updateGlobal: (type, updates) => {
      set((state) => {
        Object.assign(state.data[type], updates)
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Met à jour le contenu du header/footer
     */
    updateGlobalContent: (type, key, value) => {
      set((state) => {
        state.data[type].content[key] = value
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Met à jour un style du header/footer
     */
    updateGlobalStyle: (type, key, value) => {
      set((state) => {
        if (!state.data[type].styles) state.data[type].styles = {}
        state.data[type].styles[key] = value
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Met à jour les items du header/footer
     */
    updateGlobalItems: (type, items) => {
      set((state) => {
        state.data[type].items = items
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Toggle la visibilité du header/footer
     */
    toggleGlobalVisibility: (type) => {
      set((state) => {
        state.data[type].visible = !state.data[type].visible
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Change la variante du header/footer
     */
    setGlobalVariant: (type, variant) => {
      set((state) => {
        state.data[type].variant = variant
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    // ═══════════════════════════════════════════════════════════
    // SECTIONS
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Ajoute une nouvelle section
     */
    addSection: (type, afterId = null) => {
      const newSection = createSection(type)
      if (!newSection) return null
      
      set((state) => {
        if (afterId) {
          const index = state.data.sections.findIndex(s => s.id === afterId)
          state.data.sections.splice(index + 1, 0, newSection)
        } else {
          state.data.sections.push(newSection)
        }
        state.data.updatedAt = new Date().toISOString()
      })
      
      return newSection
    },
    
    /**
     * Supprime une section
     */
    removeSection: (id) => {
      set((state) => {
        state.data.sections = state.data.sections.filter(s => s.id !== id)
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Duplique une section
     */
    duplicateSection: (id) => {
      const section = get().getSection(id)
      if (!section) return null
      
      const newSection = {
        ...JSON.parse(JSON.stringify(section)),
        id: generateId(section.type),
      }
      
      set((state) => {
        const index = state.data.sections.findIndex(s => s.id === id)
        state.data.sections.splice(index + 1, 0, newSection)
        state.data.updatedAt = new Date().toISOString()
      })
      
      return newSection
    },
    
    /**
     * Réordonne les sections
     */
    reorderSections: (newOrder) => {
      set((state) => {
        state.data.sections = newOrder
        state.data.updatedAt = new Date().toISOString()
      })
    },
    
    /**
     * Toggle la visibilité d'une section
     */
    toggleSectionVisibility: (id) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          section.visible = !section.visible
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Change la variante d'une section
     */
    setSectionVariant: (id, variant) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          section.variant = variant
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Met à jour le contenu d'une section
     */
    updateSectionContent: (id, key, value) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          section.content[key] = value
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Met à jour un style d'une section
     */
    updateSectionStyle: (id, key, value) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          if (!section.styles) section.styles = {}
          section.styles[key] = value
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Met à jour les items d'une section
     */
    updateSectionItems: (id, items) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          section.items = items
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Ajoute un item à une section
     */
    addSectionItem: (sectionId, item) => {
      const newItem = { ...item, id: generateId('item') }
      set((state) => {
        const section = state.data.sections.find(s => s.id === sectionId)
        if (section) {
          if (!section.items) section.items = []
          section.items.push(newItem)
          state.data.updatedAt = new Date().toISOString()
        }
      })
      return newItem
    },
    
    /**
     * Met à jour un item d'une section
     */
    updateSectionItem: (sectionId, itemId, updates) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === sectionId)
        if (section) {
          const item = section.items?.find(i => i.id === itemId)
          if (item) {
            Object.assign(item, updates)
            state.data.updatedAt = new Date().toISOString()
          }
        }
      })
    },
    
    /**
     * Supprime un item d'une section
     */
    removeSectionItem: (sectionId, itemId) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === sectionId)
        if (section && section.items) {
          section.items = section.items.filter(i => i.id !== itemId)
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    /**
     * Réinitialise les styles d'une section
     */
    resetSectionStyles: (id) => {
      set((state) => {
        const section = state.data.sections.find(s => s.id === id)
        if (section) {
          section.styles = {}
          state.data.updatedAt = new Date().toISOString()
        }
      })
    },
    
    // ═══════════════════════════════════════════════════════════
    // IMPORT / EXPORT / RESET
    // ═══════════════════════════════════════════════════════════
    
    /**
     * Remplace toutes les données
     */
    setData: (newData) => {
      set((state) => {
        state.data = { ...defaultSiteData, ...newData }
      })
    },
    
    /**
     * Réinitialise aux valeurs par défaut
     */
    reset: () => {
      set((state) => {
        state.data = { ...defaultSiteData, id: generateId('site') }
      })
      applyThemeToCSS('zen')
    },
    
    /**
     * Sauvegarde dans le localStorage
     */
    saveToStorage: () => {
      const { data } = get()
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      } catch (e) {
        console.error('Erreur sauvegarde localStorage:', e)
      }
    },
  }))
)

export default useSiteStore
