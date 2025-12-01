// ContentEditor - Editeur de contenu textuel

import { useSiteStore } from '@/stores/useSiteStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { TextInput } from './fields/TextInput'
import { TextArea } from './fields/TextArea'
import { ImageInput } from './fields/ImageInput'
import { VariantSelector } from './fields/VariantSelector'

export function ContentEditor({ section, config }) {
  const { updateSectionContent, updateGlobalContent, setSectionVariant, setGlobalVariant } = useSiteStore()
  const { selectedType, selectedId } = useEditorStore()

  const handleUpdate = (field, value) => {
    if (selectedType === 'header' || selectedType === 'footer') {
      updateGlobalContent(selectedType, field, value)
    } else {
      updateSectionContent(selectedId, field, value)
    }
  }

  const handleVariantChange = (variant) => {
    if (selectedType === 'header' || selectedType === 'footer') {
      setGlobalVariant(selectedType, variant)
    } else {
      setSectionVariant(selectedId, variant)
    }
  }

  const content = section.content || {}

  return (
    <div className="space-y-6">
      {config.variants && config.variants.length > 1 && (
        <VariantSelector
          variants={config.variants}
          current={section.variant}
          onChange={handleVariantChange}
        />
      )}

      <div className="space-y-4">
        {config.fields?.includes('subtitle') && (
          <TextInput
            label="Sur-titre"
            value={content.subtitle || ''}
            onChange={(v) => handleUpdate('subtitle', v)}
            placeholder="Ex: Bienvenue chez"
          />
        )}

        {config.fields?.includes('title') && (
          <TextInput
            label="Titre principal"
            value={content.title || ''}
            onChange={(v) => handleUpdate('title', v)}
            placeholder="Entrez le titre"
          />
        )}

        {config.fields?.includes('description') && (
          <TextArea
            label="Description"
            value={content.description || ''}
            onChange={(v) => handleUpdate('description', v)}
            placeholder="Decrivez votre contenu..."
            rows={4}
          />
        )}

        {config.fields?.includes('name') && (
          <TextInput
            label="Nom"
            value={content.name || ''}
            onChange={(v) => handleUpdate('name', v)}
            placeholder="Ex: Marie Dubois"
          />
        )}

        {config.fields?.includes('buttonText') && (
          <TextInput
            label="Texte du bouton"
            value={content.buttonText || ''}
            onChange={(v) => handleUpdate('buttonText', v)}
            placeholder="Ex: Reserver un cours"
          />
        )}

        {config.fields?.includes('buttonLink') && (
          <TextInput
            label="Lien du bouton"
            value={content.buttonLink || ''}
            onChange={(v) => handleUpdate('buttonLink', v)}
            placeholder="Ex: #contact"
          />
        )}

        {config.fields?.includes('image') && (
          <ImageInput
            label="Image"
            value={content.image || ''}
            onChange={(v) => handleUpdate('image', v)}
          />
        )}

        {config.fields?.includes('backgroundImage') && (
          <ImageInput
            label="Image de fond"
            value={content.backgroundImage || ''}
            onChange={(v) => handleUpdate('backgroundImage', v)}
          />
        )}

        {config.fields?.includes('email') && (
          <TextInput
            label="Email"
            value={content.email || ''}
            onChange={(v) => handleUpdate('email', v)}
            placeholder="Ex: contact@example.com"
            type="email"
          />
        )}

        {config.fields?.includes('phone') && (
          <TextInput
            label="Telephone"
            value={content.phone || ''}
            onChange={(v) => handleUpdate('phone', v)}
            placeholder="Ex: 01 23 45 67 89"
          />
        )}

        {config.fields?.includes('address') && (
          <TextInput
            label="Adresse"
            value={content.address || ''}
            onChange={(v) => handleUpdate('address', v)}
            placeholder="Ex: 123 Rue du Yoga, Paris"
          />
        )}

        {config.fields?.includes('hours') && (
          <TextInput
            label="Horaires"
            value={content.hours || ''}
            onChange={(v) => handleUpdate('hours', v)}
            placeholder="Ex: Lun-Ven 9h-18h"
          />
        )}

        {config.fields?.includes('logo') && (
          <TextInput
            label="Nom du site"
            value={content.logo || ''}
            onChange={(v) => handleUpdate('logo', v)}
            placeholder="Ex: YogaStudio"
          />
        )}

        {config.fields?.includes('ctaText') && (
          <TextInput
            label="Texte du bouton CTA"
            value={content.ctaText || ''}
            onChange={(v) => handleUpdate('ctaText', v)}
            placeholder="Ex: Reserver"
          />
        )}

        {config.fields?.includes('copyright') && (
          <TextInput
            label="Copyright"
            value={content.copyright || ''}
            onChange={(v) => handleUpdate('copyright', v)}
            placeholder="Ex: 2024 YogaStudio"
          />
        )}

        {config.fields?.includes('placeholder') && (
          <TextInput
            label="Placeholder email"
            value={content.placeholder || ''}
            onChange={(v) => handleUpdate('placeholder', v)}
            placeholder="Ex: Votre email"
          />
        )}

        {config.fields?.includes('note') && (
          <TextInput
            label="Note"
            value={content.note || ''}
            onChange={(v) => handleUpdate('note', v)}
            placeholder="Ex: Pas de spam, promis !"
          />
        )}

        {config.fields?.includes('secondaryButtonText') && (
          <TextInput
            label="Texte bouton secondaire"
            value={content.secondaryButtonText || ''}
            onChange={(v) => handleUpdate('secondaryButtonText', v)}
            placeholder="Ex: En savoir plus"
          />
        )}

        {config.fields?.includes('secondaryButtonLink') && (
          <TextInput
            label="Lien bouton secondaire"
            value={content.secondaryButtonLink || ''}
            onChange={(v) => handleUpdate('secondaryButtonLink', v)}
            placeholder="Ex: #about"
          />
        )}
      </div>
    </div>
  )
}

export default ContentEditor
