// StyleEditor - Editeur de styles

import { useSiteStore } from '@/stores/useSiteStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { RangeInput } from './fields/RangeInput'
import { SelectInput } from './fields/SelectInput'
import { ToggleInput } from './fields/ToggleInput'

export function StyleEditor({ section, config }) {
  const { updateSectionStyle, updateGlobalStyle } = useSiteStore()
  const { selectedType, selectedId } = useEditorStore()

  const handleUpdate = (field, value) => {
    if (selectedType === 'header' || selectedType === 'footer') {
      updateGlobalStyle(selectedType, field, value)
    } else {
      updateSectionStyle(selectedId, field, value)
    }
  }

  const styles = section.styles || {}

  return (
    <div className="space-y-6">
      {config.styleOptions?.includes('height') && (
        <SelectInput
          label="Hauteur"
          value={styles.height || 'full'}
          onChange={(v) => handleUpdate('height', v)}
          options={[
            { value: 'small', label: 'Petite (50vh)' },
            { value: 'medium', label: 'Moyenne (70vh)' },
            { value: 'full', label: 'Pleine page (100vh)' },
          ]}
        />
      )}

      {config.styleOptions?.includes('overlayOpacity') && (
        <RangeInput
          label="Opacite de l'overlay"
          value={styles.overlayOpacity ?? 50}
          onChange={(v) => handleUpdate('overlayOpacity', v)}
          min={0}
          max={100}
          step={5}
          unit="%"
        />
      )}

      {config.styleOptions?.includes('columns') && (
        <SelectInput
          label="Nombre de colonnes"
          value={styles.columns || '3'}
          onChange={(v) => handleUpdate('columns', v)}
          options={[
            { value: '2', label: '2 colonnes' },
            { value: '3', label: '3 colonnes' },
            { value: '4', label: '4 colonnes' },
          ]}
        />
      )}

      {config.styleOptions?.includes('gap') && (
        <SelectInput
          label="Espacement"
          value={styles.gap || 'medium'}
          onChange={(v) => handleUpdate('gap', v)}
          options={[
            { value: 'none', label: 'Aucun' },
            { value: 'small', label: 'Petit' },
            { value: 'medium', label: 'Moyen' },
          ]}
        />
      )}

      {config.styleOptions?.includes('rounded') && (
        <ToggleInput
          label="Coins arrondis"
          value={styles.rounded !== false}
          onChange={(v) => handleUpdate('rounded', v)}
        />
      )}

      {config.styleOptions?.includes('showCaption') && (
        <ToggleInput
          label="Afficher les legendes"
          value={styles.showCaption || false}
          onChange={(v) => handleUpdate('showCaption', v)}
        />
      )}

      {config.styleOptions?.includes('backgroundColor') && (
        <SelectInput
          label="Couleur de fond"
          value={styles.backgroundColor || 'default'}
          onChange={(v) => handleUpdate('backgroundColor', v)}
          options={[
            { value: 'default', label: 'Par defaut' },
            { value: 'surface', label: 'Surface' },
            { value: 'primary', label: 'Primaire' },
            { value: 'dark', label: 'Sombre' },
          ]}
        />
      )}

      {(!config.styleOptions || config.styleOptions.length === 0) && (
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">Aucune option de style disponible pour cette section.</p>
        </div>
      )}
    </div>
  )
}

export default StyleEditor
