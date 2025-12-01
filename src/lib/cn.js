import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combine les classes avec clsx et merge les classes Tailwind
 * @param  {...any} inputs - Classes à combiner
 * @returns {string} - Classes combinées
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
