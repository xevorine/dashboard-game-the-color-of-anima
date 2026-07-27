import { Plus, Trash2, ChevronUp, ChevronDown, Copy, BookOpen, AlertTriangle } from 'lucide-react'
import { DialogueLine } from '../../types/dialogue'

interface Props {
  lines: DialogueLine[]
  selectedId: string | null
  setSelectedId: (id: string | null) => void
  onAddLine: () => void
  onDuplicateLine: (index: number) => void
  onDeleteLine: (index: number) => void
  onMoveLine: (index: number, direction: 'up' | 'down') => void
}

export default function DialogueSequenceList({
  lines,
  selectedId,
  setSelectedId,
  onAddLine,
  onDuplicateLine,
  onDeleteLine,
  onMoveLine
}: Props) {
  const getValidationWarning = (line: DialogueLine) => {
    if (!line.active) return null
    if (!line.text.trim()) return 'Dialogue text is empty'
    if (line.contentType === 'Question') {
      if (line.responses.length === 0) return 'No player responses defined'
      for (let i = 0; i < line.responses.length; i++) {
        if (!line.responses[i].text.trim()) return `Response #${i + 1} text is empty`
      }
    } else {
      if (line.nextDialogue === '— None —' && lines.indexOf(line) !== lines.length - 1) {
        return 'Next dialogue is not connected'
      }
    }
    return null
  }

  return (
    <div className="w-[300px] shrink-0 border-r border-[#E5E7EB] bg-white flex flex-col overflow-hidden">
      <div className="px-4 py-3 border-b border-[#F3F4F6] flex items-center justify-between bg-slate-50/50">
        <span className="text-[12px] font-semibold text-[#374151] uppercase tracking-wider">Dialogue Sequence</span>
        <button
          onClick={onAddLine}
          className="w-6 h-6 flex items-center justify-center rounded-[6px] bg-[#111827] text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title="Add Dialogue Line"
        >
          <Plus size={13} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {lines.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-[12px] text-[#9CA3AF]">No dialogue lines yet.</p>
            <button onClick={onAddLine} className="text-[12px] text-[#2563EB] hover:underline font-medium mt-1 cursor-pointer">
              Add First Line
            </button>
          </div>
        )}

        {lines.map((line, idx) => {
          const isSelected = selectedId === line.id
          const warning = getValidationWarning(line)
          return (
            <div
              key={line.id}
              onClick={() => setSelectedId(line.id)}
              className={`group relative border rounded-[10px] p-3 cursor-pointer transition-all ${
                isSelected
                  ? 'border-[#2563EB] bg-[#EFF6FF]/60 shadow-sm'
                  : 'border-[#E5E7EB] bg-white hover:bg-slate-50/70'
              }`}
            >
              <div className="flex items-start justify-between gap-1">
                <span className="text-[10px] font-mono font-bold text-[#9CA3AF] bg-slate-100 rounded-md px-1.5 py-0.5">
                  #{idx + 1}
                </span>

                <span className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-full ${
                  line.contentType === 'Question'
                    ? 'bg-purple-100 text-purple-700'
                    : line.contentType === 'Narration'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {line.contentType}
                </span>

                {!line.active && (
                  <span className="text-[9px] font-medium bg-gray-100 text-gray-500 px-1 py-0.5 rounded">
                    Disabled
                  </span>
                )}
              </div>

              <div className="mt-2">
                <p className="text-[11px] font-bold text-[#111827] truncate">
                  {line.speakerType === 'Narrator' ? '[Narrator]' : line.npc || 'Unnamed NPC'}
                </p>
                <p className="text-[11px] text-[#6B7280] line-clamp-2 mt-0.5">
                  {line.text || <em className="text-[#9CA3AF]">Empty dialogue text...</em>}
                </p>
              </div>

              {line.responses.length > 0 && (
                <div className="mt-2 flex items-center gap-1 text-[10px] text-purple-700 font-semibold bg-purple-50 rounded px-1.5 py-0.5 w-max">
                  <BookOpen size={10} />
                  {line.responses.length} responses
                </div>
              )}

              {warning && (
                <div className="mt-2 flex items-center gap-1 text-[10px] text-red-600 bg-red-50 rounded px-1.5 py-0.5 w-max">
                  <AlertTriangle size={10} />
                  {warning}
                </div>
              )}

              <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-md shadow-sm p-0.5 z-10">
                <button
                  onClick={e => { e.stopPropagation(); onMoveLine(idx, 'up') }}
                  disabled={idx === 0}
                  className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                  title="Move Up"
                >
                  <ChevronUp size={11} />
                </button>
                <button
                  onClick={e => { e.stopPropagation(); onMoveLine(idx, 'down') }}
                  disabled={idx === lines.length - 1}
                  className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                  title="Move Down"
                >
                  <ChevronDown size={11} />
                </button>
                <button
                  onClick={e => { e.stopPropagation(); onDuplicateLine(idx) }}
                  className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                  title="Duplicate"
                >
                  <Copy size={10} />
                </button>
                <button
                  onClick={e => { e.stopPropagation(); onDeleteLine(idx) }}
                  className="w-5 h-5 flex items-center justify-center rounded text-red-500 hover:bg-red-50 cursor-pointer"
                  title="Delete"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="p-3 border-t border-[#F3F4F6]">
        <button
          onClick={onAddLine}
          className="w-full flex items-center justify-center gap-2 h-9 text-[12px] font-medium text-[#6B7280] border border-dashed border-[#D1D5DB] rounded-[8px] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
        >
          <Plus size={12} />
          Add Dialogue Line
        </button>
      </div>
    </div>
  )
}
