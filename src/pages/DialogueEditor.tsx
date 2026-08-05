import { ArrowLeft, AlertCircle, Eye, Save, Send, Check } from 'lucide-react'
import { useState } from 'react'
import { DialogueLine, PlayerResponse, NPC_OPTIONS, CONVERSATION_KEYS } from '../types/dialogue'
import DialogueSequenceList from '../components/dialogue/DialogueSequenceList'
import DialogueContentForm from '../components/dialogue/DialogueContentForm'
import PlayerResponseList from '../components/dialogue/PlayerResponseList'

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
        oceanTrait: 'Agreeableness',
        oceanWeight: 1,
        active: true
      },
      {
        id: 'resp-2',
        order: 2,
        text: "I need to look around first.",
        nextDialogue: 'line-4',
        requiredFlag: '— None —',
        triggeredFlag: '— None —',
        oceanTrait: 'Openness',
        oceanWeight: -1,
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
  const allDialogueTargets = ['— None —', ...CONVERSATION_KEYS, ...lines.map(l => l.id)]

  // --- LINE MUTATIONS ---
  const updateLine = (patch: Partial<DialogueLine>) => {
    if (!selected) return
    setLines(prev => prev.map(l => {
      if (l.id !== selected.id) return l
      const updated = { ...l, ...patch }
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
      responses: line.responses.map(r => ({ ...r, id: 'resp_' + Math.random().toString(36).substring(2, 9) }))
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

  // --- RESPONSE MUTATIONS ---
  const addResponse = () => {
    if (!selected) return
    setLines(prev => prev.map(line => {
      if (line.id !== selected.id) return line
      const newResp: PlayerResponse = {
        id: 'resp_' + Math.random().toString(36).substring(2, 9),
        order: line.responses.length + 1,
        text: '',
        nextDialogue: '— None —',
        requiredFlag: '— None —',
        triggeredFlag: '— None —',
        oceanTrait: 'None',
        oceanWeight: 0,
        active: true
      }
      return { ...line, responses: [...line.responses, newResp] }
    }))
    markDirty()
  }

  const updateResponse = (respId: string, patch: Partial<PlayerResponse>) => {
    if (!selected) return
    setLines(prev => prev.map(line => {
      if (line.id !== selected.id) return line
      return { ...line, responses: line.responses.map(r => r.id === respId ? { ...r, ...patch } : r) }
    }))
    markDirty()
  }

  const duplicateResponse = (respIdx: number) => {
    if (!selected) return
    setLines(prev => prev.map(line => {
      if (line.id !== selected.id) return line
      const resp = line.responses[respIdx]
      const newResp: PlayerResponse = { ...resp, id: 'resp_' + Math.random().toString(36).substring(2, 9), order: line.responses.length + 1 }
      const nextResps = [...line.responses]
      nextResps.splice(respIdx + 1, 0, newResp)
      return { ...line, responses: nextResps.map((r, i) => ({ ...r, order: i + 1 })) }
    }))
    markDirty()
  }

  const deleteResponse = (respId: string) => {
    if (!selected) return
    setLines(prev => prev.map(line => {
      if (line.id !== selected.id) return line
      const nextResps = line.responses.filter(r => r.id !== respId)
      return { ...line, responses: nextResps.map((r, i) => ({ ...r, order: i + 1 })) }
    }))
    markDirty()
  }

  const moveResponse = (respIdx: number, direction: 'up' | 'down') => {
    if (!selected) return
    setLines(prev => prev.map(line => {
      if (line.id !== selected.id) return line
      if (direction === 'up' && respIdx === 0) return line
      if (direction === 'down' && respIdx === line.responses.length - 1) return line
      const nextResps = [...line.responses]
      const targetIdx = direction === 'up' ? respIdx - 1 : respIdx + 1
      const [moved] = nextResps.splice(respIdx, 1)
      nextResps.splice(targetIdx, 0, moved)
      return { ...line, responses: nextResps.map((r, i) => ({ ...r, order: i + 1 })) }
    }))
    markDirty()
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
          onClick={() => setDirty(false)}
          className="flex items-center gap-2 h-8 px-3 text-[12px] font-medium text-[#374151] border border-[#E5E7EB] rounded-[8px] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
        >
          <Save size={13} />
          Save Draft
        </button>

        <button
          onClick={() => { setDirty(false); setShowPublishSuccess(true); setTimeout(() => setShowPublishSuccess(false), 3000) }}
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
        <DialogueSequenceList
          lines={lines}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onAddLine={addLine}
          onDuplicateLine={duplicateLine}
          onDeleteLine={deleteLine}
          onMoveLine={moveLine}
        />
        <DialogueContentForm
          selected={selected}
          allDialogueTargets={allDialogueTargets}
          onUpdateLine={updateLine}
          onDeleteLine={() => selectedIdx !== -1 && deleteLine(selectedIdx)}
        />
        <PlayerResponseList
          selected={selected}
          allDialogueTargets={allDialogueTargets}
          onAddResponse={addResponse}
          onUpdateResponse={updateResponse}
          onDuplicateResponse={duplicateResponse}
          onDeleteResponse={deleteResponse}
          onMoveResponse={moveResponse}
        />
      </div>
    </div>
  )
}
