// ═══════════════════════════════════════════════════════════════════════════
// EXPORT IMPORT MODAL - Modal pour exporter/importer les données
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Upload, Copy, Check, FileJson, AlertCircle } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { useToastStore } from '@/stores/useToastStore'
import { exportToJSON, importFromJSON, downloadJSON } from '@/lib/exportImport'

export function ExportImportModal() {
  const { activeModal, closeModal } = useEditorStore()
  const { data, setData } = useSiteStore()
  const { success, error } = useToastStore()
  
  const [activeTab, setActiveTab] = useState('export')
  const [copied, setCopied] = useState(false)
  const [importText, setImportText] = useState('')
  const [importError, setImportError] = useState('')
  const fileInputRef = useRef(null)

  const isOpen = activeModal === 'exportImport'

  const jsonString = exportToJSON(data)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString)
      setCopied(true)
      success('JSON copie dans le presse-papier')
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      error('Erreur lors de la copie')
    }
  }

  const handleDownload = () => {
    const filename = (data.name || 'site').toLowerCase().replace(/\s+/g, '-') + '.json'
    downloadJSON(data, filename)
    success('Fichier telecharge')
  }

  const handleImportText = () => {
    setImportError('')
    const result = importFromJSON(importText)
    
    if (result.success) {
      setData(result.data)
      success('Site importe avec succes')
      closeModal()
    } else {
      setImportError(result.error)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const content = event.target?.result
      if (typeof content === 'string') {
        setImportText(content)
        setImportError('')
      }
    }
    reader.onerror = () => {
      setImportError('Erreur lors de la lecture du fichier')
    }
    reader.readAsText(file)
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
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[80vh] bg-white rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-3">
                <FileJson size={24} className="text-purple-500" />
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Export / Import</h2>
                  <p className="text-sm text-gray-500">Sauvegardez ou restaurez votre site</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="p-2 rounded-lg hover:bg-gray-100 text-gray-400"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('export')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'export'
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Download size={16} />
                Exporter
              </button>
              <button
                onClick={() => setActiveTab('import')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'import'
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Upload size={16} />
                Importer
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'export' ? (
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <button
                      onClick={handleDownload}
                      className="flex-1 flex items-center justify-center gap-2 py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-colors"
                    >
                      <Download size={18} />
                      Telecharger JSON
                    </button>
                    <button
                      onClick={handleCopy}
                      className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                    >
                      {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                      {copied ? 'Copie !' : 'Copier'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Apercu JSON
                    </label>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-xs overflow-auto max-h-64 font-mono">
                      {jsonString}
                    </pre>
                  </div>

                  <p className="text-xs text-gray-500">
                    Ce fichier contient toutes les donnees de votre site : sections, contenus, styles et theme.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* File upload */}
                  <div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".json"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-gray-200 rounded-xl font-medium text-gray-600 hover:border-purple-400 hover:bg-purple-50 transition-all"
                    >
                      <Upload size={20} />
                      Choisir un fichier JSON
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">ou collez le JSON</span>
                    </div>
                  </div>

                  <textarea
                    value={importText}
                    onChange={(e) => {
                      setImportText(e.target.value)
                      setImportError('')
                    }}
                    placeholder='{"name": "Mon Site", ...}'
                    className="w-full h-48 px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  />

                  {importError && (
                    <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                      <AlertCircle size={16} />
                      {importError}
                    </div>
                  )}

                  <button
                    onClick={handleImportText}
                    disabled={!importText.trim()}
                    className="w-full py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Importer
                  </button>

                  <p className="text-xs text-gray-500">
                    Attention : l'import remplacera toutes les donnees actuelles de votre site.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ExportImportModal
