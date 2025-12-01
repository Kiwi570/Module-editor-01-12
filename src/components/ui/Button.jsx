// ═══════════════════════════════════════════════════════════════════════════
// BUTTON COMPONENT
// Bouton réutilisable avec variantes
// ═══════════════════════════════════════════════════════════════════════════

import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

const variants = {
  primary: 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-300',
  secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
  outline: 'border-2 border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50',
  ghost: 'text-gray-600 hover:bg-gray-100',
  danger: 'bg-red-500 text-white hover:bg-red-600',
}

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
  icon: 'p-2',
  'icon-sm': 'p-1.5',
  'icon-lg': 'p-3',
}

/**
 * Composant Button réutilisable
 */
export const Button = forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      className,
      disabled,
      loading,
      icon: Icon,
      iconPosition = 'left',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all',
          'focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-[0.98]',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : Icon && iconPosition === 'left' ? (
          <Icon className="w-4 h-4" />
        ) : null}
        
        {children}
        
        {!loading && Icon && iconPosition === 'right' && (
          <Icon className="w-4 h-4" />
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
