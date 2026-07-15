import {
  LayoutDashboard, Users, Globe, Gamepad2,
  TrendingUp, Settings, Sprout, ChevronDown, MessageSquare
} from 'lucide-react'
import type { Page } from '../App'
import { useState } from 'react'

interface NavItem {
  label: string
  icon: React.ElementType
  page?: Page
  children?: { label: string; page: Page }[]
}

const nav: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
  {
    label: 'Player Management', icon: Users,
    children: [
      { label: 'Players', page: 'players' },
      { label: 'Inventory', page: 'inventory' },
      { label: 'Codex', page: 'codex' },
    ]
  },
  {
    label: 'World', icon: Globe,
    children: [
      { label: 'World State', page: 'world-state' },
      { label: 'World Flags', page: 'world-flags' },
      { label: 'Farm Tiles', page: 'farm-tiles' },
    ]
  },
  {
    label: 'Game Content', icon: Gamepad2,
    children: [
      { label: 'Item Dictionary', page: 'items' },
      { label: 'Minigames', page: 'minigames' },
      { label: 'Story Progress', page: 'story-progress' },
    ]
  },
  {
    label: 'Dialogue Management', icon: MessageSquare,
    children: [
      { label: 'Conversations', page: 'conversations' },
    ]
  },
  {
    label: 'Analytics', icon: TrendingUp,
    children: [
      { label: 'Player Progress', page: 'analytics' },
      { label: 'Minigame Statistics', page: 'analytics' },
    ]
  },
  { label: 'Settings', icon: Settings, page: 'settings' },
]

interface Props {
  currentPage: Page
  onNavigate: (page: Page) => void
}

export default function Sidebar({ currentPage, onNavigate }: Props) {
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(['Player Management', 'World', 'Game Content', 'Dialogue Management', 'Analytics'])
  )

  const toggle = (label: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })
  }

  const isActiveChild = (page: Page) =>
    page === currentPage || (currentPage === 'dialogue-editor' && page === 'conversations')

  return (
    <aside className="w-[240px] shrink-0 flex flex-col border-r border-[#E5E7EB] bg-white overflow-y-auto">
      {/* Logo */}
      <div className="h-[60px] flex items-center gap-2.5 px-5 border-b border-[#E5E7EB]">
        <div className="w-7 h-7 rounded-[8px] bg-[#2563EB] flex items-center justify-center">
          <Sprout size={15} color="white" strokeWidth={2.5} />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-[#111827] leading-none">HarvestAdmin</p>
          <p className="text-[10px] text-[#6B7280] mt-0.5">Game Dashboard</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5">
        {nav.map((item, i) => {
          const isGroup = !!item.children
          const isOpen = expanded.has(item.label)
          const isActive = item.page === currentPage

          if (!isGroup) {
            return (
              <button
                key={i}
                onClick={() => item.page && onNavigate(item.page)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#374151] hover:bg-[#F9FAFB] hover:text-[#111827]'
                }`}
              >
                <item.icon size={15} strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </button>
            )
          }

          return (
            <div key={i}>
              {i > 0 && <div className="my-2 border-t border-[#F3F4F6]" />}
              <button
                onClick={() => toggle(item.label)}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-[12px] font-semibold text-[#9CA3AF] uppercase tracking-wider transition-colors hover:text-[#6B7280] cursor-pointer"
              >
                <item.icon size={13} strokeWidth={2} />
                <span className="flex-1 text-left">{item.label}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform ${isOpen ? 'rotate-0' : '-rotate-90'}`}
                />
              </button>
              {isOpen && (
                <div className="ml-4 mt-0.5 space-y-0.5">
                  {item.children!.map((child, j) => {
                    const childActive = isActiveChild(child.page)
                    return (
                      <button
                        key={j}
                        onClick={() => onNavigate(child.page)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[13px] transition-colors cursor-pointer ${
                          childActive
                            ? 'bg-[#EFF6FF] text-[#2563EB] font-medium'
                            : 'text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#374151]'
                        }`}
                      >
                        {child.label}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[#E5E7EB]">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] hover:bg-[#F9FAFB] cursor-pointer transition-colors">
          <div className="w-6 h-6 rounded-full bg-[#2563EB] flex items-center justify-center shrink-0">
            <span className="text-[10px] font-bold text-white">AD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-medium text-[#111827] truncate">Admin User</p>
            <p className="text-[11px] text-[#9CA3AF] truncate">admin@harvest.game</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
