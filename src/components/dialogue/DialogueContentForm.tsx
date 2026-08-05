import { Trash2, BookOpen } from 'lucide-react'
import { DialogueLine, NPC_OPTIONS, FLAG_OPTIONS } from '../../types/dialogue'

interface Props {
  selected: DialogueLine | null
  allDialogueTargets: string[]
  onUpdateLine: (patch: Partial<DialogueLine>) => void
  onDeleteLine: () => void
}

export default function DialogueContentForm({
  selected,
  allDialogueTargets,
  onUpdateLine,
  onDeleteLine
}: Props) {
  if (!selected) {
    return (
      <div className="flex-1 overflow-y-auto bg-[#F8FAFC] border-r border-[#E5E7EB] p-6">
        <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
          <div className="w-12 h-12 rounded-[14px] bg-[#E5E7EB] flex items-center justify-center text-slate-400">
            <BookOpen size={24} />
          </div>
          <p className="text-[13px] font-medium text-[#6B7280]">Select a dialogue sequence line to edit</p>
          <p className="text-[12px] text-[#9CA3AF]">Use the sequence list on the left to add, reorder or choose lines.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#F8FAFC] border-r border-[#E5E7EB] p-6">
      <div className="space-y-6 max-w-[640px] mx-auto">
        {/* Selected Line Title */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">
              Dialogue Details
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-[12px] font-bold bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded-md">
              Line Sequence #{selected.sequenceOrder}
            </span>
          </div>
          <button
            onClick={onDeleteLine}
            className="flex items-center gap-1 text-[12px] text-red-600 hover:text-red-800 transition-colors font-medium cursor-pointer"
          >
            <Trash2 size={13} />
            Delete Line
          </button>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[14px] border border-[#E5E7EB] p-6 space-y-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          {/* Active Switch */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <label className="text-[13px] font-semibold text-[#111827]">Active Status</label>
              <p className="text-[11px] text-[#9CA3AF]">Disabled lines will be skipped in dialogue flows.</p>
            </div>
            <button
              onClick={() => onUpdateLine({ active: !selected.active })}
              className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer shrink-0 ${selected.active ? 'bg-[#2563EB]' : 'bg-[#D1D5DB]'}`}
            >
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${selected.active ? 'left-5' : 'left-0.5'}`} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">Content Type</label>
              <select
                value={selected.contentType}
                onChange={e => onUpdateLine({ contentType: e.target.value as any })}
                className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full"
              >
                <option value="NPC Dialogue">NPC Dialogue</option>
                <option value="Narration">Narration</option>
                <option value="Question">Question (Branching)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">Speaker Type</label>
              <select
                value={selected.speakerType}
                onChange={e => onUpdateLine({ speakerType: e.target.value as any })}
                className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full"
              >
                <option value="NPC">NPC</option>
                <option value="Narrator">Narrator</option>
              </select>
            </div>
          </div>

          {selected.speakerType === 'NPC' && (
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">NPC Speaker Name</label>
              <select
                value={selected.npc}
                onChange={e => onUpdateLine({ npc: e.target.value })}
                className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full max-w-[320px]"
              >
                {NPC_OPTIONS.map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
          )}

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">Dialogue Text</label>
              <span className="text-[10px] text-[#9CA3AF]">{selected.text.length} chars</span>
            </div>
            <textarea
              value={selected.text}
              onChange={e => onUpdateLine({ text: e.target.value })}
              placeholder="Enter the exact text shown inside the game dialogue box..."
              rows={6}
              className="w-full text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] px-3 py-2.5 outline-none focus:border-[#2563EB] transition-colors resize-none leading-relaxed placeholder:text-[#9CA3AF]"
            />
          </div>

          <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Sequence Order</label>
              <input
                type="text"
                disabled
                value={selected.sequenceOrder}
                className="w-full h-9 px-3 text-[13px] text-slate-400 bg-slate-50 border border-slate-200 rounded-[8px] outline-none cursor-not-allowed font-mono"
              />
            </div>

            {selected.contentType !== 'Question' ? (
              <div>
                <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Next Dialogue</label>
                <select
                  value={selected.nextDialogue}
                  onChange={e => onUpdateLine({ nextDialogue: e.target.value })}
                  className="w-full h-9 px-2 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                >
                  {allDialogueTargets.map(t => (
                    <option key={t} value={t}>
                      {t.startsWith('line-') || t.startsWith('line_') ? `Line ID: ${t}` : t}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider mb-1">Next Dialogue</label>
                <div className="h-9 px-3 flex items-center text-[12px] bg-purple-50/50 text-purple-700 rounded-[8px] border border-purple-100 font-medium">
                  Managed by responses
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Required World Flag</label>
              <select
                value={selected.requiredFlag}
                onChange={e => onUpdateLine({ requiredFlag: e.target.value })}
                className="w-full h-9 px-2 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
              >
                {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Triggered World Flag</label>
              <select
                value={selected.triggeredFlag}
                onChange={e => onUpdateLine({ triggeredFlag: e.target.value })}
                className="w-full h-9 px-2 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
              >
                {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
