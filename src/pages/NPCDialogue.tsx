import { Mic } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface NPCLine {
  npcName: string
  conversationKey: string
  lineIndex: number
  text: string
  status: string
}

const STATUS_STYLE: Record<string, string> = {
  Active: 'bg-[#F0FDF4] text-[#15803D]',
  Draft: 'bg-[#F3F4F6] text-[#6B7280]',
}

const lines: NPCLine[] = [
  { npcName: 'Elder Maren', conversationKey: 'conv_elder_intro', lineIndex: 1, text: "Welcome, young farmer. I've been waiting for someone like you.", status: 'Active' },
  { npcName: 'Elder Maren', conversationKey: 'conv_elder_intro', lineIndex: 3, text: 'The harvest has been poor for three seasons. Our village depends on you.', status: 'Active' },
  { npcName: 'Elder Maren', conversationKey: 'conv_ch3_reveal', lineIndex: 1, text: 'The truth behind the withered fields is darker than I feared.', status: 'Active' },
  { npcName: 'Merchant Bram', conversationKey: 'conv_merchant_daily', lineIndex: 1, text: 'Ah, a customer! What can I offer you today?', status: 'Active' },
  { npcName: 'Merchant Bram', conversationKey: 'conv_merchant_daily', lineIndex: 2, text: 'My stock is freshest in the morning. Come back tomorrow for rare seeds.', status: 'Active' },
  { npcName: 'Inn Keeper', conversationKey: 'conv_npc_inn_keeper', lineIndex: 1, text: "Room for the night? That'll be 50 gold.", status: 'Draft' },
  { npcName: 'Cave Guardian', conversationKey: 'conv_mining_warning', lineIndex: 1, text: 'Turn back, surface dweller. These caves are not safe.', status: 'Draft' },
  { npcName: 'Old Farmer', conversationKey: 'conv_npc_farmer_hint', lineIndex: 1, text: 'Water your crops every morning. Never skip a day.', status: 'Active' },
  { npcName: 'Blacksmith Holt', conversationKey: 'conv_blacksmith_upgrade', lineIndex: 1, text: 'Bring me the ore and I can forge something worthy.', status: 'Draft' },
  { npcName: 'Cave Guardian', conversationKey: 'conv_ch3_reveal', lineIndex: 5, text: 'The crystal corruption spreads from below. Beware.', status: 'Active' },
]

const columns: Column[] = [
  { key: 'npcName', header: 'NPC', render: r => (
    <div className="flex items-center gap-2.5">
      <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
        <Mic size={10} className="text-[#2563EB]" />
      </div>
      <span className="text-[13px] font-medium text-[#111827]">{r.npcName}</span>
    </div>
  )},
  { key: 'conversationKey', header: 'Conversation', mono: true, render: r => <span className="font-mono text-[12px] text-[#6B7280]">{r.conversationKey}</span> },
  { key: 'lineIndex', header: 'Line #', render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">#{r.lineIndex}</span> },
  { key: 'text', header: 'Dialogue Text', render: r => <span className="text-[13px] text-[#374151] block max-w-[340px] truncate">{r.text}</span> },
  { key: 'status', header: 'Status', render: r => (
    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${STATUS_STYLE[r.status]}`}>{r.status}</span>
  )},
]

export default function NPCDialogue() {
  return (
    <CrudPage
      title="NPC Dialogue"
      description="All NPC-spoken lines across every conversation."
      columns={columns}
      data={lines as unknown as Record<string, unknown>[]}
      filterOptions={['Active', 'Draft', 'Elder Maren', 'Merchant Bram', 'Cave Guardian']}
      sortOptions={['NPC A–Z', 'Conversation', 'Line Index']}
      addLabel="Add Line"
      emptyIcon={<Mic size={40} />}
      emptyMessage="No NPC dialogue lines found."
    />
  )
}
