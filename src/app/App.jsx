import { EditorLayout } from '@/components/layout/EditorLayout'
import { Toasts } from '@/components/ui/Toast'
import { AddSectionModal } from '@/components/modals/AddSectionModal'
import { PublishModal } from '@/components/modals/PublishModal'
import { useKeyboard } from '@/hooks/useKeyboard'
import { useAutoSave } from '@/hooks/useAutoSave'

export default function App() {
  // Initialiser les raccourcis clavier
  useKeyboard()
  
  // Initialiser l'auto-save
  useAutoSave()

  return (
    <>
      <EditorLayout />
      <Toasts />
      
      {/* Modals */}
      <AddSectionModal />
      <PublishModal />
    </>
  )
}
