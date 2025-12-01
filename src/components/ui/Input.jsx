// ═══════════════════════════════════════════════════════════════════════════
// INPUT COMPONENT
// Champ de texte réutilisable
// ═══════════════════════════════════════════════════════════════════════════

import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

/**
 * Composant Input réutilisable
 */
export const Input = forwardRef(
  (
    {
      label,
      error,
      hint,
      className,
      containerClassName,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn('space-y-1.5', containerClassName)}>
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        
        <div className="relative">
          {LeftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <LeftIcon className="w-4 h-4" />
            </div>
          )}
          
          <input
            ref={ref}
            className={cn(
              'w-full px-3 py-2 text-sm',
              'border border-gray-200 rounded-lg',
              'bg-white text-gray-900 placeholder:text-gray-400',
              'focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent',
              'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
              'transition-all',
              LeftIcon && 'pl-10',
              RightIcon && 'pr-10',
              error && 'border-red-500 focus:ring-red-500',
              className
            )}
            {...props}
          />
          
          {RightIcon && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <RightIcon className="w-4 h-4" />
            </div>
          )}
        </div>
        
        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}
        
        {hint && !error && (
          <p className="text-xs text-gray-500">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
