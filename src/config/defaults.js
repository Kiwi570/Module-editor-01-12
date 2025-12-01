// ═══════════════════════════════════════════════════════════════════════════
// DONNÉES PAR DÉFAUT - Yoga Editor V32
// Structure initiale d'un nouveau site
// ═══════════════════════════════════════════════════════════════════════════

import { sections } from './sections'

/**
 * Génère un ID unique
 */
export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Crée une nouvelle section à partir de sa config
 */
export function createSection(type) {
  const config = sections[type]
  if (!config) return null
  
  return {
    id: generateId(type),
    type,
    visible: true,
    variant: config.variants[0]?.id || 'classic',
    content: { ...config.defaultContent },
    items: config.defaultItems ? [...config.defaultItems.map(item => ({ ...item, id: generateId('item') }))] : [],
    styles: {},
  }
}

/**
 * Données par défaut d'un nouveau site
 */
export const defaultSiteData = {
  // Méta
  id: generateId('site'),
  name: 'Mon Studio Yoga',
  description: 'Studio de yoga et méditation',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),

  // Thème
  theme: {
    id: 'zen',
    customColors: {},
  },

  // Header
  header: {
    visible: true,
    variant: 'classic',
    content: { ...sections.header.defaultContent },
    items: [...sections.header.defaultItems],
    styles: {},
  },

  // Sections principales
  sections: [
    {
      id: generateId('hero'),
      type: 'hero',
      visible: true,
      variant: 'classic',
      content: { ...sections.hero.defaultContent },
      items: [],
      styles: {},
    },
    {
      id: generateId('services'),
      type: 'services',
      visible: true,
      variant: 'grid',
      content: { ...sections.services.defaultContent },
      items: [...sections.services.defaultItems.map(item => ({ ...item, id: generateId('item') }))],
      styles: {},
    },
    {
      id: generateId('about'),
      type: 'about',
      visible: true,
      variant: 'imageLeft',
      content: { ...sections.about.defaultContent },
      items: [],
      styles: {},
    },
    {
      id: generateId('testimonials'),
      type: 'testimonials',
      visible: true,
      variant: 'grid',
      content: { ...sections.testimonials.defaultContent },
      items: [...sections.testimonials.defaultItems.map(item => ({ ...item, id: generateId('item') }))],
      styles: {},
    },
    {
      id: generateId('pricing'),
      type: 'pricing',
      visible: true,
      variant: 'cards',
      content: { ...sections.pricing.defaultContent },
      items: [...sections.pricing.defaultItems.map(item => ({ ...item, id: generateId('item') }))],
      styles: {},
    },
    {
      id: generateId('contact'),
      type: 'contact',
      visible: true,
      variant: 'split',
      content: { ...sections.contact.defaultContent },
      items: [],
      styles: {},
    },
  ],

  // Footer
  footer: {
    visible: true,
    variant: 'simple',
    content: { ...sections.footer.defaultContent },
    items: [...sections.footer.defaultItems],
    styles: {},
  },
}

/**
 * Crée un nouveau site vide (template minimal)
 */
export function createEmptySite() {
  return {
    id: generateId('site'),
    name: 'Nouveau Site',
    description: '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    theme: {
      id: 'zen',
      customColors: {},
    },
    header: {
      visible: true,
      variant: 'classic',
      content: { ...sections.header.defaultContent },
      items: [...sections.header.defaultItems],
      styles: {},
    },
    sections: [
      createSection('hero'),
    ],
    footer: {
      visible: true,
      variant: 'simple',
      content: { ...sections.footer.defaultContent },
      items: [...sections.footer.defaultItems],
      styles: {},
    },
  }
}

export default defaultSiteData
