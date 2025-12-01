// ═══════════════════════════════════════════════════════════════════════════
// PUBLISH MODAL
// Modal pour publier / exporter le site
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, ExternalLink, Copy, Check, Rocket } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useToastStore } from '@/stores/useToastStore'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/cn'

/**
 * Modal de publication
 */
export function PublishModal() {
  const { activeModal, closeModal } = useEditorStore()
  const { success, info } = useToastStore()
  const [copied, setCopied] = useState(false)

  const isOpen = activeModal === 'publish'

  const handleDownload = () => {
    // TODO: Implémenter dans Phase 6
    info('Export HTML à venir dans la Phase 6')
    closeModal()
  }

  const handlePreview = () => {
    // TODO: Implémenter dans Phase 6
    info('Prévisualisation à venir dans la Phase 6')
  }

  const handleCopy = () => {
    // TODO: Implémenter dans Phase 6
    setCopied(true)
    success('Fonctionnalité à venir')
    setTimeout(() => setCopied(false), 2000)
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header avec gradient */}
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 px-6 py-8 text-white text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-2xl flex items-center justify-center">
                <Rocket size={32} />
              </div>
              <h2 className="text-xl font-bold mb-1">Publier votre site</h2>
              <p className="text-sm text-white/80">Exportez votre site en HTML</p>
            </div>

            {/* Options */}
            <div className="p-6 space-y-3">
              <PublishOption
                icon={Download}
                title="Télécharger HTML"
                description="Fichier HTML autonome prêt à héberger"
                onClick={handleDownload}
              />
              
              <PublishOption
                icon={ExternalLink}
                title="Prévisualiser"
                description="Ouvrir dans un nouvel onglet"
                onClick={handlePreview}
              />
              
              <PublishOption
                icon={copied ? Check : Copy}
                title="Copier le code"
                description="Copier le code HTML dans le presse-papier"
                onClick={handleCopy}
              />
            </div>

            {/* Footer */}
            <div className="px-6 pb-6">
              <button
                onClick={closeModal}
                className="w-full py-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
              >
                Annuler
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/**
 * Option de publication
 */
function PublishOption({ icon: Icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-violet-200 hover:bg-violet-50 transition-all text-left"
    >
      <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center flex-shrink-0">
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
    </button>
  )
}

export default PublishModal
