import {
  ArrowLeft, Plus, Trash2, ChevronUp, ChevronDown, Eye,
  Save, AlertCircle, User, Mic, BookOpen, X, Copy, Check, Send, AlertTriangle
} from 'lucide-react'
import { useState } from 'react'

interface PlayerResponse {
  id: string
  order: number
  text: string
  nextDialogue: string
  requiredFlag: string
  triggeredFlag: string
  active: boolean
}

interface DialogueLine {
  id: string
  sequenceOrder: number
  contentType: 'NPC Dialogue' | 'Narration' | 'Question'
  speakerType: 'NPC' | 'Narrator'
  npc: string
  text: string
  nextDialogue: string
  requiredFlag: string
  triggeredFlag: string
  active: boolean
  responses: PlayerResponse[]
}

const NPC_OPTIONS = ['Elder Maren', 'Merchant Bram', 'Inn Keeper', 'Cave Guardian', 'Old Farmer', 'Blacksmith Holt']
const CONVERSATION_KEYS = ['conv_elder_intro', 'conv_merchant_daily', 'conv_ch3_reveal', 'conv_fishing_tutorial']
const FLAG_OPTIONS = [
  '— None —',
  'bridge_completed',
  'furnace_cleaned',
  'first_memory_found',
  'farming_unlocked',
  'mining_unlocked',
  'fishing_tutorial_completed'
]

const initialLines: DialogueLine[] = [
  {
    id: 'line-1',
    sequenceOrder: 1,
    contentType: 'NPC Dialogue',
    speakerType: 'NPC',
    npc: 'Elder Maren',
    text: "Welcome, young farmer. I've been waiting for someone like you to arrive in Sunfield.",
    nextDialogue: 'line-2',
    requiredFlag: '— None —',
    triggeredFlag: '— None —',
    active: true,
    responses: []
  },
  {
    id: 'line-2',
    sequenceOrder: 2,
    contentType: 'Question',
    speakerType: 'NPC',
    npc: 'Elder Maren',
    text: "The harvest has been poor for three seasons. Will you help our village recover?",
    nextDialogue: '— None —',
    requiredFlag: '— None —',
    triggeredFlag: '— None —',
    active: true,
    responses: [
      {
        id: 'resp-1',
        order: 1,
        text: "Yes, I will help you recover the village.",
        nextDialogue: 'line-3',
        requiredFlag: '— None —',
        triggeredFlag: 'farming_unlocked',
        active: true
      },
      {
        id: 'resp-2',
        order: 2,
        text: "I need to look around first.",
        nextDialogue: 'line-4',
        requiredFlag: '— None —',
        triggeredFlag: '— None —',
        active: true
      }
    ]
  },
  {
    id: 'line-3',
    sequenceOrder: 3,
    contentType: 'Narration',
    speakerType: 'Narrator',
    npc: '',
    text: "Elder Maren hands you a pouch of old seeds. His eyes shine with a flicker of hope.",
    nextDialogue: '— None —',
    requiredFlag: 'farming_unlocked',
    triggeredFlag: 'bridge_completed',
    active: true,
    responses: []
  },
  {
    id: 'line-4',
    sequenceOrder: 4,
    contentType: 'NPC Dialogue',
    speakerType: 'NPC',
    npc: 'Elder Maren',
    text: "Take your time. The valley is beautiful, but beware of the corruption near the mines.",
    nextDialogue: '— None —',
    requiredFlag: '— None —',
    triggeredFlag: '— None —',
    active: true,
    responses: []
  }
]

interface Props {
  conversationId: string | null
  onBack: () => void
}

export default function DialogueEditor({ conversationId, onBack }: Props) {
  const isNew = conversationId === 'new'
  const [title, setTitle] = useState(isNew ? 'New Conversation' : 'Elder Maren Introduction')
  const [key, setKey] = useState(isNew ? 'conv_new_flow' : 'conv_elder_intro')
  const [status, setStatus] = useState<'Active' | 'Draft'>(isNew ? 'Draft' : 'Active')
  const [lines, setLines] = useState<DialogueLine[]>(isNew ? [] : initialLines)
  const [selectedId, setSelectedId] = useState<string | null>(isNew ? null : 'line-1')
  const [dirty, setDirty] = useState(false)
  const [showPublishSuccess, setShowPublishSuccess] = useState(false)

  const selectedIdx = lines.findIndex(l => l.id === selectedId)
  const selected = selectedIdx !== -1 ? lines[selectedIdx] : null

  const markDirty = () => setDirty(true)

  // Validation warnings computed dynamically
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

  const allDialogueTargets = ['— None —', ...CONVERSATION_KEYS, ...lines.map(l => l.id)]

  const updateLine = (id: string, patch: Partial<DialogueLine>) => {
    setLines(prev => prev.map(l => {
      if (l.id !== id) return l
      const updated = { ...l, ...patch }
      // Speaker side effect
      if (patch.speakerType === 'Narrator') {
        updated.npc = ''
      } else if (patch.speakerType === 'NPC' && !updated.npc) {
        updated.npc = NPC_OPTIONS[0]
      }
      return updated
    }))
    markDirty()
  }

  const addLine = () => {
    const newId = 'line_' + Math.random().toString(36).substring(2, 9)
    const newLine: DialogueLine = {
      id: newId,
      sequenceOrder: lines.length + 1,
      contentType: 'NPC Dialogue',
      speakerType: 'NPC',
      npc: NPC_OPTIONS[0],
      text: '',
      nextDialogue: '— None —',
      requiredFlag: '— None —',
      triggeredFlag: '— None —',
      active: true,
      responses: []
    }
    setLines([...lines, newLine])
    setSelectedId(newId)
    markDirty()
  }

  const duplicateLine = (index: number) => {
    const line = lines[index]
    const newId = 'line_' + Math.random().toString(36).substring(2, 9)
    const newLine: DialogueLine = {
      ...line,
      id: newId,
      sequenceOrder: index + 2,
      responses: line.responses.map(r => ({
        ...r,
        id: 'resp_' + Math.random().toString(36).substring(2, 9)
      }))
    }
    const nextLines = [...lines]
    nextLines.splice(index + 1, 0, newLine)
    const updated = nextLines.map((l, i) => ({ ...l, sequenceOrder: i + 1 }))
    setLines(updated)
    setSelectedId(newId)
    markDirty()
  }

  const deleteLine = (index: number) => {
    const nextLines = lines.filter((_, i) => i !== index)
    const updated = nextLines.map((l, i) => ({ ...l, sequenceOrder: i + 1 }))
    setLines(updated)
    if (selectedId === lines[index].id) {
      setSelectedId(updated[index]?.id ?? updated[index - 1]?.id ?? null)
    }
    markDirty()
  }

  const moveLine = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return
    if (direction === 'down' && index === lines.length - 1) return
    const nextLines = [...lines]
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    const [moved] = nextLines.splice(index, 1)
    nextLines.splice(targetIdx, 0, moved)
    const updated = nextLines.map((l, i) => ({ ...l, sequenceOrder: i + 1 }))
    setLines(updated)
    markDirty()
  }

  // Response functions (Right Column)
  const addResponse = (lineId: string) => {
    setLines(prev => prev.map(line => {
      if (line.id !== lineId) return line
      const newResp: PlayerResponse = {
        id: 'resp_' + Math.random().toString(36).substring(2, 9),
        order: line.responses.length + 1,
        text: '',
        nextDialogue: '— None —',
        requiredFlag: '— None —',
        triggeredFlag: '— None —',
        active: true
      }
      return { ...line, responses: [...line.responses, newResp] }
    }))
    markDirty()
  }

  const updateResponse = (lineId: string, respId: string, patch: Partial<PlayerResponse>) => {
    setLines(prev => prev.map(line => {
      if (line.id !== lineId) return line
      return {
        ...line,
        responses: line.responses.map(r => r.id === respId ? { ...r, ...patch } : r)
      }
    }))
    markDirty()
  }

  const duplicateResponse = (lineId: string, respIdx: number) => {
    setLines(prev => prev.map(line => {
      if (line.id !== lineId) return line
      const resp = line.responses[respIdx]
      const newResp: PlayerResponse = {
        ...resp,
        id: 'resp_' + Math.random().toString(36).substring(2, 9),
        order: line.responses.length + 1
      }
      const nextResps = [...line.responses]
      nextResps.splice(respIdx + 1, 0, newResp)
      const updated = nextResps.map((r, i) => ({ ...r, order: i + 1 }))
      return { ...line, responses: updated }
    }))
    markDirty()
  }

  const deleteResponse = (lineId: string, respId: string) => {
    setLines(prev => prev.map(line => {
      if (line.id !== lineId) return line
      const nextResps = line.responses.filter(r => r.id !== respId)
      const updated = nextResps.map((r, i) => ({ ...r, order: i + 1 }))
      return { ...line, responses: updated }
    }))
    markDirty()
  }

  const moveResponse = (lineId: string, respIdx: number, direction: 'up' | 'down') => {
    setLines(prev => prev.map(line => {
      if (line.id !== lineId) return line
      if (direction === 'up' && respIdx === 0) return line
      if (direction === 'down' && respIdx === line.responses.length - 1) return line
      const nextResps = [...line.responses]
      const targetIdx = direction === 'up' ? respIdx - 1 : respIdx + 1
      const [moved] = nextResps.splice(respIdx, 1)
      nextResps.splice(targetIdx, 0, moved)
      const updated = nextResps.map((r, i) => ({ ...r, order: i + 1 }))
      return { ...line, responses: updated }
    }))
    markDirty()
  }

  const handleSave = () => {
    setDirty(false)
  }

  const handlePublish = () => {
    setDirty(false)
    setShowPublishSuccess(true)
    setTimeout(() => setShowPublishSuccess(false), 3000)
  }

  return (
    <div className="flex flex-col gap-0 -mt-8 -mx-8 h-[calc(100vh-60px)] bg-slate-50">
      {/* Header bar */}
      <div className="flex items-center gap-4 px-6 py-3 border-b border-[#E5E7EB] bg-white shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-[13px] text-[#6B7280] hover:text-[#111827] transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} />
          Back to Conversations
        </button>
        <span className="text-[#E5E7EB]">/</span>

        {/* Title input */}
        <input
          value={title}
          onChange={e => { setTitle(e.target.value); markDirty() }}
          placeholder="Conversation Title"
          className="text-[14px] font-semibold text-[#111827] bg-transparent outline-none border-b border-transparent hover:border-[#E5E7EB] focus:border-[#2563EB] transition-colors py-0.5 min-w-[240px]"
        />

        {dirty && (
          <div className="flex items-center gap-1.5 text-[12px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-md border border-amber-200">
            <AlertCircle size={13} className="shrink-0" />
            Unsaved Changes
          </div>
        )}

        {showPublishSuccess && (
          <div className="flex items-center gap-1.5 text-[12px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md border border-emerald-200">
            <Check size={13} className="shrink-0" />
            Published successfully!
          </div>
        )}

        <div className="flex-1" />

        {/* Status indicator */}
        <div className="flex items-center gap-1 p-0.5 bg-[#F3F4F6] rounded-[8px]">
          {(['Draft', 'Active'] as const).map(s => (
            <button
              key={s}
              onClick={() => { setStatus(s); markDirty() }}
              className={`text-[12px] font-medium px-3 py-1 rounded-[6px] transition-colors cursor-pointer ${
                status === s ? 'bg-white text-[#111827] shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'text-[#6B7280] hover:text-[#374151]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <button className="flex items-center gap-2 h-8 px-3 text-[12px] font-medium text-[#374151] border border-[#E5E7EB] rounded-[8px] hover:bg-[#F9FAFB] transition-colors cursor-pointer">
          <Eye size={13} />
          Preview Conversation
        </button>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 h-8 px-3 text-[12px] font-medium text-[#374151] border border-[#E5E7EB] rounded-[8px] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
        >
          <Save size={13} />
          Save Draft
        </button>

        <button
          onClick={handlePublish}
          className="flex items-center gap-2 h-8 px-4 text-[12px] font-medium bg-[#111827] text-white hover:bg-[#1F2937] rounded-[8px] transition-colors cursor-pointer"
        >
          <Send size={13} />
          Publish Changes
        </button>
      </div>

      {/* Secondary Meta Row */}
      <div className="flex items-center gap-6 px-6 py-2.5 border-b border-[#F3F4F6] bg-[#FAFAFA] shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Conversation Key</span>
          <input
            value={key}
            onChange={e => { setKey(e.target.value); markDirty() }}
            placeholder="conversation_key"
            className="font-mono text-[12px] text-[#374151] bg-transparent outline-none border-b border-transparent hover:border-[#E5E7EB] focus:border-[#2563EB] transition-colors"
          />
        </div>
        <div className="h-3 w-px bg-[#E5E7EB]" />
        <span className="text-[11px] text-[#9CA3AF] font-mono">
          {lines.length} lines
        </span>
        <span className="text-[11px] text-[#9CA3AF] font-mono">
          {lines.filter(l => l.contentType === 'Question').length} questions
        </span>
      </div>

      {/* Three Column Editor Panel */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT COLUMN: Dialogue Sequence */}
        <div className="w-[300px] shrink-0 border-r border-[#E5E7EB] bg-white flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-[#F3F4F6] flex items-center justify-between bg-slate-50/50">
            <span className="text-[12px] font-semibold text-[#374151] uppercase tracking-wider">Dialogue Sequence</span>
            <button
              onClick={addLine}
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
                <button onClick={addLine} className="text-[12px] text-[#2563EB] hover:underline font-medium mt-1 cursor-pointer">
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

                    {/* Content Type badge */}
                    <span className={`text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded-full ${
                      line.contentType === 'Question'
                        ? 'bg-purple-100 text-purple-700'
                        : line.contentType === 'Narration'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {line.contentType}
                    </span>

                    {/* Active/Inactive badge */}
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

                  {/* Branch indicator */}
                  {line.responses.length > 0 && (
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-purple-700 font-semibold bg-purple-50 rounded px-1.5 py-0.5 w-max">
                      <BookOpen size={10} />
                      {line.responses.length} responses
                    </div>
                  )}

                  {/* Validation warning */}
                  {warning && (
                    <div className="mt-2 flex items-center gap-1 text-[10px] text-red-600 bg-red-50 rounded px-1.5 py-0.5 w-max">
                      <AlertTriangle size={10} />
                      {warning}
                    </div>
                  )}

                  {/* Hover Reordering & Copy actions */}
                  <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white border border-[#E5E7EB] rounded-md shadow-sm p-0.5 z-10">
                    <button
                      onClick={e => { e.stopPropagation(); moveLine(idx, 'up') }}
                      disabled={idx === 0}
                      className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                      title="Move Up"
                    >
                      <ChevronUp size={11} />
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); moveLine(idx, 'down') }}
                      disabled={idx === lines.length - 1}
                      className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                      title="Move Down"
                    >
                      <ChevronDown size={11} />
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); duplicateLine(idx) }}
                      className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                      title="Duplicate"
                    >
                      <Copy size={10} />
                    </button>
                    <button
                      onClick={e => { e.stopPropagation(); deleteLine(idx) }}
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
              onClick={addLine}
              className="w-full flex items-center justify-center gap-2 h-9 text-[12px] font-medium text-[#6B7280] border border-dashed border-[#D1D5DB] rounded-[8px] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
            >
              <Plus size={12} />
              Add Dialogue Line
            </button>
          </div>
        </div>

        {/* CENTER COLUMN: Dialogue Content Editor */}
        <div className="flex-1 overflow-y-auto bg-[#F8FAFC] border-r border-[#E5E7EB] p-6">
          {!selected ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
              <div className="w-12 h-12 rounded-[14px] bg-[#E5E7EB] flex items-center justify-center text-slate-400">
                <BookOpen size={24} />
              </div>
              <p className="text-[13px] font-medium text-[#6B7280]">Select a dialogue sequence line to edit</p>
              <p className="text-[12px] text-[#9CA3AF]">Use the sequence list on the left to add, reorder or choose lines.</p>
            </div>
          ) : (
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
                  onClick={() => deleteLine(selectedIdx)}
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
                    onClick={() => updateLine(selected.id, { active: !selected.active })}
                    className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer shrink-0 ${selected.active ? 'bg-[#2563EB]' : 'bg-[#D1D5DB]'}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${selected.active ? 'left-5' : 'left-0.5'}`} />
                  </button>
                </div>

                {/* Content Type dropdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">Content Type</label>
                    <select
                      value={selected.contentType}
                      onChange={e => updateLine(selected.id, { contentType: e.target.value as any })}
                      className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full"
                    >
                      <option value="NPC Dialogue">NPC Dialogue</option>
                      <option value="Narration">Narration</option>
                      <option value="Question">Question (Branching)</option>
                    </select>
                  </div>

                  {/* Speaker Type dropdown */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">Speaker Type</label>
                    <select
                      value={selected.speakerType}
                      onChange={e => updateLine(selected.id, { speakerType: e.target.value as any })}
                      className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full"
                    >
                      <option value="NPC">NPC</option>
                      <option value="Narrator">Narrator</option>
                    </select>
                  </div>
                </div>

                {/* NPC dropdown - only visible if NPC speaker */}
                {selected.speakerType === 'NPC' && (
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">NPC Speaker Name</label>
                    <select
                      value={selected.npc}
                      onChange={e => updateLine(selected.id, { npc: e.target.value })}
                      className="h-9 px-3 text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer w-full max-w-[320px]"
                    >
                      {NPC_OPTIONS.map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                )}

                {/* Dialogue Text Area (Exact Sentence Multiline) */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">Dialogue Text</label>
                    <span className="text-[10px] text-[#9CA3AF]">{selected.text.length} chars</span>
                  </div>
                  <textarea
                    value={selected.text}
                    onChange={e => updateLine(selected.id, { text: e.target.value })}
                    placeholder="Enter the exact text shown inside the game dialogue box..."
                    rows={6}
                    className="w-full text-[13px] text-[#374151] border border-[#E5E7EB] rounded-[8px] px-3 py-2.5 outline-none focus:border-[#2563EB] transition-colors resize-none leading-relaxed placeholder:text-[#9CA3AF]"
                  />
                </div>

                <div className="border-t border-slate-100 pt-4 grid grid-cols-2 gap-4">
                  {/* Sequence Order read-only display */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Sequence Order</label>
                    <input
                      type="text"
                      disabled
                      value={selected.sequenceOrder}
                      className="w-full h-9 px-3 text-[13px] text-slate-400 bg-slate-50 border border-slate-200 rounded-[8px] outline-none cursor-not-allowed font-mono"
                    />
                  </div>

                  {/* Next Dialogue (only if NOT Question) */}
                  {selected.contentType !== 'Question' ? (
                    <div>
                      <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Next Dialogue</label>
                      <select
                        value={selected.nextDialogue}
                        onChange={e => updateLine(selected.id, { nextDialogue: e.target.value })}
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

                {/* World Flag requirements */}
                <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Required World Flag</label>
                    <select
                      value={selected.requiredFlag}
                      onChange={e => updateLine(selected.id, { requiredFlag: e.target.value })}
                      className="w-full h-9 px-2 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                    >
                      {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Triggered World Flag</label>
                    <select
                      value={selected.triggeredFlag}
                      onChange={e => updateLine(selected.id, { triggeredFlag: e.target.value })}
                      className="w-full h-9 px-2 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[8px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                    >
                      {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Player Responses */}
        <div className="w-[360px] shrink-0 bg-white border-l border-[#E5E7EB] flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-[#F3F4F6] flex items-center justify-between bg-slate-50/50">
            <span className="text-[12px] font-semibold text-[#374151] uppercase tracking-wider">Player Responses</span>
            {selected && selected.contentType === 'Question' && (
              <button
                onClick={() => addResponse(selected.id)}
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
                  onClick={() => addResponse(selected.id)}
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
                  {/* Response card header */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md">
                      Response #{ri + 1}
                    </span>

                    {/* Actions on response */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => moveResponse(selected.id, ri, 'up')}
                        disabled={ri === 0}
                        className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronUp size={12} />
                      </button>
                      <button
                        onClick={() => moveResponse(selected.id, ri, 'down')}
                        disabled={ri === selected.responses.length - 1}
                        className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronDown size={12} />
                      </button>
                      <button
                        onClick={() => duplicateResponse(selected.id, ri)}
                        className="w-5 h-5 flex items-center justify-center rounded text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
                        title="Duplicate Choice"
                      >
                        <Copy size={11} />
                      </button>
                      <button
                        onClick={() => deleteResponse(selected.id, resp.id)}
                        className="w-5 h-5 flex items-center justify-center rounded text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Delete Choice"
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>

                  {/* Active Toggle */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#374151]">Active</span>
                    <button
                      onClick={() => updateResponse(selected.id, resp.id, { active: !resp.active })}
                      className={`relative w-8 h-4 rounded-full transition-colors cursor-pointer shrink-0 ${resp.active ? 'bg-[#2563EB]' : 'bg-[#D1D5DB]'}`}
                    >
                      <span className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-all ${resp.active ? 'left-4.5' : 'left-0.5'}`} />
                    </button>
                  </div>

                  {/* Player Response Text */}
                  <div>
                    <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Response Text</label>
                    <input
                      type="text"
                      value={resp.text}
                      onChange={e => updateResponse(selected.id, resp.id, { text: e.target.value })}
                      placeholder="e.g. Yes, absolutely!"
                      className="w-full h-8 px-2.5 text-[12px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors placeholder:text-[#9CA3AF]"
                    />
                  </div>

                  {/* Next Dialogue for this path */}
                  <div>
                    <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Next Dialogue</label>
                    <select
                      value={resp.nextDialogue}
                      onChange={e => updateResponse(selected.id, resp.id, { nextDialogue: e.target.value })}
                      className="w-full h-8 px-2 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                    >
                      {allDialogueTargets.map(t => (
                        <option key={t} value={t}>
                          {t.startsWith('line-') || t.startsWith('line_') ? `Line ID: ${t}` : t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Choice Flags */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Req. Flag</label>
                      <select
                        value={resp.requiredFlag}
                        onChange={e => updateResponse(selected.id, resp.id, { requiredFlag: e.target.value })}
                        className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mb-1">Trig. Flag</label>
                      <select
                        value={resp.triggeredFlag}
                        onChange={e => updateResponse(selected.id, resp.id, { triggeredFlag: e.target.value })}
                        className="w-full h-8 px-1 text-[11px] text-[#374151] border border-[#E5E7EB] rounded-[7px] bg-white outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        {FLAG_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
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
                onClick={() => addResponse(selected.id)}
                className="w-full flex items-center justify-center gap-1.5 h-8 text-[12px] font-semibold text-purple-700 bg-purple-50 border border-dashed border-purple-300 rounded-[8px] hover:bg-purple-100 transition-all cursor-pointer"
              >
                <Plus size={12} />
                Add Player Response
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
