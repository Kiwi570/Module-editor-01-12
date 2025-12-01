// ═══════════════════════════════════════════════════════════════════════════
// THEME SELECTOR
// Sélection du thème et personnalisation des couleurs
// ═══════════════════════════════════════════════════════════════════════════

import { Check, RotateCcw } from 'lucide-react'
import { useSiteStore } from '@/stores/useSiteStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useToastStore } from '@/stores/useToastStore'
import { themes, themeList } from '@/config/themes'
import { cn } from '@/lib/cn'

/**
 * Sélecteur de thème
 */
export function ThemeSelector() {
  const { data, setTheme, updateThemeColor, resetThemeColors } = useSiteStore()
  const { saveState } = useHistoryStore()
  const { success } = useToastStore()

  const currentTheme = themes[data.theme.id]
  const customColors = data.theme.customColors

  const handleThemeChange = (themeId) => {
    saveState()
    setTheme(themeId)
    success(`Thème "${themes[themeId].name}" appliqué`)
  }

  const handleColorChange = (colorKey, value) => {
    saveState()
    updateThemeColor(colorKey, value)
  }

  const handleResetColors = () => {
    saveState()
    resetThemeColors()
    success('Couleurs réinitialisées')
  }

  return (
    <div className="p-4 space-y-6">
      {/* Sélection du thème */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-800">Thème</h3>
        
        <div className="grid grid-cols-2 gap-2">
          {themeList.map((theme) => (
            <ThemeCard
              key={theme.id}
              theme={theme}
              isSelected={data.theme.id === theme.id}
              onClick={() => handleThemeChange(theme.id)}
            />
          ))}
        </div>
      </div>

      {/* Personnalisation des couleurs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-800">Couleurs</h3>
          {Object.keys(customColors).length > 0 && (
            <button
              onClick={handleResetColors}
              className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-600"
            >
              <RotateCcw size={12} />
              Réinitialiser
            </button>
          )}
        </div>

        <div className="space-y-2">
          <ColorInput
            label="Principale"
            value={customColors.primary || currentTheme.colors.primary}
            onChange={(value) => handleColorChange('primary', value)}
          />
          <ColorInput
            label="Secondaire"
            value={customColors.secondary || currentTheme.colors.secondary}
            onChange={(value) => handleColorChange('secondary', value)}
          />
          <ColorInput
            label="Accent"
            value={customColors.accent || currentTheme.colors.accent}
            onChange={(value) => handleColorChange('accent', value)}
          />
          <ColorInput
            label="Fond"
            value={customColors.background || currentTheme.colors.background}
            onChange={(value) => handleColorChange('background', value)}
          />
          <ColorInput
            label="Texte"
            value={customColors.text || currentTheme.colors.text}
            onChange={(value) => handleColorChange('text', value)}
          />
        </div>
      </div>

      {/* Preview des couleurs */}
      <div className="space-y-2">
        <h4 className="text-xs font-medium text-gray-500">Aperçu</h4>
        <div className="p-4 rounded-xl border border-gray-200 space-y-3" 
          style={{ backgroundColor: customColors.background || currentTheme.colors.background }}>
          <div 
            className="text-lg font-bold"
            style={{ 
              color: customColors.text || currentTheme.colors.text,
              fontFamily: currentTheme.fonts.heading 
            }}
          >
            Trouvez votre équilibre
          </div>
          <p 
            className="text-sm"
            style={{ color: currentTheme.colors.textMuted }}
          >
            Un espace de paix et de sérénité
          </p>
          <div className="flex gap-2">
            <div 
              className="px-3 py-1.5 rounded-lg text-white text-xs font-medium"
              style={{ backgroundColor: customColors.primary || currentTheme.colors.primary }}
            >
              Réserver
            </div>
            <div 
              className="px-3 py-1.5 rounded-lg text-xs font-medium border"
              style={{ 
                borderColor: customColors.secondary || currentTheme.colors.secondary,
                color: customColors.secondary || currentTheme.colors.secondary,
              }}
            >
              En savoir +
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Carte de thème
 */
function ThemeCard({ theme, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative p-3 rounded-xl border-2 text-left transition-all',
        isSelected
          ? 'border-violet-500 bg-violet-50'
          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
      )}
    >
      {/* Indicateur de sélection */}
      {isSelected && (
        <div className="absolute top-2 right-2 w-5 h-5 bg-violet-500 rounded-full flex items-center justify-center">
          <Check size={12} className="text-white" />
        </div>
      )}

      {/* Emoji + nom */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{theme.emoji}</span>
        <span className="text-sm font-medium text-gray-800">{theme.name}</span>
      </div>

      {/* Preview couleurs */}
      <div className="flex gap-1">
        {['primary', 'secondary', 'accent'].map((color) => (
          <div
            key={color}
            className="w-5 h-5 rounded-full border border-white shadow-sm"
            style={{ backgroundColor: theme.colors[color] }}
          />
        ))}
      </div>
    </button>
  )
}

/**
 * Input de couleur
 */
function ColorInput({ label, value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <label className="flex-1 text-sm text-gray-600">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-20 px-2 py-1 text-xs font-mono border border-gray-200 rounded-lg"
        />
      </div>
    </div>
  )
}

export default ThemeSelector
