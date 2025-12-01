// ═══════════════════════════════════════════════════════════════════════════
// IMAGE PICKER - Sélecteur d'images avec Unsplash
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useEffect } from 'react'
import { X, Search, Image, Link, Loader2 } from 'lucide-react'

// Images par défaut (fallback si pas d'API key)
const DEFAULT_IMAGES = [
  { id: '1', url: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800', thumb: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400', alt: 'Yoga pose' },
  { id: '2', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800', thumb: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', alt: 'Meditation' },
  { id: '3', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800', thumb: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400', alt: 'Beach yoga' },
  { id: '4', url: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800', thumb: 'https://images.unsplash.com/photo-1588286840104-8957b019727f?w=400', alt: 'Yoga class' },
  { id: '5', url: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800', thumb: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400', alt: 'Yoga mat' },
  { id: '6', url: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800', thumb: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=400', alt: 'Stretching' },
  { id: '7', url: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=800', thumb: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=400', alt: 'Yoga studio' },
  { id: '8', url: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?w=800', thumb: 'https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539?w=400', alt: 'Wellness' },
  { id: '9', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', thumb: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', alt: 'Portrait homme' },
  { id: '10', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800', thumb: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400', alt: 'Portrait femme' },
  { id: '11', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800', thumb: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', alt: 'Business woman' },
  { id: '12', url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800', thumb: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', alt: 'Business man' },
]

// Categories de recherche rapide
const QUICK_SEARCHES = [
  { label: 'Yoga', query: 'yoga' },
  { label: 'Meditation', query: 'meditation' },
  { label: 'Wellness', query: 'wellness spa' },
  { label: 'Nature', query: 'nature calm' },
  { label: 'Portrait', query: 'portrait professional' },
  { label: 'Studio', query: 'fitness studio' },
]

export function ImagePicker({ isOpen, onClose, onSelect, currentImage }) {
  const [activeTab, setActiveTab] = useState('gallery')
  const [search, setSearch] = useState('')
  const [images, setImages] = useState(DEFAULT_IMAGES)
  const [loading, setLoading] = useState(false)
  const [urlValue, setUrlValue] = useState('')

  // Reset quand on ouvre
  useEffect(() => {
    if (isOpen) {
      setImages(DEFAULT_IMAGES)
      setSearch('')
      setUrlValue(currentImage || '')
    }
  }, [isOpen, currentImage])

  // Recherche Unsplash (simulation avec images par defaut)
  const handleSearch = async (query) => {
    if (!query.trim()) {
      setImages(DEFAULT_IMAGES)
      return
    }

    setLoading(true)
    
    // Simulation de recherche (filtrage des images par defaut)
    // En production, vous connecteriez l'API Unsplash ici
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const filtered = DEFAULT_IMAGES.filter(img => 
      img.alt.toLowerCase().includes(query.toLowerCase())
    )
    
    // Si pas de resultats, afficher des images yoga par defaut
    setImages(filtered.length > 0 ? filtered : DEFAULT_IMAGES.slice(0, 6))
    setLoading(false)
  }

  const handleQuickSearch = (query) => {
    setSearch(query)
    handleSearch(query)
  }

  const handleSelectImage = (url) => {
    onSelect(url)
    onClose()
  }

  const handleUrlSubmit = () => {
    if (urlValue.trim()) {
      onSelect(urlValue.trim())
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">Choisir une image</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'gallery'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Image size={16} />
            Galerie
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
              activeTab === 'url'
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Link size={16} />
            URL
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'gallery' ? (
            <div className="p-4">
              {/* Search */}
              <div className="relative mb-4">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch(search)}
                  placeholder="Rechercher des images..."
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              {/* Quick searches */}
              <div className="flex flex-wrap gap-2 mb-4">
                {QUICK_SEARCHES.map((item) => (
                  <button
                    key={item.query}
                    onClick={() => handleQuickSearch(item.query)}
                    className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                      search === item.query
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Images grid */}
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 size={32} className="animate-spin text-purple-500" />
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {images.map((image) => (
                    <button
                      key={image.id}
                      onClick={() => handleSelectImage(image.url)}
                      className="group relative aspect-square rounded-xl overflow-hidden border-2 border-transparent hover:border-purple-500 transition-all"
                    >
                      <img
                        src={image.thumb}
                        alt={image.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                      {currentImage === image.url && (
                        <div className="absolute inset-0 bg-purple-500/30 flex items-center justify-center">
                          <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Credit */}
              <p className="text-xs text-gray-400 text-center mt-4">
                Images fournies par Unsplash
              </p>
            </div>
          ) : (
            <div className="p-6">
              <div className="max-w-md mx-auto">
                <p className="text-sm text-gray-600 mb-4">
                  Collez l'URL d'une image depuis le web
                </p>
                
                <input
                  type="url"
                  value={urlValue}
                  onChange={(e) => setUrlValue(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
                  autoFocus
                />

                {/* Preview */}
                {urlValue && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-2">Apercu :</p>
                    <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                      <img
                        src={urlValue}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                  </div>
                )}

                <button
                  onClick={handleUrlSubmit}
                  disabled={!urlValue.trim()}
                  className="w-full py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Utiliser cette image
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ImagePicker
