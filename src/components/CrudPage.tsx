import { Search, Plus, ChevronDown, SlidersHorizontal, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface Column<T = any> {
  key: string
  header: string
  render?: (row: T) => ReactNode
  mono?: boolean
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface Props<T extends Record<string, any> = Record<string, unknown>> {
  title: string
  description: string
  columns: Column<T>[]
  data: T[]
  filterOptions?: string[]
  sortOptions?: string[]
  onAdd?: () => void
  addLabel?: string
  emptyIcon?: ReactNode
  emptyMessage?: string
  loading?: boolean
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function CrudPage<T extends Record<string, any>>({
  title, description, columns, data,
  filterOptions = [], sortOptions = [],
  onAdd, addLabel = 'Add New',
  emptyIcon, emptyMessage = 'No records found.',
  loading = false,
}: Props<T>) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState(sortOptions[0] ?? '')
  const [page, setPage] = useState(1)
  const perPage = 8

  const filtered = data.filter(row =>
    Object.values(row).some(v => String(v).toLowerCase().includes(search.toLowerCase()))
  )
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const visible = filtered.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-[#111827] tracking-[-0.3px]">{title}</h1>
          <p className="text-[14px] text-[#6B7280] mt-1">{description}</p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 h-9 px-4 bg-[#111827] text-white text-[13px] font-medium rounded-[9px] hover:bg-[#1F2937] transition-colors cursor-pointer"
        >
          <Plus size={14} />
          {addLabel}
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="flex items-center gap-2 flex-1 max-w-[320px] h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white focus-within:border-[#2563EB] transition-colors">
          <Search size={13} className="text-[#9CA3AF] shrink-0" />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="flex-1 text-[13px] outline-none text-[#111827] placeholder:text-[#9CA3AF] bg-transparent"
          />
        </div>

        {filterOptions.length > 0 && (
          <div className="relative">
            <div className="flex items-center gap-2 h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white cursor-pointer hover:border-[#D1D5DB] transition-colors">
              <SlidersHorizontal size={13} className="text-[#6B7280]" />
              <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="text-[13px] text-[#374151] bg-transparent outline-none cursor-pointer pr-1 appearance-none"
              >
                {['All', ...filterOptions].map(f => <option key={f}>{f}</option>)}
              </select>
              <ChevronDown size={12} className="text-[#9CA3AF]" />
            </div>
          </div>
        )}

        {sortOptions.length > 0 && (
          <div className="flex items-center gap-2 h-9 px-3 rounded-[9px] border border-[#E5E7EB] bg-white cursor-pointer hover:border-[#D1D5DB] transition-colors">
            <ArrowUpDown size={13} className="text-[#6B7280]" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-[13px] text-[#374151] bg-transparent outline-none cursor-pointer pr-1 appearance-none"
            >
              {sortOptions.map(s => <option key={s}>{s}</option>)}
            </select>
            <ChevronDown size={12} className="text-[#9CA3AF]" />
          </div>
        )}

        <div className="flex-1" />
        <span className="text-[12px] text-[#9CA3AF]">{filtered.length} records</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[14px] border border-[#E5E7EB] shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
        {loading ? (
          <LoadingState />
        ) : filtered.length === 0 ? (
          <EmptyState icon={emptyIcon} message={emptyMessage} />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#F3F4F6] bg-[#FAFAFA]">
                    {columns.map(col => (
                      <th key={col.key} className="text-left text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-5 py-3">
                        {col.header}
                      </th>
                    ))}
                    <th className="text-left text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider px-5 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((row, i) => (
                    <tr key={i} className="border-b border-[#F9FAFB] hover:bg-[#FAFAFA] transition-colors group">
                      {columns.map(col => (
                        <td key={col.key} className={`px-5 py-3.5 ${col.mono ? 'font-mono text-[12px]' : 'text-[13px]'} text-[#374151]`}>
                          {col.render ? col.render(row) : String(row[col.key] ?? '')}
                        </td>
                      ))}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5 text-[12px] whitespace-nowrap">
                          <button className="text-[#2563EB] hover:underline cursor-pointer font-medium">View</button>
                          <span className="text-[#E5E7EB]">·</span>
                          <button className="text-[#2563EB] hover:underline cursor-pointer font-medium">Edit</button>
                          <span className="text-[#E5E7EB]">·</span>
                          <button className="text-[#EF4444] hover:underline cursor-pointer font-medium">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#F3F4F6]">
              <span className="text-[12px] text-[#9CA3AF]">
                {filtered.length === 0 ? '0 records' : `${(page - 1) * perPage + 1}–${Math.min(page * perPage, filtered.length)} of ${filtered.length}`}
              </span>
              <div className="flex items-center gap-1">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(p => p - 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-8 h-8 text-[12px] rounded-[7px] font-medium transition-colors cursor-pointer ${
                      page === n ? 'bg-[#111827] text-white' : 'text-[#6B7280] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(p => p + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-[7px] text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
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

function LoadingState() {
  return (
    <div className="py-20 flex flex-col items-center gap-3">
      <div className="w-6 h-6 border-2 border-[#E5E7EB] border-t-[#2563EB] rounded-full animate-spin" />
      <p className="text-[13px] text-[#9CA3AF]">Loading records...</p>
    </div>
  )
}

function EmptyState({ icon, message }: { icon?: ReactNode; message: string }) {
  return (
    <div className="py-20 flex flex-col items-center gap-3">
      {icon && <div className="text-[#D1D5DB]">{icon}</div>}
      <p className="text-[14px] font-medium text-[#6B7280]">{message}</p>
      <p className="text-[12px] text-[#9CA3AF]">Try adjusting your search or filters.</p>
    </div>
  )
}
