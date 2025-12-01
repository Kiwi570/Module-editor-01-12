// ═══════════════════════════════════════════════════════════════════════════
// THÈMES VISUELS - Yoga Editor V32
// 6 thèmes prédéfinis avec palettes complètes
// ═══════════════════════════════════════════════════════════════════════════

export const themes = {
  zen: {
    id: 'zen',
    name: 'Zen Garden',
    emoji: '🧘',
    description: 'Naturel et apaisant',
    colors: {
      primary: '#6f8258',
      primaryLight: '#8fa070',
      primaryDark: '#5a6a48',
      secondary: '#e2714d',
      secondaryLight: '#e8896b',
      accent: '#d4a853',
      background: '#faf9f6',
      backgroundAlt: '#f5f3ef',
      surface: '#ffffff',
      text: '#2d3a2e',
      textMuted: '#6b7c6c',
      border: '#e5e2db',
    },
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Inter', sans-serif",
    },
  },

  ocean: {
    id: 'ocean',
    name: 'Ocean Calm',
    emoji: '🌊',
    description: 'Frais et profond',
    colors: {
      primary: '#0077b6',
      primaryLight: '#0096c7',
      primaryDark: '#005f8a',
      secondary: '#00b4d8',
      secondaryLight: '#48cae4',
      accent: '#90e0ef',
      background: '#f8fbfc',
      backgroundAlt: '#e8f4f8',
      surface: '#ffffff',
      text: '#023047',
      textMuted: '#457b9d',
      border: '#caf0f8',
    },
    fonts: {
      heading: "'Poppins', sans-serif",
      body: "'Inter', sans-serif",
    },
  },

  sunset: {
    id: 'sunset',
    name: 'Sunset Glow',
    emoji: '🌅',
    description: 'Chaleureux et accueillant',
    colors: {
      primary: '#e2714d',
      primaryLight: '#e8896b',
      primaryDark: '#c95c3a',
      secondary: '#f4a261',
      secondaryLight: '#f6b57a',
      accent: '#e76f51',
      background: '#fffaf5',
      backgroundAlt: '#fff0e6',
      surface: '#ffffff',
      text: '#3d2c29',
      textMuted: '#8b6f66',
      border: '#ffe4d6',
    },
    fonts: {
      heading: "'Cormorant Garamond', serif",
      body: "'Inter', sans-serif",
    },
  },

  forest: {
    id: 'forest',
    name: 'Deep Forest',
    emoji: '🌲',
    description: 'Terreux et profond',
    colors: {
      primary: '#2d6a4f',
      primaryLight: '#40916c',
      primaryDark: '#1b4332',
      secondary: '#52b788',
      secondaryLight: '#74c69d',
      accent: '#95d5b2',
      background: '#f8faf8',
      backgroundAlt: '#e9f5ec',
      surface: '#ffffff',
      text: '#1b3a2f',
      textMuted: '#4a7c59',
      border: '#d8f3dc',
    },
    fonts: {
      heading: "'Lora', serif",
      body: "'Inter', sans-serif",
    },
  },

  lavender: {
    id: 'lavender',
    name: 'Lavender Dreams',
    emoji: '💜',
    description: 'Spirituel et doux',
    colors: {
      primary: '#7c3aed',
      primaryLight: '#8b5cf6',
      primaryDark: '#6d28d9',
      secondary: '#a78bfa',
      secondaryLight: '#c4b5fd',
      accent: '#e879f9',
      background: '#faf8ff',
      backgroundAlt: '#f3e8ff',
      surface: '#ffffff',
      text: '#2e1065',
      textMuted: '#6b47a8',
      border: '#e9d5ff',
    },
    fonts: {
      heading: "'Playfair Display', serif",
      body: "'Inter', sans-serif",
    },
  },

  minimal: {
    id: 'minimal',
    name: 'Minimal Pro',
    emoji: '⚫',
    description: 'Moderne et épuré',
    colors: {
      primary: '#18181b',
      primaryLight: '#3f3f46',
      primaryDark: '#09090b',
      secondary: '#a1a1aa',
      secondaryLight: '#d4d4d8',
      accent: '#ef4444',
      background: '#ffffff',
      backgroundAlt: '#fafafa',
      surface: '#ffffff',
      text: '#18181b',
      textMuted: '#71717a',
      border: '#e4e4e7',
    },
    fonts: {
      heading: "'Montserrat', sans-serif",
      body: "'Inter', sans-serif",
    },
  },
}

// ═══════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Récupère un thème par son ID
 */
export function getTheme(themeId) {
  return themes[themeId] || themes.zen
}

/**
 * Liste des thèmes pour l'affichage
 */
export const themeList = Object.values(themes)

/**
 * IDs des thèmes
 */
export const themeIds = Object.keys(themes)

/**
 * Applique les couleurs d'un thème aux CSS variables
 */
export function applyThemeToCSS(themeId, customColors = {}) {
  const theme = getTheme(themeId)
  const root = document.documentElement
  
  // Appliquer les couleurs du thème
  root.style.setProperty('--color-primary', customColors.primary || theme.colors.primary)
  root.style.setProperty('--color-secondary', customColors.secondary || theme.colors.secondary)
  root.style.setProperty('--color-accent', customColors.accent || theme.colors.accent)
  root.style.setProperty('--color-background', customColors.background || theme.colors.background)
  root.style.setProperty('--color-background-alt', theme.colors.backgroundAlt)
  root.style.setProperty('--color-surface', theme.colors.surface)
  root.style.setProperty('--color-text', customColors.text || theme.colors.text)
  root.style.setProperty('--color-text-muted', theme.colors.textMuted)
  root.style.setProperty('--color-border', theme.colors.border)
  
  // Appliquer les fonts
  root.style.setProperty('--font-heading', theme.fonts.heading)
  root.style.setProperty('--font-body', theme.fonts.body)
}

export default themes
