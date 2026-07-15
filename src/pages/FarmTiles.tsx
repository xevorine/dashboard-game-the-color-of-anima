import { Grid3x3 } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface FarmTile {
  tileId: string
  player: string
  coordinates: string
  crop: string
  growthStage: string
  hoed: string
  watered: string
  fertilized: string
  ready: string
  updatedAt: string
}

const STAGE_STYLE: Record<string, string> = {
  Empty: 'bg-[#F3F4F6] text-[#6B7280]',
  Seeded: 'bg-[#FFFBEB] text-[#D97706]',
  Sprout: 'bg-[#F0FDF4] text-[#059669]',
  Growing: 'bg-[#ECFDF5] text-[#15803D]',
  Mature: 'bg-[#EFF6FF] text-[#2563EB]',
  Wilted: 'bg-[#FEF2F2] text-[#B91C1C]',
}

const BoolBadge = ({ value }: { value: string }) => (
  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-[5px] ${value === 'true' ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
    {value === 'true' ? 'Yes' : 'No'}
  </span>
)

const tiles: FarmTile[] = [
  { tileId: 'T-0001', player: 'Maple_Harvest', coordinates: '(4, 7)', crop: 'Sunflower', growthStage: 'Mature', hoed: 'true', watered: 'true', fertilized: 'true', ready: 'true', updatedAt: '2m ago' },
  { tileId: 'T-0002', player: 'Maple_Harvest', coordinates: '(4, 8)', crop: 'Wheat', growthStage: 'Growing', hoed: 'true', watered: 'true', fertilized: 'false', ready: 'false', updatedAt: '1h ago' },
  { tileId: 'T-0003', player: 'RiverStone22', coordinates: '(2, 3)', crop: 'Tomato', growthStage: 'Sprout', hoed: 'true', watered: 'true', fertilized: 'true', ready: 'false', updatedAt: '3h ago' },
  { tileId: 'T-0004', player: 'CloudDrifter', coordinates: '(1, 1)', crop: '—', growthStage: 'Empty', hoed: 'false', watered: 'false', fertilized: 'false', ready: 'false', updatedAt: '1d ago' },
  { tileId: 'T-0005', player: 'GardenLark', coordinates: '(6, 2)', crop: 'Pumpkin', growthStage: 'Seeded', hoed: 'true', watered: 'true', fertilized: 'false', ready: 'false', updatedAt: '30m ago' },
  { tileId: 'T-0006', player: 'SunPetal', coordinates: '(3, 5)', crop: 'Blueberry', growthStage: 'Mature', hoed: 'true', watered: 'true', fertilized: 'true', ready: 'true', updatedAt: '5m ago' },
  { tileId: 'T-0007', player: 'FernValley', coordinates: '(2, 9)', crop: 'Carrot', growthStage: 'Wilted', hoed: 'true', watered: 'false', fertilized: 'false', ready: 'false', updatedAt: '2d ago' },
  { tileId: 'T-0008', player: 'MistRunner', coordinates: '(5, 4)', crop: 'Lavender', growthStage: 'Growing', hoed: 'true', watered: 'true', fertilized: 'true', ready: 'false', updatedAt: '45m ago' },
  { tileId: 'T-0009', player: 'NorthWarden', coordinates: '(7, 7)', crop: 'Corn', growthStage: 'Mature', hoed: 'true', watered: 'true', fertilized: 'true', ready: 'true', updatedAt: '10m ago' },
  { tileId: 'T-0010', player: 'DawnTiller', coordinates: '(1, 2)', crop: 'Potato', growthStage: 'Seeded', hoed: 'true', watered: 'true', fertilized: 'false', ready: 'false', updatedAt: '20m ago' },
]

const columns: Column[] = [
  {
    key: 'tileId', header: 'Tile ID', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.tileId}</span>
  },
  {
    key: 'player', header: 'Player',
    render: r => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-semibold text-[#2563EB]">{r.player[0]}</span>
        </div>
        <span className="text-[13px] font-medium text-[#111827]">{r.player}</span>
      </div>
    )
  },
  {
    key: 'coordinates', header: 'Coords', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#6B7280]">{r.coordinates}</span>
  },
  { key: 'crop', header: 'Crop', render: r => <span className="text-[13px] text-[#374151]">{r.crop}</span> },
  {
    key: 'growthStage', header: 'Stage',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${STAGE_STYLE[r.growthStage] ?? ''}`}>
        {r.growthStage}
      </span>
    )
  },
  { key: 'hoed', header: 'Hoed', render: r => <BoolBadge value={r.hoed} /> },
  { key: 'watered', header: 'Watered', render: r => <BoolBadge value={r.watered} /> },
  { key: 'fertilized', header: 'Fertilized', render: r => <BoolBadge value={r.fertilized} /> },
  {
    key: 'ready', header: 'Ready',
    render: r => (
      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-[5px] ${r.ready === 'true' ? 'bg-[#EFF6FF] text-[#2563EB]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.ready === 'true' ? 'Ready' : 'Not Ready'}
      </span>
    )
  },
  {
    key: 'updatedAt', header: 'Updated At',
    render: r => <span className="text-[12px] text-[#9CA3AF]">{r.updatedAt}</span>
  },
]

export default function FarmTiles() {
  return (
    <CrudPage
      title="Farm Tiles"
      description="All active farm tiles with crop and soil state."
      columns={columns}
      data={tiles as unknown as Record<string, unknown>[]}
      filterOptions={['Empty', 'Seeded', 'Growing', 'Mature', 'Wilted']}
      sortOptions={['Player', 'Growth Stage', 'Ready First', 'Recently Updated']}
      addLabel="Add Tile"
      emptyIcon={<Grid3x3 size={40} />}
      emptyMessage="No farm tiles found."
    />
  )
}
