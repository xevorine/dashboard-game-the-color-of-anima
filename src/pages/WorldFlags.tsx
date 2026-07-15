import { Flag } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface WorldFlag {
  flagId: string
  player: string
  triggered: string
  triggeredAt: string
}

const TRIGGERED_STYLE: Record<string, string> = {
  'true': 'bg-[#F0FDF4] text-[#15803D]',
  'false': 'bg-[#F3F4F6] text-[#6B7280]',
}

const flags: WorldFlag[] = [
  { flagId: 'bridge_completed', player: 'Maple_Harvest', triggered: 'true', triggeredAt: '2024-07-01 09:00' },
  { flagId: 'fishing_tutorial_completed', player: 'SunPetal', triggered: 'true', triggeredAt: '2024-07-05 14:22' },
  { flagId: 'farming_unlocked', player: 'CloudDrifter', triggered: 'true', triggeredAt: '2024-06-30 18:45' },
  { flagId: 'furnace_cleaned', player: 'RiverStone22', triggered: 'true', triggeredAt: '2024-06-14 10:11' },
  { flagId: 'first_memory_found', player: 'FernValley', triggered: 'true', triggeredAt: '2024-03-21 11:02' },
  { flagId: 'mining_unlocked', player: 'FernValley', triggered: 'false', triggeredAt: '—' },
  { flagId: 'fishing_tutorial_completed', player: 'GardenLark', triggered: 'false', triggeredAt: '—' },
  { flagId: 'bridge_completed', player: 'NorthWarden', triggered: 'true', triggeredAt: '2024-07-01 09:32' },
  { flagId: 'furnace_cleaned', player: 'MistRunner', triggered: 'true', triggeredAt: '2024-06-22 16:50' },
  { flagId: 'farming_unlocked', player: 'DawnTiller', triggered: 'true', triggeredAt: '2024-02-19 09:14' },
]

const columns: Column[] = [
  {
    key: 'flagId', header: 'Flag ID', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#374151]">{r.flagId}</span>
  },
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
  {
    key: 'triggered', header: 'Triggered',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${TRIGGERED_STYLE[r.triggered]}`}>
        {r.triggered === 'true' ? 'Triggered' : 'Not Triggered'}
      </span>
    )
  },
  {
    key: 'triggeredAt', header: 'Triggered At', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.triggeredAt}</span>
  },
]

export default function WorldFlags() {
  return (
    <CrudPage
      title="World Flags"
      description="Per-player boolean flags that track triggered game events."
      columns={columns}
      data={flags as unknown as Record<string, unknown>[]}
      filterOptions={['Triggered', 'Not Triggered']}
      sortOptions={['Flag A–Z', 'Player A–Z', 'Most Recent']}
      addLabel="Add Flag"
      emptyIcon={<Flag size={40} />}
      emptyMessage="No world flags found."
    />
  )
}
