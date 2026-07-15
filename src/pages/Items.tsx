import { Swords } from 'lucide-react'
import { CrudPage, type Column } from '../components/CrudPage'

interface Item {
  id: string
  name: string
  category: string
  rarity: string
  normalSellPrice: string
  premiumSellPrice: string
  stackable: 'Yes' | 'No'
}

const RARITY_STYLE: Record<string, string> = {
  Common: 'bg-[#F3F4F6] text-[#6B7280]',
  Rare: 'bg-[#EFF6FF] text-[#2563EB]',
  Epic: 'bg-[#F5F3FF] text-[#7C3AED]',
  Legendary: 'bg-[#FFFBEB] text-[#D97706]',
  Special: 'bg-[#FEF2F2] text-[#B91C1C]',
}

const items: Item[] = [
  { id: 'ITEM-001', name: 'Wheat Seeds', category: 'Seed', rarity: 'Common', normalSellPrice: '5g', premiumSellPrice: '10g', stackable: 'Yes' },
  { id: 'ITEM-002', name: 'Golden Pumpkin', category: 'Crop', rarity: 'Legendary', normalSellPrice: '250g', premiumSellPrice: '500g', stackable: 'No' },
  { id: 'ITEM-003', name: 'Midnight Eel', category: 'Fish', rarity: 'Rare', normalSellPrice: '120g', premiumSellPrice: '200g', stackable: 'Yes' },
  { id: 'ITEM-004', name: 'Ancient Lore Book', category: 'Knowledge Book', rarity: 'Special', normalSellPrice: '500g', premiumSellPrice: '1000g', stackable: 'No' },
  { id: 'ITEM-005', name: 'Golden Egg', category: 'Egg', rarity: 'Epic', normalSellPrice: '150g', premiumSellPrice: '300g', stackable: 'Yes' },
  { id: 'ITEM-006', name: 'Sunflower Seeds', category: 'Seed', rarity: 'Common', normalSellPrice: '8g', premiumSellPrice: '15g', stackable: 'Yes' },
  { id: 'ITEM-007', name: 'Moonstone Ore', category: 'Loot', rarity: 'Rare', normalSellPrice: '100g', premiumSellPrice: '180g', stackable: 'Yes' },
  { id: 'ITEM-008', name: 'Elder Wood Log', category: 'Wood', rarity: 'Common', normalSellPrice: '15g', premiumSellPrice: '25g', stackable: 'Yes' },
  { id: 'ITEM-009', name: 'Rainbow Trout', category: 'Fish', rarity: 'Rare', normalSellPrice: '80g', premiumSellPrice: '130g', stackable: 'Yes' },
  { id: 'ITEM-010', name: 'Wheat Crop', category: 'Crop', rarity: 'Common', normalSellPrice: '12g', premiumSellPrice: '20g', stackable: 'Yes' },
  { id: 'ITEM-011', name: 'Farming Almanac', category: 'Knowledge Book', rarity: 'Rare', normalSellPrice: '200g', premiumSellPrice: '400g', stackable: 'No' },
  { id: 'ITEM-012', name: 'Diamond', category: 'Loot', rarity: 'Epic', normalSellPrice: '350g', premiumSellPrice: '600g', stackable: 'Yes' },
]

const columns: Column<Item>[] = [
  { key: 'id', header: 'Item ID', mono: true, render: r => <span className="text-[12px] text-[#9CA3AF] font-mono">{r.id}</span> },
  { key: 'name', header: 'Item Name', render: r => <span className="text-[13px] font-medium text-[#111827]">{r.name}</span> },
  { key: 'category', header: 'Category', render: r => <span className="text-[11px] font-medium px-2 py-0.5 rounded-[5px] bg-[#F3F4F6] text-[#374151]">{r.category}</span> },
  { key: 'rarity', header: 'Rarity', render: r => <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${RARITY_STYLE[r.rarity]}`}>{r.rarity}</span> },
  { key: 'normalSellPrice', header: 'Normal Sell Price', mono: true, render: r => <span className="font-mono text-[13px] text-[#374151]">{r.normalSellPrice}</span> },
  { key: 'premiumSellPrice', header: 'Premium Sell Price', mono: true, render: r => <span className="font-mono text-[13px] text-[#D97706]">{r.premiumSellPrice}</span> },
  { key: 'stackable', header: 'Stackable', render: r => <span className={`text-[11px] font-medium px-2 py-0.5 rounded-[5px] ${r.stackable === 'Yes' ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>{r.stackable}</span> },
]

export default function Items() {
  return (
    <CrudPage
      title="Item Dictionary"
      description="Master list of all items in the game world."
      columns={columns as unknown as Column<Record<string, unknown>>[]}
      data={items as unknown as Record<string, unknown>[]}
      filterOptions={['Fish', 'Crop', 'Seed', 'Egg', 'Wood', 'Loot', 'Knowledge Book']}
      sortOptions={['Name A–Z', 'Rarity (Highest)']}
      addLabel="Add Item"
      emptyIcon={<Swords size={40} />}
      emptyMessage="No items in dictionary."
    />
  )
}
