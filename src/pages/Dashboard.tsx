import {
  Users, Gamepad2, BookOpen, BookMarked,
  TrendingUp, TrendingDown
} from 'lucide-react'
import {
  LineChart, Line, BarChart, Bar,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts'
import { useState, useEffect } from 'react'

const kpis = [
  {
    label: 'Total Players',
    value: '24,381',
    change: '+12.4%',
    up: true,
    sub: 'vs last month',
    icon: Users,
    color: '#2563EB',
    bg: '#EFF6FF',
  },
  {
    label: 'Total Minigame Plays',
    value: '191,300',
    change: '+8.2%',
    up: true,
    sub: 'last 30 days',
    icon: Gamepad2,
    color: '#22C55E',
    bg: '#F0FDF4',
  },
  {
    label: 'Codex Discovery Rate',
    value: '61.3%',
    change: '+3.5%',
    up: true,
    sub: 'avg entries unlocked',
    icon: BookMarked,
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
  {
    label: 'Story Completion',
    value: '34.8%',
    change: '-2.1%',
    up: false,
    sub: 'avg across players',
    icon: BookOpen,
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
]

const playerGrowth = [
  { month: 'Jan', players: 14200 },
  { month: 'Feb', players: 15800 },
  { month: 'Mar', players: 16400 },
  { month: 'Apr', players: 18100 },
  { month: 'May', players: 19700 },
  { month: 'Jun', players: 21300 },
  { month: 'Jul', players: 24381 },
]

const minigameActivity = [
  { month: 'Jan', Fishing: 6200, Farming: 8100, Hunting: 4300, Chopping: 2000, 'Gathering Eggs': 3100 },
  { month: 'Feb', Fishing: 7100, Farming: 9400, Hunting: 5100, Chopping: 2200, 'Gathering Eggs': 3400 },
  { month: 'Mar', Fishing: 8800, Farming: 10200, Hunting: 5600, Chopping: 2500, 'Gathering Eggs': 3800 },
  { month: 'Apr', Fishing: 7400, Farming: 11800, Hunting: 6200, Chopping: 2800, 'Gathering Eggs': 4100 },
  { month: 'May', Fishing: 9200, Farming: 12400, Hunting: 5800, Chopping: 2600, 'Gathering Eggs': 4400 },
  { month: 'Jun', Fishing: 10100, Farming: 13200, Hunting: 7100, Chopping: 3100, 'Gathering Eggs': 4800 },
  { month: 'Jul', Fishing: 11300, Farming: 14200, Hunting: 8100, Chopping: 3500, 'Gathering Eggs': 5200 },
]

const storyCompletion = [
  { chapter: 'Awakening', rate: 98 },
  { chapter: 'The First Color', rate: 85 },
  { chapter: 'Shadows of the Past', rate: 71 },
  { chapter: 'Restoring the Hue', rate: 58 },
  { chapter: 'The Void Encounter', rate: 45 },
  { chapter: 'Prismatic Core', rate: 31 },
  { chapter: 'True Anima', rate: 12 },
]

const topItems = [
  { name: 'Crimson Anima Crystal', count: 184200, color: '#2563EB' },
  { name: 'Azure Soul Shard', count: 142800, color: '#22C55E' },
  { name: 'Golden Essence', count: 98400, color: '#F59E0B' },
  { name: 'Void Fragment', count: 61700, color: '#8B5CF6' },
  { name: 'Ethereal Thread', count: 54300, color: '#EC4899' },
]
const maxItems = Math.max(...topItems.map(t => t.count))

const activities = [
  { player: 'AuraSeeker', activity: 'Created player account', module: 'Players', time: '2m ago', status: 'success' },
  { player: 'CrimsonBlade', activity: 'Received Pop-Up Reward in Gathering Eggs', module: 'Minigames', time: '8m ago', status: 'success' },
  { player: 'VoidWalker', activity: 'Talked to NPC Torvak (Neuroticism +1)', module: 'Dialogue', time: '15m ago', status: 'success' },
  { player: 'AzureMage', activity: 'Completed story event: Phase 1', module: 'World State', time: '22m ago', status: 'success' },
  { player: 'SoulWeaver', activity: 'Failed minigame: Fishing', module: 'Minigames', time: '34m ago', status: 'danger' },
  { player: 'PrismaticHero', activity: 'Triggered world flag: Bridge Repaired', module: 'World Flags', time: '41m ago', status: 'success' },
  { player: 'GoldenKnight', activity: 'Updated OCEAN profile (High Openness)', module: 'Psychometrics', time: '1h ago', status: 'success' },
  { player: 'ShadowFaller', activity: 'Aborted minigame: Hunting & Battle', module: 'Minigames', time: '1h ago', status: 'warning' },
]

const STATUS_STYLES: Record<string, string> = {
  success: 'bg-[#F0FDF4] text-[#15803D]',
  warning: 'bg-[#FFFBEB] text-[#B45309]',
  danger: 'bg-[#FEF2F2] text-[#B91C1C]',
}
const STATUS_LABELS: Record<string, string> = {
  success: 'Success',
  warning: 'Warning',
  danger: 'Flagged',
}

const tooltipStyle = {
  border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12,
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
}

export default function Dashboard() {
  const [chartsReady, setChartsReady] = useState(false)
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const id = requestAnimationFrame(() => setChartsReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const perPage = 5
  const filtered = filter === 'all' ? activities : activities.filter(a => a.status === filter)
  const totalPages = Math.ceil(filtered.length / perPage)
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  const skeletonRow = (
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[268px] animate-pulse" />
      <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[268px] animate-pulse" />
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-[22px] font-semibold text-[#111827] tracking-[-0.3px]">Welcome back, Admin</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Monitor player progression and manage game content.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <div key={i} className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#6B7280] uppercase tracking-wider">{k.label}</p>
                <p className="text-[26px] font-semibold text-[#111827] mt-1.5 tracking-[-0.5px]">{k.value}</p>
              </div>
              <div className="w-9 h-9 rounded-[10px] flex items-center justify-center" style={{ background: k.bg }}>
                <k.icon size={16} style={{ color: k.color }} />
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              {k.up
                ? <TrendingUp size={12} className="text-[#22C55E]" />
                : <TrendingDown size={12} className="text-[#EF4444]" />
              }
              <span className={`text-[12px] font-medium ${k.up ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>{k.change}</span>
              <span className="text-[12px] text-[#9CA3AF]">{k.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1: Player Growth + Minigame Activity */}
      {!chartsReady ? skeletonRow : (
        <div className="grid grid-cols-2 gap-6">
          {/* Player Growth */}
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-[14px] font-semibold text-[#111827]">Player Growth</p>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">Total registered players over time</p>
              </div>
              <span className="text-[11px] font-medium text-[#2563EB] bg-[#EFF6FF] px-2 py-1 rounded-[6px]">Last 7 months</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={playerGrowth} margin={{ left: -10, right: 8, top: 4, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [(v as number).toLocaleString(), 'Players']} />
                <Line type="monotone" dataKey="players" stroke="#2563EB" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#2563EB' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Minigame Activity */}
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[14px] font-semibold text-[#111827]">Minigame Activity</p>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">Monthly play sessions by type</p>
              </div>
              <div className="flex items-center gap-3">
                {[
                  { label: 'Fishing', color: '#2563EB' },
                  { label: 'Farming', color: '#22C55E' },
                  { label: 'Hunting', color: '#F59E0B' },
                  { label: 'Chopping', color: '#8B5CF6' },
                  { label: 'Gathering Eggs', color: '#EC4899' },
                ].map(l => (
                  <div key={l.label} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: l.color }} />
                    <span className="text-[11px] text-[#6B7280]">{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={minigameActivity} margin={{ left: -10, right: 8, top: 4, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [(v as number).toLocaleString(), 'Plays']} />
                <Line type="monotone" dataKey="Fishing" stroke="#2563EB" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Farming" stroke="#22C55E" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Hunting" stroke="#F59E0B" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Chopping" stroke="#8B5CF6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Gathering Eggs" stroke="#EC4899" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Charts Row 2: Story Completion + Most Collected Items */}
      {chartsReady && (
        <div className="grid grid-cols-2 gap-6">
          {/* Story Completion */}
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="mb-5">
              <p className="text-[14px] font-semibold text-[#111827]">Story Completion</p>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">% of players who completed each chapter</p>
            </div>
            <ResponsiveContainer width="100%" height={190}>
              <BarChart data={storyCompletion} layout="vertical" margin={{ left: 0, right: 24, top: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                <YAxis type="category" dataKey="chapter" tick={{ fontSize: 11, fill: '#6B7280' }} axisLine={false} tickLine={false} width={38} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [`${v}%`, 'Completion']} />
                <Bar dataKey="rate" fill="#2563EB" radius={[0, 4, 4, 0]} maxBarSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Most Collected Items */}
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <div className="mb-5">
              <p className="text-[14px] font-semibold text-[#111827]">Most Collected Items</p>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">Total inventory counts across all players</p>
            </div>
            <div className="space-y-4 pt-1">
              {topItems.map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] font-medium text-[#374151]">{item.name}</span>
                    <span className="text-[12px] text-[#6B7280] font-mono">{item.count.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(item.count / maxItems) * 100}%`, background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recent Activities */}
      <div className="bg-white rounded-[14px] border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F3F4F6]">
          <div>
            <p className="text-[14px] font-semibold text-[#111827]">Recent Player Activities</p>
            <p className="text-[12px] text-[#9CA3AF] mt-0.5">{activities.length} events in the last hour</p>
          </div>
          <div className="flex items-center gap-2">
            {['all', 'success', 'warning', 'danger'].map(f => (
              <button
                key={f}
                onClick={() => { setFilter(f); setPage(1) }}
                className={`text-[12px] px-3 py-1.5 rounded-[7px] font-medium transition-colors cursor-pointer capitalize ${
                  filter === f ? 'bg-[#111827] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                }`}
              >
                {f === 'all' ? 'All' : STATUS_LABELS[f]}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-[#F3F4F6]">
              {['Player', 'Activity', 'Module', 'Timestamp', 'Status'].map(h => (
                <th key={h} className="text-left text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row, i) => (
              <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#FAFAFA] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-semibold text-[#2563EB]">{row.player[0]}</span>
                    </div>
                    <span className="text-[13px] font-medium text-[#111827]">{row.player}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-[13px] text-[#374151]">{row.activity}</td>
                <td className="px-5 py-3.5 text-[13px] text-[#6B7280]">{row.module}</td>
                <td className="px-5 py-3.5 text-[12px] text-[#9CA3AF] font-mono">{row.time}</td>
                <td className="px-5 py-3.5">
                  <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${STATUS_STYLES[row.status]}`}>
                    {STATUS_LABELS[row.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-5 py-3.5">
          <span className="text-[12px] text-[#9CA3AF]">
            Showing {Math.min((page - 1) * perPage + 1, filtered.length)}–{Math.min(page * perPage, filtered.length)} of {filtered.length} events
          </span>
          <div className="flex items-center gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
              className="text-[12px] px-3 py-1.5 rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => setPage(n)}
                className={`w-7 h-7 text-[12px] rounded-[7px] font-medium transition-colors cursor-pointer ${page === n ? 'bg-[#111827] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'}`}>
                {n}
              </button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
              className="text-[12px] px-3 py-1.5 rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
