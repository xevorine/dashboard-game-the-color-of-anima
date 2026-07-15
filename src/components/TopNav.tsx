import { Search, Bell, ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function TopNav() {
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className="h-[60px] flex items-center gap-4 px-8 border-b border-[#E5E7EB] bg-white shrink-0">
      {/* Search */}
      <div className={`flex items-center gap-2 flex-1 max-w-[360px] h-8 px-3 rounded-[8px] border transition-colors ${
        searchFocused ? 'border-[#2563EB] bg-white' : 'border-[#E5E7EB] bg-[#F9FAFB]'
      }`}>
        <Search size={13} className="text-[#9CA3AF] shrink-0" />
        <input
          type="text"
          placeholder="Search players, items, flags..."
          className="flex-1 text-[13px] bg-transparent outline-none text-[#111827] placeholder:text-[#9CA3AF]"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <kbd className="text-[10px] text-[#9CA3AF] font-mono border border-[#E5E7EB] rounded px-1 py-0.5">⌘K</kbd>
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <div className="flex items-center gap-2">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F3F4F6] transition-colors cursor-pointer">
          <Bell size={15} className="text-[#6B7280]" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
        </button>

        <div className="w-px h-5 bg-[#E5E7EB] mx-1" />

        <button className="flex items-center gap-2 h-8 px-2 rounded-[8px] hover:bg-[#F3F4F6] transition-colors cursor-pointer">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">AD</span>
          </div>
          <span className="text-[13px] font-medium text-[#374151]">Admin</span>
          <ChevronDown size={12} className="text-[#9CA3AF]" />
        </button>
      </div>
    </header>
  )
}
