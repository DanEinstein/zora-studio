import { SlidersHorizontal } from 'lucide-react'

const REFINEMENTS = [
  { label: 'Punchier Hook' },
  { label: 'Make Concise' },
  { label: 'Add Benchmark Stats' },
  { label: 'Add Discussion Question' },
]

export default function RefinementBar({ onRefine, disabled = false }) {
  return (
    <div className="studio-panel px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-2.5 font-label-sm text-label-sm text-outline">
        <SlidersHorizontal className="w-4 h-4 text-secondary shrink-0" strokeWidth={2} />
        <span>Instant Refinements</span>
      </div>
      <div className="flex items-center gap-2.5 flex-wrap">
        {REFINEMENTS.map(({ label }) => (
          <button
            key={label}
            type="button"
            disabled={disabled}
            onClick={() => onRefine?.(label)}
            className="studio-chip"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
