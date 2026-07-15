import { User } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface PlayerResponse {
  conversationKey: string
  choiceIndex: number
  responseText: string
  nextDialogue: string
  requiredFlag: string
  triggeredFlag: string
}

const responses: PlayerResponse[] = [
  { conversationKey: 'conv_elder_intro', choiceIndex: 1, responseText: 'Thank you, Elder. What do you need from me?', nextDialogue: 'conv_harvest_quest_start', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_elder_intro', choiceIndex: 2, responseText: "I'm just passing through.", nextDialogue: '—', requiredFlag: '—', triggeredFlag: 'FLAG_TUTORIAL_COMPLETE' },
  { conversationKey: 'conv_merchant_daily', choiceIndex: 1, responseText: "What's your best item today?", nextDialogue: '—', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_merchant_daily', choiceIndex: 2, responseText: "I'll come back later.", nextDialogue: '—', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_ch3_reveal', choiceIndex: 1, responseText: 'What is causing the corruption?', nextDialogue: 'conv_ch3_reveal', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_ch3_reveal', choiceIndex: 2, responseText: 'I will stop it, no matter what.', nextDialogue: '—', requiredFlag: 'FLAG_BOSS_RAID_UNLOCKED', triggeredFlag: '—' },
  { conversationKey: 'conv_mining_warning', choiceIndex: 1, responseText: 'I am brave enough. Stand aside.', nextDialogue: '—', requiredFlag: '—', triggeredFlag: 'FLAG_BOSS_RAID_UNLOCKED' },
  { conversationKey: 'conv_mining_warning', choiceIndex: 2, responseText: "You're right. I'll prepare first.", nextDialogue: '—', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_npc_inn_keeper', choiceIndex: 1, responseText: "Yes, I'd like a room.", nextDialogue: '—', requiredFlag: '—', triggeredFlag: '—' },
  { conversationKey: 'conv_npc_inn_keeper', choiceIndex: 2, responseText: "Too expensive. Never mind.", nextDialogue: '—', requiredFlag: '—', triggeredFlag: '—' },
]

const FlagCell = ({ value }: { value: string }) =>
  value === '—'
    ? <span className="text-[12px] text-[#9CA3AF]">—</span>
    : <span className="font-mono text-[11px] bg-[#F3F4F6] text-[#374151] px-2 py-0.5 rounded">{value}</span>

const columns: Column[] = [
  { key: 'conversationKey', header: 'Conversation', mono: true, render: r => <span className="font-mono text-[12px] text-[#6B7280]">{r.conversationKey}</span> },
  { key: 'choiceIndex', header: '#', render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">#{r.choiceIndex}</span> },
  { key: 'responseText', header: 'Response Text', render: r => (
    <div className="flex items-start gap-2.5 max-w-[280px]">
      <div className="w-5 h-5 rounded-full bg-[#F0FDF4] flex items-center justify-center shrink-0 mt-0.5">
        <User size={10} className="text-[#15803D]" />
      </div>
      <span className="text-[13px] text-[#374151] line-clamp-2">{r.responseText}</span>
    </div>
  )},
  { key: 'nextDialogue', header: 'Next Dialogue', mono: true, render: r => (
    r.nextDialogue === '—'
      ? <span className="text-[12px] text-[#9CA3AF]">—</span>
      : <span className="font-mono text-[12px] text-[#2563EB]">{r.nextDialogue}</span>
  )},
  { key: 'requiredFlag', header: 'Required Flag', render: r => <FlagCell value={r.requiredFlag} /> },
  { key: 'triggeredFlag', header: 'Triggered Flag', render: r => <FlagCell value={r.triggeredFlag} /> },
]

export default function PlayerResponses() {
  return (
    <CrudPage
      title="Player Responses"
      description="All player dialogue choices and their flag conditions."
      columns={columns}
      data={responses as unknown as Record<string, unknown>[]}
      filterOptions={['Has Required Flag', 'Has Triggered Flag', 'Has Next Dialogue']}
      sortOptions={['Conversation A–Z', 'Choice Index']}
      addLabel="Add Response"
      emptyIcon={<User size={40} />}
      emptyMessage="No player responses found."
    />
  )
}
