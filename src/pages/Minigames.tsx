import { Gamepad2 } from 'lucide-react'
import { CrudPage, type Column } from '../components/CrudPage'

interface Minigame {
  id: string
  name: string
  type: 'System' | 'Story'
  maxLevel: number
  totalPlayers: string
  highestScore: string
  totalPlays: string
}

const TYPE_STYLE: Record<string, string> = {
  System: 'bg-[#EFF6FF] text-[#2563EB]',
  Story: 'bg-[#F5F3FF] text-[#7C3AED]',
}

const minigames: Minigame[] = [
  { id: 'MG-001', name: 'Lake Fishing', type: 'System', maxLevel: 10, totalPlayers: '12,400', highestScore: '9,800', totalPlays: '48,200' },
  { id: 'MG-002', name: 'Harvest Rush', type: 'System', maxLevel: 5, totalPlayers: '15,800', highestScore: '3,820', totalPlays: '61,400' },
  { id: 'MG-003', name: 'Crystal Mine', type: 'System', maxLevel: 20, totalPlayers: '8,400', highestScore: '15,190', totalPlays: '33,900' },
  { id: 'MG-004', name: 'Timber Chase', type: 'System', maxLevel: 5, totalPlayers: '9,200', highestScore: '5,670', totalPlays: '29,100' },
  { id: 'MG-005', name: 'Egg Catching Festival', type: 'System', maxLevel: 3, totalPlayers: '7,100', highestScore: '1,980', totalPlays: '18,700' },
  { id: 'MG-006', name: 'Bridge Restoration Event', type: 'Story', maxLevel: 1, totalPlayers: '24,381', highestScore: '—', totalPlays: '24,381' },
  { id: 'MG-007', name: 'Furnace Cleanse Event', type: 'Story', maxLevel: 1, totalPlayers: '18,200', highestScore: '—', totalPlays: '18,200' },
]

const columns: Column<Minigame>[] = [
  { key: 'id', header: 'Minigame ID', mono: true, render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.id}</span> },
  { key: 'name', header: 'Minigame Name', render: r => <span className="text-[13px] font-medium text-[#111827]">{r.name}</span> },
  { key: 'type', header: 'Type', render: r => <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${TYPE_STYLE[r.type]}`}>{r.type}</span> },
  { key: 'maxLevel', header: 'Maximum Level', render: r => <span className="font-mono text-[13px] text-[#374151]">{r.maxLevel}</span> },
  { key: 'totalPlayers', header: 'Total Players', mono: true, render: r => <span className="font-mono text-[12px]">{r.totalPlayers}</span> },
  { key: 'highestScore', header: 'Highest Score', mono: true, render: r => <span className="font-mono text-[12px]">{r.highestScore}</span> },
  { key: 'totalPlays', header: 'Total Plays', mono: true, render: r => <span className="font-mono text-[12px]">{r.totalPlays}</span> },
]

export default function Minigames() {
  return (
    <CrudPage
      title="Minigames"
      description="Manage all game minigames and their configurations."
      columns={columns as unknown as Column<Record<string, unknown>>[]}
      data={minigames as unknown as Record<string, unknown>[]}
      filterOptions={['System', 'Story']}
      sortOptions={['Name A–Z', 'Most Plays']}
      addLabel="Add Minigame"
      emptyIcon={<Gamepad2 size={40} />}
      emptyMessage="No minigames configured."
    />
  )
}
