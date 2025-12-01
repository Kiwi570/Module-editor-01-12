// ═══════════════════════════════════════════════════════════════════════════
// AI ASSISTANT PANEL V4 - Interface Révolutionnaire
// ═══════════════════════════════════════════════════════════════════════════

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, Sparkles, Send, Loader2, Bot, User, Trash2, CheckCircle,
  Wand2, Palette, Zap, MessageSquare, ChevronRight, RefreshCw,
  Lightbulb, Star, Heart, ArrowRight
} from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSiteStore } from '@/stores/useSiteStore'
import { useToastStore } from '@/stores/useToastStore'
import { generateWithActions, executeActions, getProactiveSuggestions } from '@/lib/aiService'

// ═══════════════════════════════════════════════════════════════════════════
// MODES SPECIAUX
// ═══════════════════════════════════════════════════════════════════════════

const SPECIAL_MODES = [
  {
    id: 'magic',
    icon: Wand2,
    label: 'Mode Magie',
    description: 'Genere tout le contenu automatiquement',
    color: 'from-purple-500 to-pink-500',
    prompt: 'Active le mode magie et genere du contenu de haute qualite pour une section de mon choix'
  },
  {
    id: 'refonte',
    icon: Palette,
    label: 'Refonte Complete',
    description: 'Adapte le site a un autre domaine',
    color: 'from-blue-500 to-cyan-500',
    prompt: 'Je veux adapter tout mon site a un nouveau domaine d\'activite'
  },
  {
    id: 'improve',
    icon: Zap,
    label: 'Ameliorer',
    description: 'Optimise les textes existants',
    color: 'from-orange-500 to-yellow-500',
    prompt: 'Analyse mon site et propose des ameliorations pour le rendre plus attractif'
  },
  {
    id: 'chat',
    icon: MessageSquare,
    label: 'Discussion Libre',
    description: 'Demande ce que tu veux',
    color: 'from-green-500 to-emerald-500',
    prompt: null
  }
]

// ═══════════════════════════════════════════════════════════════════════════
// COMPOSANT PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════

export function AIAssistantPanel() {
  const { aiPanelOpen, closeAIPanel } = useEditorStore()
  const siteStore = useSiteStore()
  const { success } = useToastStore()

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showModes, setShowModes] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Focus input quand panel s'ouvre
  useEffect(() => {
    if (aiPanelOpen && !showModes) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [aiPanelOpen, showModes])

  // Charger suggestions
  useEffect(() => {
    if (aiPanelOpen) {
      const sug = getProactiveSuggestions(siteStore.data)
      setSuggestions(sug)
    }
  }, [aiPanelOpen, siteStore.data])

  // Confetti effect
  const triggerConfetti = useCallback(() => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }, [])

  const handleSend = async (promptText, displayText = null) => {
    const prompt = promptText || input.trim()
    if (!prompt || loading) return

    setShowModes(false)
    const userMessage = { role: 'user', content: displayText || prompt }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const history = messages.slice(-8)
      const result = await generateWithActions(prompt, siteStore.data, history)
      
      if (result.actions && result.actions.length > 0) {
        const actionResults = executeActions(result.actions, siteStore)
        const successCount = actionResults.filter(r => r.success).length
        if (successCount > 0) {
          success(`✨ ${successCount} modification(s) appliquee(s)`)
        }
      }

      // Celebration ?
      if (result.celebration) {
        triggerConfetti()
      }

      const assistantMessage = {
        role: 'assistant',
        content: result.message,
        actions: result.actions || [],
        options: result.options || [],
        waitingFor: result.waitingFor
      }
      setMessages(prev => [...prev, assistantMessage])

    } catch (err) {
      console.error('Erreur:', err)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Oups, une erreur s'est produite 😕 Reessayez !",
        actions: [],
        options: []
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleModeSelect = (mode) => {
    if (mode.prompt) {
      handleSend(mode.prompt, mode.label)
    } else {
      setShowModes(false)
      setMessages([{
        role: 'assistant',
        content: "Je suis pret a vous aider ! 🚀 Que souhaitez-vous modifier sur votre site ?",
        actions: [],
        options: []
      }])
    }
  }

  const handleOptionClick = (option) => {
    const promptValue = option.value || option.id || option.label
    handleSend(promptValue, option.label)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend(input.trim())
    }
  }

  const handleReset = () => {
    setMessages([])
    setShowModes(true)
  }

  if (!aiPanelOpen) return null

  const lastAssistantMessage = [...messages].reverse().find(m => m.role === 'assistant')
  const currentOptions = lastAssistantMessage?.options || []

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 400 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 400 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 bottom-0 w-[440px] bg-gradient-to-b from-slate-50 to-white shadow-2xl z-50 flex flex-col border-l border-slate-200"
      >
        {/* Confetti */}
        {showConfetti && <Confetti />}

        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600">
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-11 h-11 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles size={22} className="text-white" />
            </motion.div>
            <div>
              <h2 className="font-bold text-white text-lg">Assistant IA</h2>
              <p className="text-xs text-white/70">Votre site, votre vision</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleReset}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
              title="Nouvelle conversation"
            >
              <RefreshCw size={18} className="text-white/80" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={closeAIPanel}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X size={20} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto">
          {showModes ? (
            <ModeSelector 
              modes={SPECIAL_MODES} 
              onSelect={handleModeSelect}
              suggestions={suggestions}
              onSuggestionClick={(sug) => handleSend(sug.prompt, sug.label)}
            />
          ) : (
            <div className="p-4 space-y-4">
              {messages.map((msg, index) => (
                <MessageBubble key={index} message={msg} />
              ))}
              
              {loading && <TypingIndicator />}
              
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Options cliquables */}
        {!showModes && currentOptions.length > 0 && !loading && (
          <OptionsPanel options={currentOptions} onSelect={handleOptionClick} />
        )}

        {/* Input */}
        {!showModes && (
          <div className="p-4 border-t bg-white/80 backdrop-blur">
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ecrivez votre demande..."
                className="flex-1 px-4 py-3 bg-slate-100 border-0 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                disabled={loading}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSend(input.trim())}
                disabled={loading || !input.trim()}
                className="px-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-2xl hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              </motion.button>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SELECTEUR DE MODE
// ═══════════════════════════════════════════════════════════════════════════

function ModeSelector({ modes, onSelect, suggestions, onSuggestionClick }) {
  return (
    <div className="p-5">
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-slate-600 mb-6"
      >
        Comment puis-je vous aider aujourd'hui ?
      </motion.p>
      
      {/* Modes */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(mode)}
            className="relative overflow-hidden p-4 rounded-2xl text-left transition-all group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${mode.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mode.color} flex items-center justify-center mb-3`}>
              <mode.icon size={20} className="text-white" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">{mode.label}</h3>
            <p className="text-xs text-slate-500">{mode.description}</p>
          </motion.button>
        ))}
      </div>

      {/* Suggestions proactives */}
      {suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <Lightbulb size={14} />
            <span>Suggestions pour votre site</span>
          </div>
          <div className="space-y-2">
            {suggestions.map((sug, index) => (
              <motion.button
                key={index}
                whileHover={{ x: 4 }}
                onClick={() => onSuggestionClick(sug)}
                className="w-full flex items-center gap-3 p-3 bg-amber-50 hover:bg-amber-100 rounded-xl text-left transition-colors"
              >
                <span className="text-lg">{sug.icon}</span>
                <span className="flex-1 text-sm text-amber-900">{sug.label}</span>
                <ArrowRight size={16} className="text-amber-400" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MESSAGE BUBBLE
// ═══════════════════════════════════════════════════════════════════════════

function MessageBubble({ message }) {
  const isUser = message.role === 'user'
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-gradient-to-br from-slate-200 to-slate-300' 
          : 'bg-gradient-to-br from-purple-500 to-indigo-500'
      }`}>
        {isUser ? (
          <User size={16} className="text-slate-600" />
        ) : (
          <Bot size={16} className="text-white" />
        )}
      </div>
      
      <div className={`flex-1 ${isUser ? 'text-right' : ''}`}>
        <motion.div 
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className={`inline-block px-4 py-3 rounded-2xl max-w-[85%] ${
            isUser 
              ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-tr-md' 
              : 'bg-white shadow-sm border border-slate-100 text-slate-700 rounded-tl-md'
          }`}
        >
          <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
        </motion.div>
        
        {/* Actions effectuees */}
        {!isUser && message.actions && message.actions.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-2 flex flex-wrap gap-1.5"
          >
            {message.actions.map((action, index) => (
              <span 
                key={index}
                className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full"
              >
                <CheckCircle size={12} />
                {formatActionLabel(action)}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPING INDICATOR
// ═══════════════════════════════════════════════════════════════════════════

function TypingIndicator() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-3"
    >
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
        <Bot size={16} className="text-white" />
      </div>
      <div className="bg-white shadow-sm border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-md">
        <div className="flex items-center gap-1">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
            className="w-2 h-2 bg-purple-400 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
            className="w-2 h-2 bg-purple-400 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
            className="w-2 h-2 bg-purple-400 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// OPTIONS PANEL
// ═══════════════════════════════════════════════════════════════════════════

function OptionsPanel({ options, onSelect }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 pb-2 pt-3 border-t bg-slate-50/80 backdrop-blur max-h-[45%] overflow-y-auto"
    >
      <div className="text-xs text-slate-500 mb-2 flex items-center gap-1.5">
        <Star size={12} />
        Choisissez une option
      </div>
      <div className="space-y-2">
        {options.map((option, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.01, x: 4 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect(option)}
            className="w-full flex items-center gap-3 p-3 bg-white hover:bg-purple-50 rounded-xl text-left transition-all shadow-sm border border-slate-100 hover:border-purple-200 group"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-purple-100 to-indigo-100 text-purple-600 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:from-purple-200 group-hover:to-indigo-200 transition-colors">
              {option.emoji || option.id || index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-slate-800 text-sm">{option.label}</div>
              {option.description && (
                <div className="text-xs text-slate-500 truncate">{option.description}</div>
              )}
            </div>
            <ChevronRight size={16} className="text-slate-300 group-hover:text-purple-500 transition-colors flex-shrink-0" />
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════════════════════════════════════════

function Confetti() {
  const colors = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444']
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 0.5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    size: Math.random() * 8 + 4
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ 
            x: `${piece.x}%`, 
            y: -20, 
            rotate: 0,
            opacity: 1 
          }}
          animate={{ 
            y: '100vh', 
            rotate: piece.rotation + 720,
            opacity: [1, 1, 0]
          }}
          transition={{ 
            duration: 2.5,
            delay: piece.delay,
            ease: 'easeIn'
          }}
          style={{
            position: 'absolute',
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            borderRadius: piece.size > 8 ? '2px' : '50%'
          }}
        />
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════════════════════════

function formatActionLabel(action) {
  const labels = {
    'update_section_content': action.detail || 'Contenu modifie',
    'update_header': 'Header modifie',
    'update_footer': 'Footer modifie',
    'set_theme': `Theme: ${action.detail}`,
    'add_section': `+ ${action.detail}`,
    'remove_section': 'Section supprimee',
    'update_section_variant': action.detail || 'Layout modifie',
    'update_section_items': action.detail || 'Items mis a jour',
    'generate_section_content': `${action.detail} genere`,
    'update_site_info': 'Info modifiee',
    'bulk_update': 'Modifications multiples'
  }
  return labels[action.type] || action.type
}

export default AIAssistantPanel
