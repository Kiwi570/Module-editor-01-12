// ═══════════════════════════════════════════════════════════════════════════
// SITE SETTINGS
// Paramètres généraux du site (nom, description, export/import)
// ═══════════════════════════════════════════════════════════════════════════

import { useRef } from 'react'
import { Download, Upload, Globe, FileText } from 'lucide-react'
import { useSiteStore } from '@/stores/useSiteStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useToastStore } from '@/stores/useToastStore'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

/**
 * Paramètres du site
 */
export function SiteSettings() {
  const { data, updateSiteInfo, setData } = useSiteStore()
  const { saveState, clear: clearHistory } = useHistoryStore()
  const { success, error } = useToastStore()
  const fileInputRef = useRef(null)

  const handleNameChange = (e) => {
    saveState()
    updateSiteInfo({ name: e.target.value })
  }

  const handleDescriptionChange = (e) => {
    saveState()
    updateSiteInfo({ description: e.target.value })
  }

  // Export du projet en JSON
  const handleExport = () => {
    try {
      const json = JSON.stringify(data, null, 2)
      const blob = new Blob([json], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const a = document.createElement('a')
      a.href = url
      a.download = `${data.name.toLowerCase().replace(/\s+/g, '-')}-backup.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      
      success('Projet exporté avec succès')
    } catch (err) {
      error('Erreur lors de l\'export')
      console.error(err)
    }
  }

  // Import d'un projet JSON
  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result)
        
        // Validation basique
        if (!imported.sections || !imported.theme) {
          throw new Error('Format de fichier invalide')
        }

        saveState()
        setData(imported)
        clearHistory()
        success('Projet importé avec succès')
      } catch (err) {
        error('Fichier invalide')
        console.error(err)
      }
    }
    reader.readAsText(file)
    
    // Reset l'input
    e.target.value = ''
  }

  return (
    <div className="p-4 space-y-6">
      {/* Informations du site */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <Globe size={14} />
          Informations du site
        </h3>

        <Input
          label="Nom du site"
          value={data.name}
          onChange={handleNameChange}
          placeholder="Mon Studio Yoga"
        />

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-gray-700">
            Description (SEO)
          </label>
          <textarea
            value={data.description}
            onChange={handleDescriptionChange}
            placeholder="Une courte description pour les moteurs de recherche..."
            rows={3}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
          />
          <p className="text-xs text-gray-500">
            {data.description.length}/160 caractères recommandés
          </p>
        </div>
      </div>

      {/* Export / Import */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <FileText size={14} />
          Sauvegarde du projet
        </h3>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="md"
            icon={Download}
            onClick={handleExport}
            className="w-full"
          >
            Exporter
          </Button>

          <Button
            variant="outline"
            size="md"
            icon={Upload}
            onClick={() => fileInputRef.current?.click()}
            className="w-full"
          >
            Importer
          </Button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
        </div>

        <p className="text-xs text-gray-500">
          Exportez votre projet pour le sauvegarder ou le transférer sur un autre appareil.
        </p>
      </div>

      {/* Statistiques */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-800">Statistiques</h3>
        
        <div className="grid grid-cols-2 gap-2">
          <StatCard 
            label="Sections" 
            value={data.sections.length} 
          />
          <StatCard 
            label="Thème" 
            value={data.theme.id} 
          />
          <StatCard 
            label="Créé le" 
            value={new Date(data.createdAt).toLocaleDateString('fr-FR')} 
          />
          <StatCard 
            label="Modifié le" 
            value={new Date(data.updatedAt).toLocaleDateString('fr-FR')} 
          />
        </div>
      </div>
    </div>
  )
}

/**
 * Carte de statistique
 */
function StatCard({ label, value }) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm font-semibold text-gray-800 capitalize">{value}</p>
    </div>
  )
}

export default SiteSettings
