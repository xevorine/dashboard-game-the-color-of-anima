import { Users } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface Player {
  id: string
  username: string
  money: string
  createdAt: string
}

const players: Player[] = [
  { id: 'PLR-001', username: 'Maple_Harvest', money: '12,500g', createdAt: '2024-01-15' },
  { id: 'PLR-002', username: 'RiverStone22', money: '4,820g', createdAt: '2024-02-03' },
  { id: 'PLR-003', username: 'FernValley', money: '750g', createdAt: '2024-03-20' },
  { id: 'PLR-004', username: 'CloudDrifter', money: '32,150g', createdAt: '2023-11-08' },
  { id: 'PLR-005', username: 'ThornBriar', money: '1,200g', createdAt: '2024-04-01' },
  { id: 'PLR-006', username: 'SunPetal', money: '54,200g', createdAt: '2023-09-14' },
  { id: 'PLR-007', username: 'GardenLark', money: '8,900g', createdAt: '2024-01-28' },
  { id: 'PLR-008', username: 'IronSeeds', money: '250g', createdAt: '2024-05-10' },
  { id: 'PLR-009', username: 'MistRunner', money: '19,300g', createdAt: '2023-12-01' },
  { id: 'PLR-010', username: 'BlazeRoot', money: '50g', createdAt: '2024-06-01' },
  { id: 'PLR-011', username: 'DawnTiller', money: '3,400g', createdAt: '2024-02-18' },
  { id: 'PLR-012', username: 'NorthWarden', money: '41,600g', createdAt: '2023-10-22' },
]

const columns: Column[] = [
  {
    key: 'id', header: 'Player ID', mono: true,
    render: r => <span className="text-[12px] text-[#9CA3AF] font-mono">{r.id}</span>
  },
  {
    key: 'username', header: 'Player Name',
    render: r => (
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-semibold text-[#2563EB]">{r.username[0]}</span>
        </div>
        <span className="text-[13px] font-medium text-[#111827]">{r.username}</span>
      </div>
    )
  },
  {
    key: 'money', header: 'Money', mono: true,
    render: r => <span className="font-mono text-[13px] font-semibold text-[#D97706]">{r.money}</span>
  },
  { key: 'createdAt', header: 'Created At', mono: true },
]

export default function Players() {
  return (
    <CrudPage
      title="Players"
      description="Manage all registered players in the game."
      columns={columns}
      data={players as unknown as Record<string, unknown>[]}
      sortOptions={['Player Name A–Z', 'Created At (Newest)', 'Money (Highest)']}
      addLabel="Add Player"
      emptyIcon={<Users size={40} />}
      emptyMessage="No players found."
    />
  )
}
