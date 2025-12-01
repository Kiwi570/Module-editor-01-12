# 🧘 Yoga Editor V32 — Phase 1

Un éditeur de sites web no-code pour studios de yoga, avec assistant IA conversationnel.

## 🚀 Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:5173
```

## 📁 Structure du projet

```
yoga-editor-v32/
├── src/
│   ├── app/                    # Point d'entrée
│   │   ├── App.jsx             # Composant principal
│   │   ├── main.jsx            # Bootstrap React
│   │   └── index.css           # Styles globaux
│   │
│   ├── stores/                 # État global (Zustand)
│   │   ├── useSiteStore.js     # Données du site
│   │   ├── useEditorStore.js   # État de l'éditeur
│   │   ├── useHistoryStore.js  # Undo/Redo
│   │   └── useToastStore.js    # Notifications
│   │
│   ├── hooks/                  # Hooks personnalisés
│   │   ├── useAutoSave.js      # Sauvegarde auto
│   │   └── useKeyboard.js      # Raccourcis clavier
│   │
│   ├── config/                 # Configuration
│   │   ├── sections.js         # 14 sections définies
│   │   ├── themes.js           # 6 thèmes visuels
│   │   ├── icons.js            # Catalogue d'icônes
│   │   ├── fonts.js            # Pairings typographiques
│   │   └── defaults.js         # Contenu par défaut
│   │
│   ├── lib/                    # Utilitaires
│   │   └── cn.js               # Classnames helper
│   │
│   └── components/
│       ├── layout/             # Structure de page
│       ├── sidebar/            # Panneau gauche
│       ├── canvas/             # Preview du site
│       ├── panel/              # Panneau d'édition
│       ├── modals/             # Fenêtres modales
│       ├── ui/                 # Composants atomiques
│       └── sections/           # Les 14 sections
```

## ✅ Phase 1 - Inclus

- [x] Setup complet (Vite + React + Tailwind + Zustand)
- [x] Architecture des fichiers et dossiers
- [x] Stores Zustand (site, editor, history, toast)
- [x] Configuration des 14 sections avec variantes
- [x] Configuration des 6 thèmes
- [x] Catalogue d'icônes par catégories
- [x] Composants UI de base (Button, Input, Toggle, Select, Toast)
- [x] Layout 3 colonnes (Sidebar, Canvas, Panel)
- [x] Toolbar avec Undo/Redo et Preview devices
- [x] Sidebar avec 3 onglets (Sections, Thème, Site)
- [x] Drag & drop des sections
- [x] Sélection de thème et personnalisation couleurs
- [x] Section Hero (6 variantes)
- [x] Section Services (6 variantes)
- [x] Auto-save dans localStorage
- [x] Raccourcis clavier (Ctrl+Z, Ctrl+Y, Ctrl+S)

## 📋 Phases suivantes

### Phase 2 — Canvas & Sections
- Les 12 sections restantes (About, Testimonials, Pricing, etc.)
- Sélection visuelle avec overlay
- Animations Framer Motion

### Phase 3 — Sidebar & Panel
- Panel d'édition contextuel complet
- Éditeur de contenu dynamique
- ColorPicker et IconPicker avancés

### Phase 4 — Fonctionnalités
- ImagePicker (Unsplash)
- Import/Export JSON

### Phase 5 — Intelligence IA
- Assistant Claude
- Actions suggérées

### Phase 6 — Export & Polish
- Générateur HTML complet
- Modal de publication

## 🎨 Thèmes disponibles

| Thème | Emoji | Description |
|-------|-------|-------------|
| Zen Garden | 🧘 | Naturel et apaisant |
| Ocean Calm | 🌊 | Frais et profond |
| Sunset Glow | 🌅 | Chaleureux et accueillant |
| Deep Forest | 🌲 | Terreux et profond |
| Lavender Dreams | 💜 | Spirituel et doux |
| Minimal Pro | ⚫ | Moderne et épuré |

## 🎹 Raccourcis clavier

| Raccourci | Action |
|-----------|--------|
| `Ctrl + Z` | Annuler |
| `Ctrl + Y` | Rétablir |
| `Ctrl + S` | Sauvegarder |
| `P` | Toggle Preview |
| `Escape` | Désélectionner |

## 📄 License

MIT © 2025
