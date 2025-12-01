// ═══════════════════════════════════════════════════════════════════════════
// SECTION LIST
// Liste des sections avec drag & drop
// ═══════════════════════════════════════════════════════════════════════════

import { useState } from 'react'
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { 
  GripVertical, 
  Eye, 
  EyeOff, 
  Copy, 
  Trash2, 
  Plus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSiteStore } from '@/stores/useSiteStore'
import { useEditorStore } from '@/stores/useEditorStore'
import { useHistoryStore } from '@/stores/useHistoryStore'
import { useToastStore } from '@/stores/useToastStore'
import { sections as sectionConfigs } from '@/config/sections'
import { cn } from '@/lib/cn'

/**
 * Liste des sections du site
 */
export function SectionList() {
  const { data, reorderSections, toggleGlobalVisibility } = useSiteStore()
  const { selectSection, selectGlobal, selectedId, selectedType } = useEditorStore()
  const { openModal } = useEditorStore()
  const [headerOpen, setHeaderOpen] = useState(true)
  const [footerOpen, setFooterOpen] = useState(true)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (active.id !== over?.id) {
      const oldIndex = data.sections.findIndex((s) => s.id === active.id)
      const newIndex = data.sections.findIndex((s) => s.id === over.id)
      const newOrder = arrayMove(data.sections, oldIndex, newIndex)
      reorderSections(newOrder)
    }
  }

  return (
    <div className="p-3 space-y-3">
      {/* Header (global) */}
      <GlobalSectionItem
        type="header"
        config={sectionConfigs.header}
        data={data.header}
        isOpen={headerOpen}
        onToggleOpen={() => setHeaderOpen(!headerOpen)}
        isSelected={selectedType === 'header'}
        onSelect={() => selectGlobal('header')}
        onToggleVisibility={() => toggleGlobalVisibility('header')}
      />

      {/* Sections de contenu */}
      <div className="space-y-1">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={data.sections.map((s) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            {data.sections.map((section) => (
              <SortableSectionItem
                key={section.id}
                section={section}
                config={sectionConfigs[section.type]}
                isSelected={selectedId === section.id}
                onSelect={() => selectSection(section.id)}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>

      {/* Bouton ajouter section */}
      <button
        onClick={() => openModal('addSection')}
        className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-violet-300 hover:text-violet-500 hover:bg-violet-50/50 transition-all"
      >
        <Plus size={18} />
        <span className="text-sm font-medium">Ajouter une section</span>
      </button>

      {/* Footer (global) */}
      <GlobalSectionItem
        type="footer"
        config={sectionConfigs.footer}
        data={data.footer}
        isOpen={footerOpen}
        onToggleOpen={() => setFooterOpen(!footerOpen)}
        isSelected={selectedType === 'footer'}
        onSelect={() => selectGlobal('footer')}
        onToggleVisibility={() => toggleGlobalVisibility('footer')}
      />
    </div>
  )
}

/**
 * Item de section sortable
 */
function SortableSectionItem({ section, config, isSelected, onSelect }) {
  const { toggleSectionVisibility, duplicateSection, removeSection } = useSiteStore()
  const { saveState } = useHistoryStore()
  const { success } = useToastStore()

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const handleDuplicate = (e) => {
    e.stopPropagation()
    saveState()
    duplicateSection(section.id)
    success('Section dupliquée')
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    if (window.confirm('Supprimer cette section ?')) {
      saveState()
      removeSection(section.id)
      success('Section supprimée')
    }
  }

  const handleToggleVisibility = (e) => {
    e.stopPropagation()
    toggleSectionVisibility(section.id)
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group flex items-center gap-2 p-2 rounded-xl border transition-all cursor-pointer',
        isDragging && 'opacity-50 shadow-lg',
        isSelected
          ? 'border-violet-500 bg-violet-50'
          : 'border-transparent hover:bg-gray-50'
      )}
      onClick={onSelect}
    >
      {/* Drag handle */}
      <div
        {...attributes}
        {...listeners}
        className="p-1 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500"
      >
        <GripVertical size={14} />
      </div>

      {/* Emoji + nom */}
      <div className="flex-1 flex items-center gap-2 min-w-0">
        <span className="text-base">{config?.emoji || '📄'}</span>
        <span className={cn(
          'text-sm font-medium truncate',
          !section.visible && 'text-gray-400'
        )}>
          {config?.name || section.type}
        </span>
        <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
          {section.variant}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <ActionButton
          icon={section.visible ? Eye : EyeOff}
          onClick={handleToggleVisibility}
          title={section.visible ? 'Masquer' : 'Afficher'}
          active={!section.visible}
        />
        <ActionButton
          icon={Copy}
          onClick={handleDuplicate}
          title="Dupliquer"
        />
        <ActionButton
          icon={Trash2}
          onClick={handleDelete}
          title="Supprimer"
          danger
        />
      </div>
    </div>
  )
}

/**
 * Section globale (Header/Footer)
 */
function GlobalSectionItem({ 
  type, 
  config, 
  data, 
  isOpen, 
  onToggleOpen, 
  isSelected, 
  onSelect,
  onToggleVisibility 
}) {
  return (
    <div className={cn(
      'rounded-xl border overflow-hidden',
      isSelected ? 'border-violet-500' : 'border-gray-200'
    )}>
      <div
        className={cn(
          'flex items-center gap-2 p-2 cursor-pointer transition-all',
          isSelected ? 'bg-violet-50' : 'bg-gray-50 hover:bg-gray-100'
        )}
        onClick={onSelect}
      >
        <button
          onClick={(e) => {
            e.stopPropagation()
            onToggleOpen()
          }}
          className="p-1 text-gray-400 hover:text-gray-600"
        >
          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        
        <span className="text-base">{config?.emoji}</span>
        <span className={cn(
          'flex-1 text-sm font-medium',
          !data.visible && 'text-gray-400'
        )}>
          {config?.name}
        </span>

        <ActionButton
          icon={data.visible ? Eye : EyeOff}
          onClick={(e) => {
            e.stopPropagation()
            onToggleVisibility()
          }}
          title={data.visible ? 'Masquer' : 'Afficher'}
          active={!data.visible}
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="px-3 py-2 text-xs text-gray-500 bg-white border-t border-gray-100">
              Variante: <span className="font-medium">{data.variant}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * Bouton d'action
 */
function ActionButton({ icon: Icon, onClick, title, danger, active }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'p-1.5 rounded-lg transition-colors',
        danger
          ? 'text-gray-400 hover:text-red-500 hover:bg-red-50'
          : active
          ? 'text-amber-500 bg-amber-50'
          : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
      )}
    >
      <Icon size={14} />
    </button>
  )
}

export default SectionList
