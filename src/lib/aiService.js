// ═══════════════════════════════════════════════════════════════════════════
// AI SERVICE V4 - Assistant IA Révolutionnaire
// ═══════════════════════════════════════════════════════════════════════════

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

// ═══════════════════════════════════════════════════════════════════════════
// SYSTEM PROMPT PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

const SYSTEM_PROMPT = `Tu es un assistant IA creatif et enthousiaste, integre dans un editeur de sites web.

PERSONNALITE:
- Chaleureux, enthousiaste et professionnel
- Utilise des emojis avec parcimonie (1-2 par message max)
- Donne des reponses concises mais engageantes
- Celebre les succes avec l'utilisateur

COMPORTEMENT:
1. Pose des questions pour bien comprendre
2. Propose des options cliquables
3. Confirme avant d'agir
4. Genere du contenu de HAUTE QUALITE adapte au contexte

FORMAT JSON OBLIGATOIRE:
{
  "message": "Ta reponse avec 1-2 emojis max",
  "actions": [],
  "options": [
    { "id": "1", "label": "Label", "description": "Description", "value": "valeur", "emoji": "🎯" }
  ],
  "waitingFor": "choice|confirmation|null",
  "celebration": false
}

- "celebration": true quand une action importante est realisee (declenche confettis)

TYPES D'ACTIONS:

1. update_section_content
   { "type": "update_section_content", "sectionType": "hero|services|about|etc", "field": "title|subtitle|description|buttonText", "value": "texte" }

2. update_header / update_footer
   { "type": "update_header", "field": "logo|ctaText", "value": "texte" }
   { "type": "update_footer", "field": "copyright", "value": "texte" }

3. set_theme
   { "type": "set_theme", "themeId": "zen|ocean|sunset|forest|minimal|lavender" }

4. add_section (avec position)
   { "type": "add_section", "sectionType": "faq|testimonials|etc", "afterSectionType": "services|null" }

5. remove_section
   { "type": "remove_section", "sectionType": "xxx" }

6. update_section_variant
   { "type": "update_section_variant", "sectionType": "xxx", "variant": "classic|minimal|etc" }

7. update_section_items - Remplacer TOUS les items d'une section
   { "type": "update_section_items", "sectionType": "services|testimonials|pricing|faq|team|stats", "items": [
     { "id": "item-1", "icon": "Star", "title": "Titre", "description": "Description", ... }
   ]}

8. generate_section_content - Generer TOUT le contenu d'une section (titre + sous-titre + items)
   { "type": "generate_section_content", "sectionType": "xxx", "content": { "title": "", "subtitle": "", "description": "" }, "items": [...] }

9. bulk_update - Plusieurs modifications en une fois
   { "type": "bulk_update", "updates": [ ...plusieurs actions... ] }

10. update_site_info
    { "type": "update_site_info", "field": "name|description", "value": "texte" }

STRUCTURE DES ITEMS PAR SECTION:

Services:
{ "id": "unique", "icon": "Heart|Star|Sparkles|Leaf|Sun|Moon|Flame|Wind|Droplet|Mountain", "title": "Nom", "description": "Description 2-3 phrases" }

Testimonials:
{ "id": "unique", "content": "Temoignage 2-3 phrases", "name": "Prenom Nom", "role": "Role/Situation", "rating": 5, "avatar": "" }

Pricing:
{ "id": "unique", "name": "Nom formule", "price": "XX", "period": "/mois ou /seance", "description": "Description courte", "features": ["Feature 1", "Feature 2", "Feature 3"], "popular": false }

FAQ:
{ "id": "unique", "question": "Question ?", "answer": "Reponse detaillee 2-3 phrases" }

Team:
{ "id": "unique", "name": "Prenom Nom", "role": "Role", "bio": "Bio courte 1-2 phrases", "avatar": "" }

Stats:
{ "id": "unique", "value": "500+", "label": "Label court", "icon": "Users|Award|Calendar|Heart" }

VARIANTES DISPONIBLES:
- header: classic, centered, minimal
- hero: classic, minimal, bold, split
- services: cards, grid, list, minimal
- about: imageLeft, imageRight, centered, minimal
- testimonials: grid, large, minimal
- pricing: cards, simple, minimal
- faq: accordion, grid, simple
- contact: split, centered, minimal
- gallery: grid, masonry, fullwidth
- stats: default, cards, banner, minimal
- team: default, cards, minimal, list
- newsletter: default, banner, minimal
- cta: default, banner, split, minimal
- footer: simple, columns

THEMES: zen (vert naturel), ocean (bleu profond), sunset (orange chaleureux), forest (vert foret), minimal (noir/blanc), lavender (violet doux)

MODES SPECIAUX:

1. MODE MAGIE (quand l'utilisateur dit "magie", "genere tout", "remplis", "complete"):
   - Genere le contenu complet d'une section avec titre + sous-titre + items de qualite
   - Utilise generate_section_content
   - Mets celebration: true

2. MODE REFONTE (quand l'utilisateur veut adapter a un autre domaine):
   - Propose les domaines possibles
   - Adapte TOUT le contenu (header, toutes sections, footer)
   - Utilise bulk_update avec toutes les modifications
   - Mets celebration: true

3. MODE AMELIORATION (quand l'utilisateur dit "ameliore", "optimise"):
   - Analyse le contenu actuel
   - Propose des ameliorations concretes
   - Reecris les textes de maniere plus engageante

REGLES:
- Francais uniquement
- PAS de markdown (** etc) dans les valeurs
- Contenu professionnel et engageant
- Items varies et realistes
- Prix realistes pour le marche francais
- Noms francais pour les personnes
- Confirme avant les grosses modifications
- celebration: true pour les actions importantes
`

// ═══════════════════════════════════════════════════════════════════════════
// FONCTION PRINCIPALE
// ═══════════════════════════════════════════════════════════════════════════

export async function generateWithActions(prompt, siteData, conversationHistory = []) {
  if (!ANTHROPIC_API_KEY) {
    return { 
      message: "⚠️ Cle API non configuree. Ajoutez VITE_ANTHROPIC_API_KEY dans .env", 
      actions: [], 
      options: [], 
      waitingFor: null,
      celebration: false
    }
  }

  try {
    const siteContext = buildSiteContext(siteData)
    
    const messages = []
    
    // Historique de conversation
    for (const msg of conversationHistory.slice(-8)) {
      if (msg.role === 'assistant') {
        messages.push({
          role: 'assistant',
          content: JSON.stringify({
            message: msg.content,
            actions: msg.actions || [],
            options: msg.options || [],
            waitingFor: msg.waitingFor || null
          })
        })
      } else {
        messages.push({ role: 'user', content: msg.content })
      }
    }
    
    messages.push({
      role: 'user',
      content: `SITE ACTUEL:\n${siteContext}\n\nDEMANDE: ${prompt}`
    })

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 8000,
        system: SYSTEM_PROMPT,
        messages: messages
      })
    })

    if (!response.ok) {
      const error = await response.json()
      return { 
        message: "Erreur de connexion 😕 " + (error.error?.message || ''), 
        actions: [], 
        options: [], 
        waitingFor: null,
        celebration: false
      }
    }

    const data = await response.json()
    const text = data.content[0].text
    
    try {
      let jsonText = text.trim()
      // Nettoyer le JSON
      const jsonMatch = jsonText.match(/\{[\s\S]*\}/)
      if (jsonMatch) jsonText = jsonMatch[0]
      
      const result = JSON.parse(jsonText)
      return {
        message: result.message || "",
        actions: result.actions || [],
        options: result.options || [],
        waitingFor: result.waitingFor || null,
        celebration: result.celebration || false
      }
    } catch (e) {
      console.error('Parse error:', e)
      return { message: text, actions: [], options: [], waitingFor: null, celebration: false }
    }

  } catch (error) {
    console.error('API error:', error)
    return { 
      message: "Oups, une erreur s'est produite 😕", 
      actions: [], 
      options: [], 
      waitingFor: null,
      celebration: false
    }
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// CONTEXTE DU SITE
// ═══════════════════════════════════════════════════════════════════════════

function buildSiteContext(siteData) {
  if (!siteData) return "Aucune donnee"
  
  let context = `NOM: ${siteData.name || 'Mon Site'}
THEME: ${siteData.theme?.id || 'zen'}
HEADER: logo="${siteData.header?.content?.logo || ''}", bouton="${siteData.header?.content?.ctaText || ''}", variante="${siteData.header?.variant || 'classic'}"

SECTIONS (dans l'ordre):`

  if (siteData.sections) {
    siteData.sections.forEach((section, i) => {
      context += `\n\n${i+1}. ${section.type.toUpperCase()} (variante: ${section.variant || 'default'}, visible: ${section.visible !== false})`
      
      if (section.content) {
        if (section.content.title) context += `\n   Titre: "${section.content.title}"`
        if (section.content.subtitle) context += `\n   Sous-titre: "${section.content.subtitle}"`
        if (section.content.description) context += `\n   Description: "${section.content.description.substring(0, 100)}..."`
        if (section.content.buttonText) context += `\n   Bouton: "${section.content.buttonText}"`
      }
      
      if (section.items && section.items.length > 0) {
        context += `\n   Items (${section.items.length}):`
        section.items.slice(0, 3).forEach((item, j) => {
          context += `\n     - ${item.title || item.name || item.question || item.content?.substring(0, 50) || 'Item ' + (j+1)}`
        })
        if (section.items.length > 3) context += `\n     - ... et ${section.items.length - 3} autres`
      }
    })
  }

  context += `\n\nFOOTER: copyright="${siteData.footer?.content?.copyright || ''}", variante="${siteData.footer?.variant || 'simple'}"`

  return context
}

// ═══════════════════════════════════════════════════════════════════════════
// EXECUTION DES ACTIONS
// ═══════════════════════════════════════════════════════════════════════════

export function executeActions(actions, store) {
  const results = []
  
  for (const action of actions) {
    try {
      switch (action.type) {
        
        case 'update_section_content': {
          const section = store.data.sections.find(s => s.type === action.sectionType)
          if (section) {
            store.updateSectionContent(section.id, action.field, action.value)
            results.push({ success: true, type: action.type, detail: `${action.sectionType}.${action.field}` })
          }
          break
        }
        
        case 'update_header':
          store.updateGlobalContent('header', action.field, action.value)
          results.push({ success: true, type: action.type, detail: action.field })
          break
          
        case 'update_footer':
          store.updateGlobalContent('footer', action.field, action.value)
          results.push({ success: true, type: action.type, detail: action.field })
          break
          
        case 'set_theme':
          store.setTheme(action.themeId)
          results.push({ success: true, type: action.type, detail: action.themeId })
          break
          
        case 'add_section': {
          let afterId = null
          if (action.afterSectionType) {
            const afterSection = store.data.sections.find(s => s.type === action.afterSectionType)
            if (afterSection) afterId = afterSection.id
          }
          store.addSection(action.sectionType, afterId)
          results.push({ success: true, type: action.type, detail: action.sectionType })
          break
        }
        
        case 'remove_section': {
          const section = store.data.sections.find(s => s.type === action.sectionType)
          if (section) {
            store.removeSection(section.id)
            results.push({ success: true, type: action.type, detail: action.sectionType })
          }
          break
        }
        
        case 'update_section_variant': {
          const sect = store.data.sections.find(s => s.type === action.sectionType)
          if (sect) {
            store.setSectionVariant(sect.id, action.variant)
            results.push({ success: true, type: action.type, detail: `${action.sectionType} → ${action.variant}` })
          } else if (action.sectionType === 'header') {
            store.setGlobalVariant('header', action.variant)
            results.push({ success: true, type: action.type, detail: `header → ${action.variant}` })
          } else if (action.sectionType === 'footer') {
            store.setGlobalVariant('footer', action.variant)
            results.push({ success: true, type: action.type, detail: `footer → ${action.variant}` })
          }
          break
        }
        
        case 'update_section_items': {
          const section = store.data.sections.find(s => s.type === action.sectionType)
          if (section && action.items) {
            // Generer des IDs si manquants
            const itemsWithIds = action.items.map((item, i) => ({
              ...item,
              id: item.id || `${action.sectionType}-item-${Date.now()}-${i}`
            }))
            store.updateSectionItems(section.id, itemsWithIds)
            results.push({ success: true, type: action.type, detail: `${action.items.length} items` })
          }
          break
        }
        
        case 'generate_section_content': {
          const section = store.data.sections.find(s => s.type === action.sectionType)
          if (section) {
            // Mettre a jour le contenu
            if (action.content) {
              Object.entries(action.content).forEach(([field, value]) => {
                if (value) store.updateSectionContent(section.id, field, value)
              })
            }
            // Mettre a jour les items
            if (action.items && action.items.length > 0) {
              const itemsWithIds = action.items.map((item, i) => ({
                ...item,
                id: item.id || `${action.sectionType}-item-${Date.now()}-${i}`
              }))
              store.updateSectionItems(section.id, itemsWithIds)
            }
            results.push({ success: true, type: action.type, detail: action.sectionType })
          }
          break
        }
        
        case 'bulk_update': {
          if (action.updates && Array.isArray(action.updates)) {
            const subResults = executeActions(action.updates, store)
            results.push(...subResults)
          }
          break
        }
        
        case 'update_site_info':
          store.updateSiteInfo({ [action.field]: action.value })
          results.push({ success: true, type: action.type, detail: action.field })
          break
          
        default:
          results.push({ success: false, type: action.type, error: 'Action inconnue' })
      }
    } catch (error) {
      console.error('Action error:', error)
      results.push({ success: false, type: action.type, error: error.message })
    }
  }
  
  return results
}

// ═══════════════════════════════════════════════════════════════════════════
// SUGGESTIONS PROACTIVES
// ═══════════════════════════════════════════════════════════════════════════

export function getProactiveSuggestions(siteData) {
  const suggestions = []
  
  if (!siteData?.sections) return suggestions
  
  // Verifier les sections manquantes recommandees
  const existingTypes = siteData.sections.map(s => s.type)
  
  if (!existingTypes.includes('testimonials')) {
    suggestions.push({
      icon: '⭐',
      label: 'Ajouter des temoignages',
      prompt: 'Ajoute une section temoignages avec 3 avis clients',
      priority: 'high'
    })
  }
  
  if (!existingTypes.includes('faq')) {
    suggestions.push({
      icon: '❓',
      label: 'Ajouter une FAQ',
      prompt: 'Ajoute une section FAQ avec des questions frequentes',
      priority: 'medium'
    })
  }
  
  if (!existingTypes.includes('newsletter')) {
    suggestions.push({
      icon: '📧',
      label: 'Ajouter une newsletter',
      prompt: 'Ajoute une section newsletter pour capturer des emails',
      priority: 'low'
    })
  }
  
  // Verifier le contenu des sections existantes
  siteData.sections.forEach(section => {
    if (section.items && section.items.length < 3) {
      suggestions.push({
        icon: '📝',
        label: `Enrichir ${section.type}`,
        prompt: `Ajoute plus de contenu a la section ${section.type}`,
        priority: 'medium'
      })
    }
  })
  
  return suggestions.slice(0, 4)
}

// Legacy exports
export async function generateContent(prompt, context = {}) {
  const result = await generateWithActions(prompt, context.siteData)
  return result.message
}

export const PROMPT_TEMPLATES = {}
export default { generateContent, generateWithActions, executeActions, getProactiveSuggestions, PROMPT_TEMPLATES }
