// ═══════════════════════════════════════════════════════════════════════════
// CATALOGUE D'ICÔNES - Yoga Editor V32
// Icônes Lucide organisées par catégorie
// ═══════════════════════════════════════════════════════════════════════════

export const iconCategories = {
  yoga: {
    name: 'Yoga & Bien-être',
    emoji: '🧘',
    icons: ['Flower2', 'Leaf', 'Sun', 'Moon', 'Wind', 'Sparkles', 'Heart', 'Star', 'Flame', 'Droplets', 'CloudSun', 'Sunrise']
  },
  
  fitness: {
    name: 'Sport & Fitness',
    emoji: '💪',
    icons: ['Dumbbell', 'Timer', 'Activity', 'Target', 'Trophy', 'Medal', 'Zap', 'TrendingUp', 'Footprints', 'Bike']
  },
  
  business: {
    name: 'Business',
    emoji: '💼',
    icons: ['Users', 'Calendar', 'Clock', 'Award', 'Briefcase', 'Building', 'Wallet', 'CreditCard', 'BarChart', 'PieChart']
  },
  
  communication: {
    name: 'Communication',
    emoji: '💬',
    icons: ['Mail', 'Phone', 'MapPin', 'MessageCircle', 'Send', 'Bell', 'Megaphone', 'Share2', 'AtSign', 'Inbox']
  },
  
  media: {
    name: 'Médias',
    emoji: '📷',
    icons: ['Image', 'Camera', 'Video', 'Music', 'Mic', 'Play', 'Film', 'Tv', 'Radio', 'Podcast']
  },
  
  tech: {
    name: 'Tech',
    emoji: '💻',
    icons: ['Globe', 'Wifi', 'Smartphone', 'Laptop', 'Settings', 'Code', 'Database', 'Cloud', 'Lock', 'Shield']
  },
  
  navigation: {
    name: 'Navigation',
    emoji: '🧭',
    icons: ['Home', 'Search', 'Menu', 'ArrowRight', 'ArrowLeft', 'ChevronRight', 'ExternalLink', 'Link', 'Bookmark', 'Compass']
  },
  
  actions: {
    name: 'Actions',
    emoji: '✅',
    icons: ['Check', 'X', 'Plus', 'Minus', 'Edit', 'Trash2', 'Download', 'Upload', 'RefreshCw', 'Eye', 'Copy', 'Save']
  },
}

/**
 * Icônes les plus populaires (affichées par défaut)
 */
export const popularIcons = [
  'Flower2', 'Heart', 'Star', 'Sun', 'Moon', 'Wind',
  'Users', 'Calendar', 'Award', 'Check', 'Mail', 'Phone',
  'Sparkles', 'Target', 'Clock', 'MapPin', 'Globe', 'Zap'
]

/**
 * Toutes les icônes en liste plate
 */
export const allIcons = Object.values(iconCategories).flatMap(cat => cat.icons)

/**
 * Recherche d'icônes par nom
 */
export function searchIcons(query) {
  if (!query) return popularIcons
  const lowerQuery = query.toLowerCase()
  return allIcons.filter(icon => icon.toLowerCase().includes(lowerQuery))
}

/**
 * Récupère les icônes d'une catégorie
 */
export function getIconsByCategory(categoryId) {
  return iconCategories[categoryId]?.icons || []
}

export default iconCategories
