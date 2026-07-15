import { useState, lazy, Suspense } from 'react'
import Layout from './components/Layout'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Players = lazy(() => import('./pages/Players'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Items = lazy(() => import('./pages/Items'))
const WorldState = lazy(() => import('./pages/WorldState'))
const FarmTiles = lazy(() => import('./pages/FarmTiles'))
const WorldFlags = lazy(() => import('./pages/WorldFlags'))
const Codex = lazy(() => import('./pages/Codex'))
const Minigames = lazy(() => import('./pages/Minigames'))
const StoryProgress = lazy(() => import('./pages/StoryProgress'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Settings = lazy(() => import('./pages/Settings'))
const Conversations = lazy(() => import('./pages/Conversations'))
const DialogueEditor = lazy(() => import('./pages/DialogueEditor'))
const NPCDialogue = lazy(() => import('./pages/NPCDialogue'))
const PlayerResponses = lazy(() => import('./pages/PlayerResponses'))

export type Page =
  | 'dashboard'
  | 'players'
  | 'inventory'
  | 'codex'
  | 'world-state'
  | 'world-flags'
  | 'farm-tiles'
  | 'items'
  | 'minigames'
  | 'story-progress'
  | 'analytics'
  | 'settings'
  | 'conversations'
  | 'dialogue-editor'
  | 'npc-dialogue'
  | 'player-responses'

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-48">
      <div className="w-5 h-5 border-2 border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard')
  const [editingConversationId, setEditingConversationId] = useState<string | null>(null)

  const handleNavigate = (page: Page) => {
    setCurrentPage(page)
    if (page !== 'dialogue-editor') setEditingConversationId(null)
  }

  const openEditor = (id: string) => {
    setEditingConversationId(id)
    setCurrentPage('dialogue-editor')
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />
      case 'players': return <Players />
      case 'inventory': return <Inventory />
      case 'codex': return <Codex />
      case 'world-state': return <WorldState />
      case 'world-flags': return <WorldFlags />
      case 'farm-tiles': return <FarmTiles />
      case 'items': return <Items />
      case 'minigames': return <Minigames />
      case 'story-progress': return <StoryProgress />
      case 'analytics': return <Analytics />
      case 'settings': return <Settings />
      case 'conversations': return <Conversations onEdit={openEditor} onNew={() => openEditor('new')} />
      case 'dialogue-editor': return <DialogueEditor conversationId={editingConversationId} onBack={() => setCurrentPage('conversations')} />
      case 'npc-dialogue': return <NPCDialogue />
      case 'player-responses': return <PlayerResponses />
      default: return <Dashboard />
    }
  }

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      <Suspense fallback={<PageLoader />}>
        {renderPage()}
      </Suspense>
    </Layout>
  )
}
