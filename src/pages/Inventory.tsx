import { Package } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface InventoryItem {
  id: string
  player: string
  itemName: string
  category: string
  rarity: string
  quantity: number
  quality: 'Normal' | 'Premium'
  acquiredAt: string
}

const QUALITY_STYLE: Record<string, string> = {
  Normal: 'bg-[#F3F4F6] text-[#6B7280]',
  Premium: 'bg-[#FFFBEB] text-[#D97706]', // styled with amber/gold look
}

const RARITY_STYLE: Record<string, string> = {
  Common: 'bg-[#F3F4F6] text-[#6B7280]',
  Rare: 'bg-[#EFF6FF] text-[#2563EB]',
  Epic: 'bg-[#F5F3FF] text-[#7C3AED]',
  Legendary: 'bg-[#FFFBEB] text-[#D97706]',
  Special: 'bg-[#FEF2F2] text-[#B91C1C]',
}

const inventory: InventoryItem[] = [
  { id: 'INV-001', player: 'Maple_Harvest', itemName: 'Golden Pumpkin', category: 'Crop', rarity: 'Legendary', quantity: 3, quality: 'Premium', acquiredAt: '2024-07-01 09:12' },
  { id: 'INV-002', player: 'Maple_Harvest', itemName: 'Wheat Seeds', category: 'Seed', rarity: 'Common', quantity: 48, quality: 'Normal', acquiredAt: '2024-07-01 09:12' },
  { id: 'INV-003', player: 'RiverStone22', itemName: 'Midnight Eel', category: 'Fish', rarity: 'Rare', quantity: 5, quality: 'Premium', acquiredAt: '2024-05-20 11:04' },
  { id: 'INV-004', player: 'CloudDrifter', itemName: 'Ancient Lore Book', category: 'Knowledge Book', rarity: 'Special', quantity: 1, quality: 'Premium', acquiredAt: '2024-06-30 16:55' },
  { id: 'INV-005', player: 'SunPetal', itemName: 'Golden Egg', category: 'Egg', rarity: 'Epic', quantity: 2, quality: 'Premium', acquiredAt: '2024-04-18 08:22' },
  { id: 'INV-006', player: 'GardenLark', itemName: 'Elder Wood Log', category: 'Wood', rarity: 'Common', quantity: 15, quality: 'Normal', acquiredAt: '2024-03-02 13:41' },
  { id: 'INV-007', player: 'MistRunner', itemName: 'Moonstone Ore', category: 'Loot', rarity: 'Rare', quantity: 7, quality: 'Premium', acquiredAt: '2024-07-05 20:18' },
  { id: 'INV-008', player: 'NorthWarden', itemName: 'Hardwood Log', category: 'Wood', rarity: 'Rare', quantity: 23, quality: 'Normal', acquiredAt: '2024-06-28 15:07' },
  { id: 'INV-009', player: 'FernValley', itemName: 'Wheat Crop', category: 'Crop', rarity: 'Common', quantity: 100, quality: 'Normal', acquiredAt: '2024-03-25 10:33' },
  { id: 'INV-010', player: 'DawnTiller', module: 'Fish', itemName: 'Rainbow Trout', category: 'Fish', rarity: 'Rare', quantity: 3, quality: 'Normal', acquiredAt: '2024-07-08 06:45' }
] as unknown as InventoryItem[]

const columns: Column[] = [
  {
    key: 'id', header: 'Inventory ID', mono: true,
    render: r => <span className="text-[12px] text-[#9CA3AF] font-mono">{r.id}</span>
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
  { key: 'itemName', header: 'Item Name', render: r => <span className="text-[13px] text-[#374151]">{r.itemName}</span> },
  {
    key: 'category', header: 'Category',
    render: r => <span className="text-[11px] font-medium px-2 py-0.5 rounded-[5px] bg-[#F3F4F6] text-[#374151]">{r.category}</span>
  },
  {
    key: 'rarity', header: 'Rarity',
    render: r => <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${RARITY_STYLE[r.rarity]}`}>{r.rarity}</span>
  },
  {
    key: 'quantity', header: 'Quantity',
    render: r => <span className="font-mono text-[13px] font-semibold text-[#374151]">{r.quantity}</span>
  },
  {
    key: 'quality', header: 'Quality',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${QUALITY_STYLE[r.quality] ?? 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.quality}
      </span>
    )
  },
  {
    key: 'acquiredAt', header: 'Acquired At', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.acquiredAt}</span>
  },
]

export default function Inventory() {
  return (
    <CrudPage
      title="Inventory"
      description="All player inventory items across the game."
      columns={columns}
      data={inventory as unknown as Record<string, unknown>[]}
      filterOptions={['Fish', 'Crop', 'Seed', 'Egg', 'Wood', 'Loot', 'Knowledge Book']}
      sortOptions={['Newest First', 'Oldest First', 'Quantity (High → Low)']}
      addLabel="Add Item"
      emptyIcon={<Package size={40} />}
      emptyMessage="No inventory items found."
    />
  )
}
