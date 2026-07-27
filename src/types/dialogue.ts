export interface PlayerResponse {
  id: string
  order: number
  text: string
  nextDialogue: string
  requiredFlag: string
  triggeredFlag: string
  oceanTrait: string
  oceanWeight: number
  active: boolean
}

export interface DialogueLine {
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

export const NPC_OPTIONS = ['Elder Maren', 'Merchant Bram', 'Inn Keeper', 'Cave Guardian', 'Old Farmer', 'Blacksmith Holt']
export const CONVERSATION_KEYS = ['conv_elder_intro', 'conv_merchant_daily', 'conv_ch3_reveal', 'conv_fishing_tutorial']
export const FLAG_OPTIONS = [
  '— None —',
  'bridge_completed',
  'furnace_cleaned',
  'first_memory_found',
  'farming_unlocked',
  'mining_unlocked',
  'fishing_tutorial_completed'
]
