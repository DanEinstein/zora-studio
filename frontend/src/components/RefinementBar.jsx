import { SlidersHorizontal } from 'lucide-react'

const REFINEMENTS = [
  { label: 'Punchier hook' },
  { label: 'Make concise' },
  { label: 'Add benchmark stats' },
  { label: 'Add discussion question' },
]

export default function RefinementBar({ onRefine, disabled = false }) {
  return (
    <div className="studio-panel px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
        <SlidersHorizontal
          className="w-4 h-4 text-secondary shrink-0"
          strokeWidth={2}
        />
        <span>Refine</span>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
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
