// ItemsEditor - Editeur d'elements multiples

import { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical } from 'lucide-react'
import { useSiteStore } from '@/stores/useSiteStore'
import { TextInput } from './fields/TextInput'
import { TextArea } from './fields/TextArea'
import { ImageInput } from './fields/ImageInput'
import { IconPicker } from './fields/IconPicker'
import { ToggleInput } from './fields/ToggleInput'
import { RangeInput } from './fields/RangeInput'

export function ItemsEditor({ section, config }) {
  const { updateSectionItems, addSectionItem, removeSectionItem, updateSectionItem } = useSiteStore()
  const [expandedId, setExpandedId] = useState(null)

  const items = section.items || []

  const handleItemUpdate = (itemId, field, value) => {
    updateSectionItem(section.id, itemId, { [field]: value })
  }

  const handleAddItem = () => {
    const newItem = createDefaultItem(section.type, items.length)
    addSectionItem(section.id, newItem)
    setExpandedId(newItem.id)
  }

  const handleRemoveItem = (itemId) => {
    removeSectionItem(section.id, itemId)
    if (expandedId === itemId) setExpandedId(null)
  }

  const handleMoveItem = (index, direction) => {
    const newIndex = direction === 'up' ? index - 1 : index + 1
    if (newIndex < 0 || newIndex >= items.length) return

    const updatedItems = [...items]
    const [movedItem] = updatedItems.splice(index, 1)
    updatedItems.splice(newIndex, 0, movedItem)
    updateSectionItems(section.id, updatedItems)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">{config.itemsLabel || 'Elements'}</h3>
        <button
          onClick={handleAddItem}
          className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
          <p className="text-sm">Aucun element</p>
          <button
            onClick={handleAddItem}
            className="mt-2 text-purple-600 text-sm font-medium hover:underline"
          >
            Ajouter le premier
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item, index) => (
            <ItemCard
              key={item.id}
              item={item}
              index={index}
              total={items.length}
              sectionType={section.type}
              isExpanded={expandedId === item.id}
              onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
              onUpdate={(field, value) => handleItemUpdate(item.id, field, value)}
              onRemove={() => handleRemoveItem(item.id)}
              onMove={(dir) => handleMoveItem(index, dir)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function ItemCard({ item, index, total, sectionType, isExpanded, onToggle, onUpdate, onRemove, onMove }) {
  const fields = getFieldsForType(sectionType)

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div
        className="flex items-center gap-2 p-3 cursor-pointer hover:bg-gray-50"
        onClick={onToggle}
      >
        <GripVertical size={16} className="text-gray-400 cursor-grab" />
        <span className="flex-1 font-medium text-sm text-gray-900 truncate">
          {item.name || item.title || item.question || 'Element ' + (index + 1)}
        </span>
        <div className="flex items-center gap-1">
          {index > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); onMove('up') }}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <ChevronUp size={14} className="text-gray-500" />
            </button>
          )}
          {index < total - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onMove('down') }}
              className="p-1 hover:bg-gray-200 rounded"
            >
              <ChevronDown size={14} className="text-gray-500" />
            </button>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onRemove() }}
            className="p-1 hover:bg-red-100 rounded text-red-500"
          >
            <Trash2 size={14} />
          </button>
          <ChevronDown
            size={16}
            className={'text-gray-400 transition-transform ' + (isExpanded ? 'rotate-180' : '')}
          />
        </div>
      </div>

      {isExpanded && (
        <div className="p-3 pt-0 space-y-3 border-t border-gray-100">
          {fields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              value={item[field.name]}
              onChange={(v) => onUpdate(field.name, v)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function FieldRenderer({ field, value, onChange }) {
  switch (field.type) {
    case 'text':
      return (
        <TextInput
          label={field.label}
          value={value || ''}
          onChange={onChange}
          placeholder={field.placeholder}
        />
      )
    case 'textarea':
      return (
        <TextArea
          label={field.label}
          value={value || ''}
          onChange={onChange}
          placeholder={field.placeholder}
          rows={field.rows || 3}
        />
      )
    case 'image':
      return (
        <ImageInput
          label={field.label}
          value={value || ''}
          onChange={onChange}
        />
      )
    case 'icon':
      return (
        <IconPicker
          label={field.label}
          value={value || ''}
          onChange={onChange}
        />
      )
    case 'toggle':
      return (
        <ToggleInput
          label={field.label}
          value={value || false}
          onChange={onChange}
        />
      )
    case 'range':
      return (
        <RangeInput
          label={field.label}
          value={value ?? field.default ?? 5}
          onChange={onChange}
          min={field.min || 1}
          max={field.max || 5}
        />
      )
    default:
      return null
  }
}

function getFieldsForType(type) {
  const fieldSets = {
    services: [
      { name: 'icon', type: 'icon', label: 'Icone' },
      { name: 'title', type: 'text', label: 'Titre', placeholder: 'Nom du service' },
      { name: 'description', type: 'textarea', label: 'Description', placeholder: 'Decrivez le service...' },
    ],
    testimonials: [
      { name: 'content', type: 'textarea', label: 'Temoignage', placeholder: 'Le contenu du temoignage...', rows: 4 },
      { name: 'name', type: 'text', label: 'Nom', placeholder: 'Marie Dubois' },
      { name: 'role', type: 'text', label: 'Role', placeholder: 'Cliente depuis 2 ans' },
      { name: 'avatar', type: 'image', label: 'Photo' },
      { name: 'rating', type: 'range', label: 'Note', min: 1, max: 5, default: 5 },
    ],
    pricing: [
      { name: 'name', type: 'text', label: 'Nom du forfait', placeholder: 'Ex: Premium' },
      { name: 'price', type: 'text', label: 'Prix', placeholder: 'Ex: 49' },
      { name: 'period', type: 'text', label: 'Periode', placeholder: 'Ex: mois' },
      { name: 'description', type: 'text', label: 'Description', placeholder: 'Courte description' },
      { name: 'features', type: 'textarea', label: 'Fonctionnalites (une par ligne)', rows: 4 },
      { name: 'highlighted', type: 'toggle', label: 'Mettre en avant' },
      { name: 'buttonText', type: 'text', label: 'Texte du bouton', placeholder: 'Choisir' },
    ],
    faq: [
      { name: 'question', type: 'text', label: 'Question', placeholder: 'La question...' },
      { name: 'answer', type: 'textarea', label: 'Reponse', placeholder: 'La reponse...', rows: 4 },
    ],
    gallery: [
      { name: 'image', type: 'image', label: 'Image' },
      { name: 'caption', type: 'text', label: 'Legende', placeholder: 'Description de l\'image' },
    ],
    stats: [
      { name: 'value', type: 'text', label: 'Valeur', placeholder: 'Ex: 500+' },
      { name: 'label', type: 'text', label: 'Label', placeholder: 'Ex: Clients satisfaits' },
      { name: 'icon', type: 'icon', label: 'Icone' },
    ],
    team: [
      { name: 'name', type: 'text', label: 'Nom', placeholder: 'Marie Dubois' },
      { name: 'role', type: 'text', label: 'Role', placeholder: 'Professeur de Yoga' },
      { name: 'bio', type: 'textarea', label: 'Bio', placeholder: 'Courte biographie...', rows: 3 },
      { name: 'image', type: 'image', label: 'Photo' },
    ],
  }

  return fieldSets[type] || []
}

function createDefaultItem(type, index) {
  const id = type + '-' + Date.now() + '-' + index
  
  const defaults = {
    services: { id: id, icon: 'Star', title: 'Nouveau service', description: 'Description du service' },
    testimonials: { id: id, content: 'Temoignage...', name: 'Client', role: 'Membre', rating: 5 },
    pricing: { id: id, name: 'Forfait', price: '0', period: 'mois', features: '', highlighted: false },
    faq: { id: id, question: 'Question ?', answer: 'Reponse...' },
    gallery: { id: id, image: '', caption: '' },
    stats: { id: id, value: '0', label: 'Label', icon: 'Star' },
    team: { id: id, name: 'Nouveau membre', role: 'Role', bio: '' },
  }

  return defaults[type] || { id: id }
}

export default ItemsEditor
