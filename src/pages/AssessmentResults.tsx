import { ClipboardList } from 'lucide-react'
import { CrudPage, type Column } from '../components/CrudPage'

interface Assessment {
  id: string
  player: string
  completedAt: string
  openness: number
  conscientiousness: number
  extraversion: number
  agreeableness: number
  neuroticism: number
  primaryTrait: string
}

const TRAIT_STYLE: Record<string, string> = {
  'Openness': 'bg-[#EFF6FF] text-[#2563EB]',
  'Conscientiousness': 'bg-[#F0FDF4] text-[#059669]',
  'Extraversion': 'bg-[#FFF7ED] text-[#EA580C]',
  'Agreeableness': 'bg-[#F5F3FF] text-[#7C3AED]',
  'Neuroticism': 'bg-[#FEF2F2] text-[#B91C1C]',
}

const ScoreBar = ({ value }: { value: number }) => (
  <div className="flex items-center gap-2">
    <div className="w-16 h-1.5 bg-[#F3F4F6] rounded-full overflow-hidden">
      <div className="h-full rounded-full bg-[#2563EB]" style={{ width: `${value}%` }} />
    </div>
    <span className="text-[11px] font-mono text-[#6B7280]">{value}</span>
  </div>
)

const results: Assessment[] = [
  { id: 'ASMT-001', player: 'Maple_Harvest', completedAt: '2024-06-10', openness: 78, conscientiousness: 62, extraversion: 44, agreeableness: 85, neuroticism: 31, primaryTrait: 'Agreeableness' },
  { id: 'ASMT-002', player: 'RiverStone22', completedAt: '2024-06-14', openness: 55, conscientiousness: 71, extraversion: 38, agreeableness: 60, neuroticism: 48, primaryTrait: 'Conscientiousness' },
  { id: 'ASMT-003', player: 'CloudDrifter', completedAt: '2024-05-28', openness: 90, conscientiousness: 45, extraversion: 82, agreeableness: 68, neuroticism: 22, primaryTrait: 'Openness' },
  { id: 'ASMT-004', player: 'FernValley', completedAt: '2024-05-31', openness: 42, conscientiousness: 38, extraversion: 55, agreeableness: 74, neuroticism: 66, primaryTrait: 'Neuroticism' },
  { id: 'ASMT-005', player: 'GardenLark', completedAt: '2024-06-03', openness: 64, conscientiousness: 80, extraversion: 30, agreeableness: 88, neuroticism: 18, primaryTrait: 'Agreeableness' },
  { id: 'ASMT-006', player: 'SunPetal', completedAt: '2024-06-18', openness: 88, conscientiousness: 55, extraversion: 91, agreeableness: 72, neuroticism: 14, primaryTrait: 'Extraversion' },
  { id: 'ASMT-007', player: 'MistRunner', completedAt: '2024-06-22', openness: 60, conscientiousness: 67, extraversion: 48, agreeableness: 55, neuroticism: 40, primaryTrait: 'Conscientiousness' },
  { id: 'ASMT-008', player: 'NorthWarden', completedAt: '2024-06-25', openness: 74, conscientiousness: 82, extraversion: 36, agreeableness: 78, neuroticism: 27, primaryTrait: 'Conscientiousness' },
  { id: 'ASMT-009', player: 'DawnTiller', completedAt: '2024-07-01', openness: 48, conscientiousness: 56, extraversion: 70, agreeableness: 64, neuroticism: 52, primaryTrait: 'Extraversion' },
  { id: 'ASMT-010', player: 'IronSeeds', completedAt: '2024-07-05', openness: 33, conscientiousness: 44, extraversion: 28, agreeableness: 50, neuroticism: 78, primaryTrait: 'Neuroticism' },
]

const columns: Column<Assessment>[] = [
  { key: 'id', header: 'ID', mono: true, render: r => <span className="text-[12px] font-mono text-[#9CA3AF]">{r.id}</span> },
  { key: 'player', header: 'Player', render: r => <span className="text-[13px] font-medium text-[#111827]">{r.player}</span> },
  { key: 'completedAt', header: 'Completed', mono: true, render: r => <span className="text-[12px] font-mono text-[#9CA3AF]">{r.completedAt}</span> },
  { key: 'openness', header: 'Open.', render: r => <ScoreBar value={r.openness} /> },
  { key: 'conscientiousness', header: 'Cons.', render: r => <ScoreBar value={r.conscientiousness} /> },
  { key: 'extraversion', header: 'Extra.', render: r => <ScoreBar value={r.extraversion} /> },
  { key: 'agreeableness', header: 'Agree.', render: r => <ScoreBar value={r.agreeableness} /> },
  { key: 'neuroticism', header: 'Neuro.', render: r => <ScoreBar value={r.neuroticism} /> },
  { key: 'primaryTrait', header: 'Primary', render: r => (
    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-[6px] ${TRAIT_STYLE[r.primaryTrait] ?? ''}`}>{r.primaryTrait}</span>
  )},
]

export default function AssessmentResults() {
  return (
    <CrudPage
      title="Assessment Results"
      description="Big Five personality assessment scores for all players."
      columns={columns as unknown as Column<Record<string, unknown>>[]}
      data={results as unknown as Record<string, unknown>[]}
      filterOptions={['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism']}
      sortOptions={['Newest First', 'Openness (High)', 'Agreeableness (High)', 'Neuroticism (High)']}
      addLabel="New Assessment"
      emptyIcon={<ClipboardList size={40} />}
      emptyMessage="No assessments found."
    />
  )
}
