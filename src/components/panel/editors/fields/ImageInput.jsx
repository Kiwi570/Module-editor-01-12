// ImageInput - Champ d'image avec ImagePicker

import { useState } from 'react'
import { Image, X } from 'lucide-react'
import { ImagePicker } from '@/components/ui/ImagePicker'

export function ImageInput({ label, value, onChange }) {
  const [showPicker, setShowPicker] = useState(false)

  const handleClear = (e) => {
    e.stopPropagation()
    onChange('')
  }

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}

      {value ? (
        <div 
          className="relative group cursor-pointer"
          onClick={() => setShowPicker(true)}
        >
          <img
            src={value}
            alt="Preview"
            className="w-full h-32 object-cover rounded-lg border border-gray-200"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Image+non+trouvee'
            }}
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
            <span className="text-white text-sm font-medium">Changer</span>
          </div>
          <button
            onClick={handleClear}
            className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100"
          >
            <X size={14} className="text-gray-600" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowPicker(true)}
          className="w-full h-32 border-2 border-dashed border-gray-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all"
        >
          <Image size={24} className="text-gray-400 mb-2" />
          <span className="text-sm text-gray-500">Ajouter une image</span>
        </button>
      )}

      <ImagePicker
        isOpen={showPicker}
        onClose={() => setShowPicker(false)}
        onSelect={onChange}
        currentImage={value}
      />
    </div>
  )
}

export default ImageInput
