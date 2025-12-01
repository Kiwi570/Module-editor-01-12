// IconPicker - Sélecteur d'icônes Lucide

import { useState } from 'react'
import * as Icons from 'lucide-react'

const popularIcons = [
  'Star', 'Heart', 'Check', 'X', 'Plus', 'Minus',
  'User', 'Users', 'Mail', 'Phone', 'MapPin', 'Clock',
  'Calendar', 'Settings', 'Home', 'Search', 'Menu', 'ChevronRight',
  'ArrowRight', 'ExternalLink', 'Download', 'Upload', 'Share',
  'Award', 'Target', 'Zap', 'Sparkles', 'Flame', 'Sun', 'Moon',
  'Coffee', 'Gift', 'Camera', 'Image', 'Video', 'Music',
  'Headphones', 'Mic', 'Volume2', 'Play', 'Pause',
  'Shield', 'Lock', 'Key', 'Eye', 'EyeOff',
  'ThumbsUp', 'MessageCircle', 'Bell', 'Bookmark',
  'Folder', 'File', 'FileText', 'Clipboard',
  'CreditCard', 'DollarSign', 'TrendingUp', 'BarChart',
  'Activity', 'Leaf', 'Flower', 'Mountain', 'Waves',
]

export function IconPicker({ label, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')

  const CurrentIcon = Icons[value] || Icons.Star

  const filteredIcons = popularIcons.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-3 w-full p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
      >
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <CurrentIcon size={20} className="text-purple-600" />
        </div>
        <span className="text-sm text-gray-700">{value || 'Choisir une icone'}</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 shadow-xl max-h-[80vh] flex flex-col">
            <h3 className="font-semibold text-gray-900 mb-4">Choisir une icone</h3>
            
            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
              autoFocus
            />

            {/* Icons grid */}
            <div className="grid grid-cols-6 gap-2 overflow-y-auto flex-1">
              {filteredIcons.map((iconName) => {
                const Icon = Icons[iconName]
                if (!Icon) return null
                return (
                  <button
                    key={iconName}
                    onClick={() => {
                      onChange(iconName)
                      setIsOpen(false)
                    }}
                    className={`p-3 rounded-lg transition-colors ${
                      value === iconName
                        ? 'bg-purple-100 text-purple-600'
                        : 'hover:bg-gray-100 text-gray-600'
                    }`}
                    title={iconName}
                  >
                    <Icon size={20} />
                  </button>
                )
              })}
            </div>

            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 w-full py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default IconPicker
