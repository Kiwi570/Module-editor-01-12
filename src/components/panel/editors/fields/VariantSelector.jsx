// VariantSelector - Sélecteur de variantes visuelles

import { cn } from '@/lib/cn'

export function VariantSelector({ variants, current, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Variante
      </label>
      <div className="grid grid-cols-2 gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onChange(variant.id)}
            className={cn(
              'flex items-center gap-2 p-3 border rounded-lg text-left transition-all',
              current === variant.id
                ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            )}
          >
            <span className="text-lg">{variant.icon || '📦'}</span>
            <span className="text-sm font-medium text-gray-900">{variant.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default VariantSelector
