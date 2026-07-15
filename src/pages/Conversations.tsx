import { Search, Plus, ChevronDown, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react'
import { useState } from 'react'

interface Conversation {
  key: string
  title: string
  totalLines: number
  status: 'Active' | 'Draft'
  lastUpdated: string
}

const STATUS_STYLE: Record<string, string> = {
  Active: 'bg-[#F0FDF4] text-[#15803D]',
  Draft: 'bg-[#F3F4F6] text-[#6B7280]',
}

const conversations: Conversation[] = [
  { key: 'conv_elder_intro', title: 'Elder Maren Introduction', totalLines: 24, status: 'Active', lastUpdated: '2024-07-09 14:22' },
  { key: 'conv_merchant_daily', title: 'Market Merchant Daily Greeting', totalLines: 8, status: 'Active', lastUpdated: '2024-07-08 09:11' },
  { key: 'conv_harvest_quest_start', title: 'Harvest Quest: First Contact', totalLines: 31, status: 'Active', lastUpdated: '2024-07-07 16:45' },
  { key: 'conv_fishing_tutorial', title: 'Fishing Minigame Tutorial', totalLines: 17, status: 'Active', lastUpdated: '2024-07-06 11:30' },
  { key: 'conv_npc_inn_keeper', title: 'Inn Keeper — Room Booking', totalLines: 12, status: 'Draft', lastUpdated: '2024-07-05 18:04' },
  { key: 'conv_ch3_reveal', title: 'Chapter 3 — The Revelation', totalLines: 46, status: 'Active', lastUpdated: '2024-07-04 20:18' },
  { key: 'conv_mining_warning', title: 'Cave Guardian Warning', totalLines: 9, status: 'Draft', lastUpdated: '2024-07-03 13:52' },
  { key: 'conv_egg_event_start', title: 'Egg Catching Event — Intro', totalLines: 14, status: 'Active', lastUpdated: '2024-07-02 10:00' },
  { key: 'conv_blacksmith_upgrade', title: 'Blacksmith Tool Upgrade', totalLines: 21, status: 'Draft', lastUpdated: '2024-07-01 15:33' },
  { key: 'conv_final_chapter', title: 'Chapter 6 — The Dragon Awakens', totalLines: 68, status: 'Draft', lastUpdated: '2024-06-28 22:10' },
  { key: 'conv_town_festival', title: 'Sunfield Village Festival', totalLines: 38, status: 'Active', lastUpdated: '2024-06-27 09:45' },
  { key: 'conv_npc_farmer_hint', title: 'Old Farmer — Crop Tips', totalLines: 6, status: 'Active', lastUpdated: '2024-06-25 14:00' },
]

interface Props {
  onEdit: (id: string) => void
  onNew: () => void
}

export default function Conversations({ onEdit, onNew }: Props) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('Recently Updated')
  const [page, setPage] = useState(1)
  const perPage = 8

  const filtered = conversations.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.key.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || c.status === filter
    return matchSearch && matchFilter
  })

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-[#111827] tracking-[-0.3px]">Conversations</h1>
          <p className="text-[14px] text-[#6B7280] mt-1">Manage all NPC conversation scripts and dialogue flows.</p>
        </div>
        <button
          onClick={onNew}
          className="flex items-center gap-2 h-9 px-4 bg-[#111827] text-white text-[13px] font-medium rounded-[9px] hover:bg-[#1F2937] transition-colors cursor-pointer"
        >
          <Plus size={14} />
          Add Conversation
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1 max-w-[320px] h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white focus-within:border-[#2563EB] transition-colors">
          <Search size={13} className="text-[#9CA3AF] shrink-0" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search conversations..."
            className="flex-1 text-[13px] outline-none text-[#111827] placeholder:text-[#9CA3AF] bg-transparent"
          />
        </div>

        <div className="flex items-center gap-2 h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-colors">
          <SlidersHorizontal size={13} className="text-[#6B7280]" />
          <select value={filter} onChange={e => { setFilter(e.target.value); setPage(1) }}
            className="text-[13px] text-[#374151] bg-transparent outline-none cursor-pointer pr-1 appearance-none">
            {['All', 'Active', 'Draft'].map(f => <option key={f}>{f}</option>)}
          </select>
          <ChevronDown size={12} className="text-[#9CA3AF]" />
        </div>

        <div className="flex items-center gap-2 h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white hover:border-[#D1D5DB] transition-colors">
          <ArrowUpDown size={13} className="text-[#6B7280]" />
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="text-[13px] text-[#374151] bg-transparent outline-none cursor-pointer pr-1 appearance-none">
            {['Recently Updated', 'Title A–Z', 'Most Lines', 'Fewest Lines'].map(s => <option key={s}>{s}</option>)}
          </select>
          <ChevronDown size={12} className="text-[#9CA3AF]" />
        </div>

        <div className="flex-1" />
        <span className="text-[12px] text-[#9CA3AF]">{filtered.length} conversations</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[14px] border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-20 flex flex-col items-center gap-3">
            <MessageSquare size={40} className="text-[#D1D5DB]" />
            <p className="text-[14px] font-medium text-[#6B7280]">No conversations found.</p>
            <p className="text-[12px] text-[#9CA3AF]">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#F3F4F6] bg-[#FAFAFA]">
                  {['Conversation Key', 'Title', 'Total Lines', 'Status', 'Last Updated'].map(h => (
                    <th key={h} className="text-left text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-5 py-3">{h}</th>
                  ))}
                  <th className="text-left text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((row, i) => (
                  <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#FAFAFA] transition-colors group">
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-[12px] text-[#6B7280]">{row.key}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => onEdit(row.key)}
                        className="text-[13px] font-medium text-[#111827] hover:text-[#2563EB] transition-colors cursor-pointer text-left"
                      >
                        {row.title}
                      </button>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-[13px] text-[#374151]">{row.totalLines}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${STATUS_STYLE[row.status]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="font-mono text-[12px] text-[#9CA3AF]">{row.lastUpdated}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 text-[12px] whitespace-nowrap">
                        <button onClick={() => onEdit(row.key)} className="text-[#2563EB] hover:underline cursor-pointer font-medium">View</button>
                        <span className="text-[#E5E7EB]">·</span>
                        <button onClick={() => onEdit(row.key)} className="text-[#2563EB] hover:underline cursor-pointer font-medium">Edit</button>
                        <span className="text-[#E5E7EB]">·</span>
                        <button className="text-[#EF4444] hover:underline cursor-pointer font-medium">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#F3F4F6]">
              <span className="text-[12px] text-[#9CA3AF]">
                {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
              </span>
              <div className="flex items-center gap-1">
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    className={`w-8 h-8 text-[12px] rounded-[7px] font-medium transition-colors cursor-pointer ${page === n ? 'bg-[#111827] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'}`}>
                    {n}
                  </button>
                ))}
                <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
