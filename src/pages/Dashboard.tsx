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
  { month: 'Jan', fishing: 6200, farming: 8100, mining: 4300 },
  { month: 'Feb', fishing: 7100, farming: 9400, mining: 5100 },
  { month: 'Mar', fishing: 8800, farming: 10200, mining: 5600 },
  { month: 'Apr', fishing: 7400, farming: 11800, mining: 6200 },
  { month: 'May', fishing: 9200, farming: 12400, mining: 5800 },
  { month: 'Jun', fishing: 10100, farming: 13200, mining: 7100 },
  { month: 'Jul', fishing: 11300, farming: 14200, mining: 8100 },
]

const storyCompletion = [
  { chapter: 'Intro', rate: 98 },
  { chapter: 'Bridge', rate: 85 },
  { chapter: 'Furnace', rate: 71 },
  { chapter: 'Memory', rate: 58 },
  { chapter: 'Farming', rate: 45 },
  { chapter: 'Mining', rate: 31 },
  { chapter: 'Recovery', rate: 12 },
]

const topItems = [
  { name: 'Wheat Crop', count: 184200, color: '#2563EB' },
  { name: 'Wheat Seeds', count: 142800, color: '#22C55E' },
  { name: 'Golden Egg', count: 98400, color: '#F59E0B' },
  { name: 'Midnight Eel', count: 61700, color: '#8B5CF6' },
  { name: 'Elder Wood Log', count: 54300, color: '#EC4899' },
]
const maxItems = Math.max(...topItems.map(t => t.count))

const activities = [
  { player: 'Maple_Harvest', activity: 'Created player account', module: 'Players', time: '2m ago', status: 'success' },
  { player: 'RiverStone22', activity: 'Added item to inventory', module: 'Inventory', time: '8m ago', status: 'success' },
  { player: 'FernValley', activity: 'Discovered codex item', module: 'Codex', time: '15m ago', status: 'success' },
  { player: 'CloudDrifter', activity: 'Completed story event', module: 'World State', time: '22m ago', status: 'success' },
  { player: 'ThornBriar', activity: 'Completed minigame level', module: 'Minigames', time: '34m ago', status: 'danger' },
  { player: 'SunPetal', activity: 'Triggered world flag', module: 'World Flags', time: '41m ago', status: 'success' },
  { player: 'GardenLark', activity: 'Updated farm tile', module: 'World State', time: '1h ago', status: 'success' },
  { player: 'IronSeeds', activity: 'Triggered world flag', module: 'World Flags', time: '1h ago', status: 'warning' },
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
                {[{ label: 'Fishing', color: '#2563EB' }, { label: 'Farming', color: '#22C55E' }, { label: 'Mining', color: '#F59E0B' }].map(l => (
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
                <Line type="monotone" dataKey="fishing" stroke="#2563EB" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="farming" stroke="#22C55E" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="mining" stroke="#F59E0B" strokeWidth={2} dot={false} />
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
