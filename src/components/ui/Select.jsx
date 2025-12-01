// ═══════════════════════════════════════════════════════════════════════════
// SELECT COMPONENT
// Menu déroulant personnalisé
// ═══════════════════════════════════════════════════════════════════════════

import { cn } from '@/lib/cn'

/**
 * Composant Select réutilisable
 */
export function Select({
  value,
  onChange,
  options,
  label,
  placeholder = 'Sélectionner...',
  disabled,
  className,
  containerClassName,
}) {
  return (
    <div className={cn('space-y-1.5', containerClassName)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={cn(
          'w-full px-3 py-2 text-sm',
          'border border-gray-200 rounded-lg',
          'bg-white text-gray-900',
          'focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent',
          'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
          'cursor-pointer transition-all',
          'appearance-none bg-no-repeat bg-right',
          className
        )}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundSize: '1.25rem',
          backgroundPosition: 'right 0.5rem center',
          paddingRight: '2.5rem',
        }}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

/**
 * Composant Select visuel avec boutons (pour petits groupes)
 */
export function SelectButtons({
  value,
  onChange,
  options,
  label,
  disabled,
  columns = 'auto',
  className,
}) {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div
        className={cn(
          'grid gap-1.5',
          columns === 'auto' && 'grid-cols-2 sm:grid-cols-3',
          typeof columns === 'number' && `grid-cols-${columns}`
        )}
      >
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange(option.id)}
            className={cn(
              'px-3 py-2 text-xs font-medium rounded-lg border-2 transition-all',
              value === option.id
                ? 'border-violet-500 bg-violet-50 text-violet-700'
                : 'border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Select
