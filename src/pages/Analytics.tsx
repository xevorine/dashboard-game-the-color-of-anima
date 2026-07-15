import { useEffect, useState } from 'react'
import {
  BarChart, Bar, AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const playerGrowthData = [
  { month: 'Jan', players: 14200 },
  { month: 'Feb', players: 15800 },
  { month: 'Mar', players: 16400 },
  { month: 'Apr', players: 18100 },
  { month: 'May', players: 19700 },
  { month: 'Jun', players: 21300 },
  { month: 'Jul', players: 24381 },
]

const minigameActivityData = [
  { month: 'Jan', fishing: 6200, farming: 8100, mining: 4300, woodcutting: 2100, eggCatching: 1500 },
  { month: 'Feb', fishing: 7100, farming: 9400, mining: 5100, woodcutting: 2300, eggCatching: 1800 },
  { month: 'Mar', fishing: 8800, farming: 10200, mining: 5600, woodcutting: 2900, eggCatching: 2200 },
  { month: 'Apr', fishing: 7400, farming: 11800, mining: 6200, woodcutting: 3100, eggCatching: 2500 },
  { month: 'May', fishing: 9200, farming: 12400, mining: 5800, woodcutting: 3400, eggCatching: 2900 },
  { month: 'Jun', fishing: 10100, farming: 13200, mining: 7100, woodcutting: 4100, eggCatching: 3500 },
  { month: 'Jul', fishing: 11300, farming: 14200, mining: 8100, woodcutting: 4900, eggCatching: 4200 },
]

const storyCompletionData = [
  { phase: 'Intro', fullname: 'Introduction', rate: 98 },
  { phase: 'Bridge', fullname: 'Bridge Restoration', rate: 85 },
  { phase: 'Furnace', fullname: 'Furnace Cleaning', rate: 71 },
  { phase: 'Memory', fullname: 'First Memory', rate: 58 },
  { phase: 'Farming', fullname: 'Farming Unlocked', rate: 45 },
  { phase: 'Mining', fullname: 'Mining Unlocked', rate: 31 },
  { phase: 'Recovery', fullname: 'Village Recovery', rate: 12 },
]

const mostCollectedItemsData = [
  { name: 'Wheat Crop', count: 184200, color: '#2563EB' },
  { name: 'Wheat Seeds', count: 142800, color: '#3B82F6' },
  { name: 'Golden Egg', count: 98400, color: '#F59E0B' },
  { name: 'Midnight Eel', count: 61700, color: '#10B981' },
  { name: 'Elder Wood Log', count: 54300, color: '#8B5CF6' },
]
const maxItems = Math.max(...mostCollectedItemsData.map(t => t.count))

const statCards = [
  { label: 'Total Players', value: '24,381', sub: '+12.4% vs last month', positive: true },
  { label: 'Total Minigame Plays', value: '191,300', sub: '+8.2% vs last month', positive: true },
  { label: 'Codex Discovery Rate', value: '61.3%', sub: '+3.5% vs last month', positive: true },
  { label: 'Story Completion Rate', value: '34.8%', sub: '+1.2% vs last month', positive: true },
]

const tooltipStyle = { border: '1px solid #E5E7EB', borderRadius: 8, fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }

function ChartCard({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <p className="text-[14px] font-semibold text-[#111827]">{title}</p>
      <p className="text-[12px] text-[#9CA3AF] mt-0.5 mb-5">{sub}</p>
      {children}
    </div>
  )
}

export default function Analytics() {
  const [chartsReady, setChartsReady] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setChartsReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[22px] font-semibold text-[#111827] tracking-[-0.3px]">Analytics</h1>
        <p className="text-[14px] text-[#6B7280] mt-1">Player progress and minigame performance.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-[14px] border border-[#E5E7EB] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">{s.label}</p>
            <p className="text-[24px] font-semibold text-[#111827] mt-2 tracking-[-0.4px]">{s.value}</p>
            <p className={`text-[12px] mt-1 ${s.positive ? 'text-[#15803D]' : 'text-[#B91C1C]'}`}>{s.sub}</p>
          </div>
        ))}
      </div>

      {!chartsReady && (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[280px] animate-pulse" />
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[280px] animate-pulse" />
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[280px] animate-pulse" />
          <div className="bg-white rounded-[14px] border border-[#E5E7EB] h-[280px] animate-pulse" />
        </div>
      )}

      {chartsReady && (
        <div className="grid grid-cols-2 gap-6">
          {/* Player Growth */}
          <ChartCard title="Player Growth" sub="Total registered players over time">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={playerGrowthData} margin={{ left: -10, right: 8 }}>
                <defs>
                  <linearGradient id="gPlayers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [(v as number).toLocaleString(), 'Players']} />
                <Area type="monotone" dataKey="players" name="Players" stroke="#2563EB" fill="url(#gPlayers)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Minigame Activity */}
          <ChartCard title="Minigame Activity" sub="Monthly play sessions by minigame type">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={minigameActivityData} margin={{ left: -10, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [(v as number).toLocaleString(), 'Plays']} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Line type="monotone" dataKey="fishing" name="Fishing" stroke="#2563EB" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="farming" name="Farming" stroke="#22C55E" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="mining" name="Mining" stroke="#F59E0B" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="woodcutting" name="Woodcutting" stroke="#EC4899" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="eggCatching" name="Egg Catching" stroke="#8B5CF6" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Story Completion */}
          <ChartCard title="Story Completion" sub="Completion rate per progression phase">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={storyCompletionData} margin={{ left: -10, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="fullname" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: unknown) => [`${v}%`, 'Completion Rate']} />
                <Bar dataKey="rate" name="Completion Rate" fill="#2563EB" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Most Collected Items */}
          <ChartCard title="Most Collected Items" sub="Total counts in player inventories">
            <div className="space-y-4 pt-2">
              {mostCollectedItemsData.map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[#374151]">{item.name}</span>
                    <span className="text-[12px] text-[#6B7280] font-mono">{item.count.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 bg-[#F3F4F6] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${(item.count / maxItems) * 100}%`, background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>
      )}
    </div>
  )
}
