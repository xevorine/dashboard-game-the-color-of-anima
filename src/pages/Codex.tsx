import { BookOpen } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface CodexEntry {
  player: string
  item: string
  category: string
  discovered: string
  discoveredAt: string
}

const CATEGORY_STYLE: Record<string, string> = {
  Fish: 'bg-[#EFF6FF] text-[#2563EB]',
  Crop: 'bg-[#F0FDF4] text-[#15803D]',
  Seed: 'bg-[#FFFBEB] text-[#D97706]',
  Egg: 'bg-[#FFF7ED] text-[#EA580C]',
  Wood: 'bg-[#F3F4F6] text-[#374151]',
  Loot: 'bg-[#F5F3FF] text-[#7C3AED]',
  'Knowledge Book': 'bg-[#FEF2F2] text-[#B91C1C]',
}

const entries: CodexEntry[] = [
  { player: 'Maple_Harvest', item: 'Golden Pumpkin', category: 'Crop', discovered: 'true', discoveredAt: '2024-06-01 15:22' },
  { player: 'Maple_Harvest', item: 'Wheat Seeds', category: 'Seed', discovered: 'true', discoveredAt: '2024-06-12 10:08' },
  { player: 'RiverStone22', item: 'Crystal Bass', category: 'Fish', discovered: 'true', discoveredAt: '2024-05-22 06:34' },
  { player: 'CloudDrifter', item: "Ancient Lore Book", category: 'Knowledge Book', discovered: 'true', discoveredAt: '2024-06-30 21:11' },
  { player: 'SunPetal', item: 'Golden Egg', category: 'Egg', discovered: 'true', discoveredAt: '2024-04-18 08:44' },
  { player: 'GardenLark', item: 'Moonstone Ore', category: 'Loot', discovered: 'true', discoveredAt: '2024-05-15 13:57' },
  { player: 'MistRunner', item: 'Farming Almanac', category: 'Knowledge Book', discovered: 'true', discoveredAt: '2024-06-08 19:30' },
  { player: 'NorthWarden', item: 'Rainbow Trout', category: 'Fish', discovered: 'true', discoveredAt: '2024-07-01 11:05' },
  { player: 'DawnTiller', item: 'Midnight Eel', category: 'Fish', discovered: 'true', discoveredAt: '2024-07-05 01:48' },
  { player: 'IronSeeds', item: 'Elder Wood Log', category: 'Wood', discovered: 'true', discoveredAt: '2024-06-20 14:22' },
  { player: 'FernValley', item: 'Wheat Crop', category: 'Crop', discovered: 'true', discoveredAt: '2024-03-25 10:00' },
  { player: 'ThornBriar', item: 'Crystal Bass', category: 'Fish', discovered: 'false', discoveredAt: '—' },
]

const columns: Column[] = [
  {
    key: 'player', header: 'Player',
    render: r => (
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-semibold text-[#2563EB]">{r.player[0]}</span>
        </div>
        <span className="text-[13px] font-medium text-[#111827]">{r.player}</span>
      </div>
    )
  },
  { key: 'item', header: 'Item', render: r => <span className="text-[13px] text-[#374151]">{r.item}</span> },
  {
    key: 'category', header: 'Category',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${CATEGORY_STYLE[r.category] ?? 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.category}
      </span>
    )
  },
  {
    key: 'discovered', header: 'Discovered',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${r.discovered === 'true' ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.discovered === 'true' ? 'Discovered' : 'Not Discovered'}
      </span>
    )
  },
  {
    key: 'discoveredAt', header: 'Discovered At', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.discoveredAt}</span>
  },
]

export default function Codex() {
  return (
    <CrudPage
      title="Codex"
      description="Player codex discovery records across all categories."
      columns={columns}
      data={entries as unknown as Record<string, unknown>[]}
      filterOptions={['Fish', 'Crop', 'Seed', 'Egg', 'Wood', 'Loot', 'Knowledge Book']}
      sortOptions={['Newest First', 'Player A–Z', 'Category', 'Item A–Z']}
      addLabel="Add Entry"
      emptyIcon={<BookOpen size={40} />}
      emptyMessage="No codex entries found."
    />
  )
}
