// ═══════════════════════════════════════════════════════════════════════════
// PAIRINGS TYPOGRAPHIQUES - Yoga Editor V32
// Combinaisons de fonts harmonieuses
// ═══════════════════════════════════════════════════════════════════════════

export const fontPairings = [
  {
    id: 'elegant',
    name: 'Élégant',
    description: 'Classique et raffiné',
    heading: 'Playfair Display',
    body: 'Inter',
  },
  {
    id: 'modern',
    name: 'Moderne',
    description: 'Clean et professionnel',
    heading: 'Montserrat',
    body: 'Inter',
  },
  {
    id: 'soft',
    name: 'Doux',
    description: 'Friendly et accessible',
    heading: 'Poppins',
    body: 'Inter',
  },
  {
    id: 'literary',
    name: 'Littéraire',
    description: 'Traditionnel et sérieux',
    heading: 'Cormorant Garamond',
    body: 'Inter',
  },
  {
    id: 'warm',
    name: 'Chaleureux',
    description: 'Accueillant et humain',
    heading: 'Lora',
    body: 'Inter',
  },
  {
    id: 'minimal',
    name: 'Minimaliste',
    description: 'Ultra épuré',
    heading: 'Inter',
    body: 'Inter',
  },
]

/**
 * Liste des fonts disponibles pour les headings
 */
export const headingFonts = [
  'Playfair Display',
  'Montserrat',
  'Poppins',
  'Cormorant Garamond',
  'Lora',
  'Inter',
]

/**
 * Liste des fonts disponibles pour le body
 */
export const bodyFonts = [
  'Inter',
  'Poppins',
  'Montserrat',
  'Lora',
]

/**
 * Récupère un pairing par ID
 */
export function getFontPairing(pairingId) {
  return fontPairings.find(p => p.id === pairingId) || fontPairings[0]
}

export default fontPairings
