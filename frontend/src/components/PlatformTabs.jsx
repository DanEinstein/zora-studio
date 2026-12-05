import { Bookmark, Briefcase, Layers } from 'lucide-react'

const PLATFORMS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: '3,000 max',
    icon: Briefcase,
  },
  {
    id: 'medium',
    label: 'Medium',
    hint: 'Long-form',
    icon: Layers,
  },
  {
    id: 'substack',
    label: 'Substack',
    hint: 'Newsletter',
    icon: Bookmark,
  },
]

/** Large platform tiles. Primary platform selection lives in AppSidebar. */
export default function PlatformTabs({ platform, onChange }) {
  return (
    <div className="grid grid-cols-3 gap-3" role="tablist">
      {PLATFORMS.map((p) => {
        const active = platform === p.id
        const Icon = p.icon
        return (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(p.id)}
            className={
              active
                ? 'relative group flex flex-col items-start px-4 py-4 rounded-xl bg-primary/10 transition-all text-left border border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30'
                : 'relative group flex flex-col items-start px-4 py-4 rounded-xl bg-surface-container-high hover:bg-surface transition-all text-left border border-outline-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20'
            }
          >
            <div className="w-full flex items-center justify-between mb-2.5">
              <span
                className={
                  active
                    ? 'w-9 h-9 rounded-lg flex items-center justify-center bg-primary text-on-primary'
                    : 'w-9 h-9 rounded-lg flex items-center justify-center bg-surface text-on-surface-variant border border-outline-variant'
                }
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
              </span>
              <span
                className={
                  active
                    ? 'w-2 h-2 rounded-full bg-secondary'
                    : 'w-2 h-2 rounded-full bg-outline/30'
                }
              />
            </div>
            <span
              className={
                active
                  ? 'font-headline-sm text-headline-sm text-on-surface block font-semibold'
                  : 'font-headline-sm text-headline-sm text-on-surface-variant group-hover:text-on-surface block font-semibold'
              }
            >
              {p.label}
            </span>
            <span
              className={
                active
                  ? 'font-label-sm text-label-sm text-primary mt-0.5'
                  : 'font-label-sm text-label-sm text-outline mt-0.5'
              }
            >
              {p.hint}
            </span>
          </button>
        )
      })}
    </div>
  )
}
