import { Plus, Trash2, ChevronUp, ChevronDown, Copy } from 'lucide-react'
import { DialogueLine, PlayerResponse, FLAG_OPTIONS } from '../../types/dialogue'

interface Props {
  selected: DialogueLine | null
  allDialogueTargets: string[]
  onAddResponse: () => void
  onUpdateResponse: (respId: string, patch: Partial<PlayerResponse>) => void
  onDuplicateResponse: (respIdx: number) => void
  onDeleteResponse: (respId: string) => void
  onMoveResponse: (respIdx: number, direction: 'up' | 'down') => void
}

export default function PlayerResponseList({
  selected,
  allDialogueTargets,
  onAddResponse,
  onUpdateResponse,
  onDuplicateResponse,
  onDeleteResponse,
  onMoveResponse
}: Props) {
  return (
    <div className="w-[360px] shrink-0 bg-white border-l border-[#E5E7EB] flex flex-col overflow-hidden">
      <div className="px-4 py-3 border-b border-[#F3F4F6] flex items-center justify-between bg-slate-50/50">
        <span className="text-[12px] font-semibold text-[#374151] uppercase tracking-wider">Player Responses</span>
        {selected && selected.contentType === 'Question' && (
          <button
            onClick={onAddResponse}
            className="flex items-center gap-1 px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 text-[11px] font-bold rounded-md border border-purple-200 transition-colors cursor-pointer"
          >
            <Plus size={11} />
            Add Response
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/20">
        {!selected ? (
          <div className="py-12 text-center text-[#9CA3AF] text-[12px]">
            Select a line to view player responses.
          </div>
        ) : selected.contentType !== 'Question' ? (
          <div className="py-8 px-4 text-center border border-dashed border-slate-200 rounded-xl bg-white">
            <p className="text-[12px] text-slate-500 font-semibold">Responses Disabled</p>
            <p className="text-[11px] text-[#9CA3AF] mt-1">
              Change the Content Type to <strong>Question</strong> in the center panel to add player choices for branching paths.
            </p>
          </div>
        ) : selected.responses.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-purple-200 rounded-xl bg-purple-50/30">
            <p className="text-[12px] text-[#9CA3AF]">No responses defined.</p>
            <button
              onClick={onAddResponse}
              className="text-[12px] text-purple-700 hover:underline font-bold mt-1 cursor-pointer"
            >
              Create First Response
            </button>
          </div>
        ) : (
          selected.responses.map((resp, ri) => (
            <div
              key={resp.id}
              className="bg-white border border-[#E5E7EB] rounded-xl p-4 space-y-3.5 shadow-sm relative group"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md">
                  Response #{ri + 1}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onMoveResponse(ri, 'up')}
                    disabled={ri === 0}
                    className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronUp size={12} />
                  </button>
                  <button
                    onClick={() => onMoveResponse(ri, 'down')}
                    disabled={ri === selected.responses.length - 1}
                    className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronDown size={12} />
                  </button>
                  <button
                    onClick={() => onDuplicateResponse(ri)}
                    className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                    title="Duplicate Choice"
                  >
                    <Copy size={11} />
                  </button>
                  <button
                    onClick={() => onDeleteResponse(resp.id)}
                    className="w-5 h-5 flex items-center justify-center rounded text-red-500 hover:bg-red-50 cursor-pointer"
                    title="Delete Choice"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#374151]">Active</span>
                <button
                  onClick={() => onUpdateResponse(resp.id, { active: !resp.active })}
                  className={`relative w-8 h-4 rounded-full transition-colors cursor-pointer shrink-0 ${resp.active ? 'bg-[#2563EB]' : 'bg-[#D1D5DB]'}`}
                >
                  <span className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-all ${resp.active ? 'left-4.5' : 'left-0.5'}`} />
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Response Text</label>
                <input
                  type="text"
                  value={resp.text}
                  onChange={e => onUpdateResponse(resp.id, { text: e.target.value })}
                  placeholder="e.g. Yes, absolutely!"
                  className="w-full h-8 px-2.5 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors placeholder:text-[#9CA3AF]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Next Dialogue</label>
                <select
                  value={resp.nextDialogue}
                  onChange={e => onUpdateResponse(resp.id, { nextDialogue: e.target.value })}
                  className="w-full h-8 px-2 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                >
                  {allDialogueTargets.map(t => (
                    <option key={t} value={t}>
                      {t.startsWith('line-') || t.startsWith('line_') ? `Line ID: ${t}` : t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Req. Flag</label>
                  <select
                    value={resp.requiredFlag}
                    onChange={e => onUpdateResponse(resp.id, { requiredFlag: e.target.value })}
                    className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                  >
                    {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Trig. Flag</label>
                  <select
                    value={resp.triggeredFlag}
                    onChange={e => onUpdateResponse(resp.id, { triggeredFlag: e.target.value })}
                    className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                  >
                    {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 mt-2">
                <div>
                  <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">OCEAN Trait</label>
                  <select
                    value={resp.oceanTrait}
                    onChange={e => onUpdateResponse(resp.id, { oceanTrait: e.target.value })}
                    className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                  >
                    {['None', 'Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Weight</label>
                  <select
                    value={resp.oceanWeight}
                    onChange={e => onUpdateResponse(resp.id, { oceanWeight: parseInt(e.target.value) })}
                    className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                  >
                    {[1, 0, -1].map(w => <option key={w} value={w}>{w > 0 ? `+${w}` : w}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {selected && selected.contentType === 'Question' && (
        <div className="p-3 border-t border-[#F3F4F6] bg-white">
          <button
            onClick={onAddResponse}
            className="w-full flex items-center justify-center gap-1.5 h-8 text-[12px] font-semibold text-purple-700 bg-purple-50 border border-dashed border-purple-300 rounded-[8px] hover:bg-purple-100 transition-all cursor-pointer"
          >
            <Plus size={12} />
            Add Player Response
          </button>
        </div>
      )}
    </div>
  )
}
