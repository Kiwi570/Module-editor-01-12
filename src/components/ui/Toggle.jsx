// ═══════════════════════════════════════════════════════════════════════════
// TOGGLE COMPONENT
// Interrupteur on/off
// ═══════════════════════════════════════════════════════════════════════════

import { cn } from '@/lib/cn'

/**
 * Composant Toggle (switch) réutilisable
 */
export function Toggle({
  checked,
  onChange,
  label,
  disabled,
  size = 'md',
  className,
}) {
  const sizes = {
    sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'translate-x-4' },
    md: { track: 'w-11 h-6', thumb: 'w-4 h-4', translate: 'translate-x-5' },
    lg: { track: 'w-14 h-7', thumb: 'w-5 h-5', translate: 'translate-x-7' },
  }

  const s = sizes[size]

  return (
    <label
      className={cn(
        'flex items-center gap-3 cursor-pointer',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          'relative inline-flex shrink-0 rounded-full transition-colors duration-200',
          s.track,
          checked ? 'bg-violet-500' : 'bg-gray-200'
        )}
      >
        <span
          className={cn(
            'absolute top-1 left-1 rounded-full bg-white shadow transition-transform duration-200',
            s.thumb,
            checked && s.translate
          )}
        />
      </button>
      
      {label && (
        <span className="text-sm text-gray-700">{label}</span>
      )}
    </label>
  )
}

export default Toggle
