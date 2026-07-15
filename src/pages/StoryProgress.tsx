import { BookMarked } from 'lucide-react'
import { CrudPage } from '../components/CrudPage'
import type { Column } from '../components/CrudPage'

interface StoryEntry {
  player: string
  storyEvent: string
  chapter: string
  completed: string
  completedAt: string
}

const records: StoryEntry[] = [
  { player: 'Maple_Harvest', storyEvent: 'The Forgotten Harvest', chapter: 'Chapter 3', completed: 'true', completedAt: '2024-07-10 07:41' },
  { player: 'Maple_Harvest', storyEvent: 'Seeds of the Past', chapter: 'Chapter 2', completed: 'true', completedAt: '2024-06-28 14:22' },
  { player: 'RiverStone22', storyEvent: 'A New Beginning', chapter: 'Chapter 1', completed: 'true', completedAt: '2024-06-14 10:05' },
  { player: 'RiverStone22', storyEvent: 'Seeds of the Past', chapter: 'Chapter 2', completed: 'true', completedAt: '2024-06-30 18:11' },
  { player: 'CloudDrifter', storyEvent: 'The Crystal Storm', chapter: 'Chapter 5', completed: 'false', completedAt: '—' },
  { player: 'CloudDrifter', storyEvent: 'Moonlit Fields', chapter: 'Chapter 4', completed: 'true', completedAt: '2024-07-02 22:38' },
  { player: 'FernValley', storyEvent: 'A New Beginning', chapter: 'Chapter 1', completed: 'false', completedAt: '—' },
  { player: 'SunPetal', storyEvent: 'The Dragon Awakens', chapter: 'Chapter 6', completed: 'true', completedAt: '2024-07-08 19:55' },
  { player: 'GardenLark', storyEvent: 'The Forgotten Harvest', chapter: 'Chapter 3', completed: 'false', completedAt: '—' },
  { player: 'MistRunner', storyEvent: 'Moonlit Fields', chapter: 'Chapter 4', completed: 'false', completedAt: '—' },
  { player: 'NorthWarden', storyEvent: 'Seeds of the Past', chapter: 'Chapter 2', completed: 'true', completedAt: '2024-07-04 11:30' },
  { player: 'DawnTiller', storyEvent: 'A New Beginning', chapter: 'Chapter 1', completed: 'true', completedAt: '2024-07-06 09:14' },
]

const columns: Column[] = [
  {
    key: 'player', header: 'Player',
    render: r => (
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
          <span className="text-[10px] font-semibold text-[#2563EB]">{r.player[0]}</span>
        </div>
        <span className="text-[13px] font-medium text-[#111827]">{r.player}</span>
      </div>
    )
  },
  { key: 'storyEvent', header: 'Story Event', render: r => <span className="text-[13px] text-[#374151]">{r.storyEvent}</span> },
  { key: 'chapter', header: 'Chapter', render: r => <span className="text-[12px] text-[#6B7280]">{r.chapter}</span> },
  {
    key: 'completed', header: 'Completed',
    render: r => (
      <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${r.completed === 'true' ? 'bg-[#F0FDF4] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
        {r.completed === 'true' ? 'Completed' : 'Not Completed'}
      </span>
    )
  },
  {
    key: 'completedAt', header: 'Completed At', mono: true,
    render: r => <span className="font-mono text-[12px] text-[#9CA3AF]">{r.completedAt}</span>
  },
]

export default function StoryProgress() {
  return (
    <CrudPage
      title="Story Progress"
      description="Player story event completion records."
      columns={columns}
      data={records as unknown as Record<string, unknown>[]}
      filterOptions={['Completed', 'Not Completed']}
      sortOptions={['Player A–Z', 'Chapter', 'Completed First', 'Newest First']}
      addLabel="New Entry"
      emptyIcon={<BookMarked size={40} />}
      emptyMessage="No story progress records."
    />
  )
}
