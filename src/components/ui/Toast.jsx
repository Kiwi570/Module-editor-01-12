// ═══════════════════════════════════════════════════════════════════════════
// TOAST COMPONENT
// Notifications toast avec animations
// ═══════════════════════════════════════════════════════════════════════════

import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, AlertTriangle, Info } from 'lucide-react'
import { useToastStore } from '@/stores/useToastStore'
import { cn } from '@/lib/cn'

const icons = {
  success: Check,
  error: X,
  warning: AlertTriangle,
  info: Info,
}

const styles = {
  success: 'bg-green-50 text-green-800 border-green-200',
  error: 'bg-red-50 text-red-800 border-red-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  info: 'bg-blue-50 text-blue-800 border-blue-200',
}

const iconStyles = {
  success: 'bg-green-100 text-green-600',
  error: 'bg-red-100 text-red-600',
  warning: 'bg-amber-100 text-amber-600',
  info: 'bg-blue-100 text-blue-600',
}

/**
 * Un toast individuel
 */
function ToastItem({ toast }) {
  const removeToast = useToastStore((state) => state.removeToast)
  const Icon = icons[toast.type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg',
        'min-w-[280px] max-w-[400px]',
        styles[toast.type]
      )}
    >
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center',
          iconStyles[toast.type]
        )}
      >
        <Icon className="w-4 h-4" />
      </div>

      <p className="flex-1 text-sm font-medium">{toast.message}</p>

      <button
        onClick={() => removeToast(toast.id)}
        className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

/**
 * Container des toasts
 */
export function Toasts() {
  const toasts = useToastStore((state) => state.toasts)

  return (
    <div className="toast-container">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default Toasts
