// ═══════════════════════════════════════════════════════════════════════════
// EXPORT / IMPORT - Utilitaires pour sauvegarder et restaurer les données
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Exporte les données du site en JSON formaté
 */
export function exportToJSON(data) {
  try {
    return JSON.stringify(data, null, 2)
  } catch (e) {
    console.error('Erreur export JSON:', e)
    return '{}'
  }
}

/**
 * Importe et valide les données JSON
 */
export function importFromJSON(jsonString) {
  try {
    const data = JSON.parse(jsonString)
    
    // Validation basique
    if (!data || typeof data !== 'object') {
      return { success: false, error: 'Format JSON invalide' }
    }

    // Vérifier les champs requis
    if (!data.sections || !Array.isArray(data.sections)) {
      return { success: false, error: 'Le fichier ne contient pas de sections valides' }
    }

    // Validation des sections
    for (const section of data.sections) {
      if (!section.id || !section.type) {
        return { success: false, error: 'Une ou plusieurs sections sont invalides' }
      }
    }

    // Vérifier header et footer
    if (!data.header || !data.footer) {
      return { success: false, error: 'Header ou Footer manquant' }
    }

    return { success: true, data }
  } catch (e) {
    console.error('Erreur import JSON:', e)
    return { success: false, error: 'JSON invalide : ' + e.message }
  }
}

/**
 * Télécharge les données en fichier JSON
 */
export function downloadJSON(data, filename = 'site.json') {
  try {
    const jsonString = exportToJSON(data)
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    URL.revokeObjectURL(url)
  } catch (e) {
    console.error('Erreur téléchargement:', e)
  }
}

/**
 * Lit un fichier JSON uploadé
 */
export function readJSONFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (event) => {
      try {
        const content = event.target?.result
        if (typeof content === 'string') {
          resolve(content)
        } else {
          reject(new Error('Contenu invalide'))
        }
      } catch (e) {
        reject(e)
      }
    }
    
    reader.onerror = () => {
      reject(new Error('Erreur de lecture du fichier'))
    }
    
    reader.readAsText(file)
  })
}

export default {
  exportToJSON,
  importFromJSON,
  downloadJSON,
  readJSONFile,
}
