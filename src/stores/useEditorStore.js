// EDITOR STORE - Zustand (mise a jour Phase 5 avec AI)

import { create } from 'zustand'

export const useEditorStore = create((set, get) => ({
  // Selection
  selectedId: null,
  selectedType: null,
  hoveredSection: null,
  
  // UI
  sidebarOpen: true,
  panelOpen: true,
  sidebarTab: 'sections',
  
  // Device & Mode
  device: 'desktop',
  mode: 'edit',
  
  // Modals
  activeModal: null,
  
  // AI Panel
  aiPanelOpen: false,
  
  // SELECTION
  selectSection: (id) => {
    set({ selectedId: id, selectedType: 'section', panelOpen: true })
  },
  
  selectGlobal: (type) => {
    set({ selectedId: null, selectedType: type, panelOpen: true })
  },
  
  clearSelection: () => {
    set({ selectedId: null, selectedType: null })
  },
  
  setHoveredSection: (id) => {
    set({ hoveredSection: id })
  },
  
  // UI CONTROLS
  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }))
  },
  
  setSidebarTab: (tab) => {
    set({ sidebarTab: tab })
  },
  
  togglePanel: () => {
    set((state) => ({ panelOpen: !state.panelOpen }))
  },
  
  closePanel: () => {
    set({ panelOpen: false, selectedId: null, selectedType: null })
  },
  
  openPanel: () => {
    set({ panelOpen: true })
  },
  
  // DEVICE & MODE
  setDevice: (device) => {
    set({ device })
  },
  
  setMode: (mode) => {
    set({ mode })
  },
  
  // MODALS
  openModal: (modalName) => {
    set({ activeModal: modalName })
  },
  
  closeModal: () => {
    set({ activeModal: null })
  },
  
  // AI PANEL
  openAIPanel: () => {
    set({ aiPanelOpen: true })
  },
  
  closeAIPanel: () => {
    set({ aiPanelOpen: false })
  },
  
  toggleAIPanel: () => {
    set((state) => ({ aiPanelOpen: !state.aiPanelOpen }))
  },
}))

export default useEditorStore
