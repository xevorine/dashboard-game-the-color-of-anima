import { Globe } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface WorldStateRecord {
  player: string
  currentDay: number
  currentPhase: string
  lastUpdated: string
}

const PHASE_STYLE: Record<string, string> = {
  'Introduction': 'bg-[#F3F4F6] text-[#374151]',
  'Bridge Restoration': 'bg-[#FFFBEB] text-[#D97706]',
  'Furnace Cleaning': 'bg-[#FFF7ED] text-[#EA580C]',
  'First Memory': 'bg-[#F5F3FF] text-[#7C3AED]',
  'Farming Unlocked': 'bg-[#F0FDF4] text-[#15803D]',
  'Mining Unlocked': 'bg-[#EFF6FF] text-[#2563EB]',
  'Village Recovery': 'bg-[#ECFDF5] text-[#059669]',
}

const records: WorldStateRecord[] = [
  { player: 'Maple_Harvest', currentDay: 142, currentPhase: 'Farming Unlocked', lastUpdated: '2024-07-10 08:14' },
  { player: 'RiverStone22', currentDay: 88, currentPhase: 'First Memory', lastUpdated: '2024-07-10 08:12' },
  { player: 'FernValley', currentDay: 31, currentPhase: 'Introduction', lastUpdated: '2024-07-07 23:55' },
  { player: 'CloudDrifter', currentDay: 204, currentPhase: 'Mining Unlocked', lastUpdated: '2024-07-10 07:58' },
  { player: 'ThornBriar', currentDay: 67, currentPhase: 'Bridge Restoration', lastUpdated: '2024-07-10 07:44' },
  { player: 'SunPetal', currentDay: 311, currentPhase: 'Village Recovery', lastUpdated: '2024-07-10 08:01' },
  { player: 'GardenLark', currentDay: 119, currentPhase: 'Furnace Cleaning', lastUpdated: '2024-07-10 08:09' },
  { player: 'IronSeeds', currentDay: 12, currentPhase: 'Introduction', lastUpdated: '2024-07-08 19:33' },
  { player: 'MistRunner', currentDay: 177, currentPhase: 'Farming Unlocked', lastUpdated: '2024-07-10 07:52' },
  { player: 'NorthWarden', currentDay: 258, currentPhase: 'Mining Unlocked', lastUpdated: '2024-07-10 08:06' },
  { player: 'DawnTiller', currentDay: 54, currentPhase: 'Bridge Restoration', lastUpdated: '2024-07-10 08:03' },
  { player: 'BlazeRoot', currentDay: 3, currentPhase: 'Introduction', lastUpdated: '2024-06-28 22:11' },
]

const columns: Column[] = [
  {
    key: 'player', header: 'Player',
    render: r => (
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-semibold text-[#2563EB]">{r.player[0]}</span>
        </div>
        <span className="text-[13px] font-medium text-[#111827]">{r.player}</span>
      </div>
    )
  },
  {
    key: 'currentDay', header: 'Current Day',
    render: r => <span className="font-mono text-[13px] text-[#374151]">Day {r.currentDay}</span>
  },
  {
    key: 'currentPhase', header: 'Current Phase',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${PHASE_STYLE[r.currentPhase] ?? 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.currentPhase}
      </span>
    )
  },
  {
    key: 'lastUpdated', header: 'Last Updated', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.lastUpdated}</span>
  },
]

export default function WorldState() {
  return (
    <CrudPage
      title="World State"
      description="Current in-game time and phase for each player."
      columns={columns}
      data={records as unknown as Record<string, unknown>[]}
      filterOptions={['Introduction', 'Bridge Restoration', 'Furnace Cleaning', 'First Memory', 'Farming Unlocked', 'Mining Unlocked', 'Village Recovery']}
      sortOptions={['Player A–Z', 'Day (High → Low)', 'Recently Updated']}
      addLabel="Add Record"
      emptyIcon={<Globe size={40} />}
      emptyMessage="No world state records found."
    />
  )
}
