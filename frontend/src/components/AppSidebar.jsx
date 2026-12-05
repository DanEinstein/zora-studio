import {
  Bookmark,
  Briefcase,
  FileText,
  Layers,
  Newspaper,
  PenLine,
} from 'lucide-react'

const MODES = [
  { id: 'social', label: 'Social post', icon: PenLine },
  { id: 'article', label: 'Article', icon: Newspaper },
]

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

const TONES = [
  { id: 'technical', label: 'Technical' },
  { id: 'storytelling', label: 'Storytelling' },
  { id: 'eli5', label: 'ELI5' },
  { id: 'casual', label: 'Casual' },
]

export default function AppSidebar({
  mode,
  onModeChange,
  platform,
  onPlatformChange,
  tone,
  onToneChange,
  draftCount = 0,
  isStreaming = false,
  streamName = '',
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-sidebar bg-sidebar text-on-sidebar flex flex-col border-r border-white/10">
      <div className="px-5 pt-7 pb-6">
        <p className="font-headline-md text-headline-md text-on-sidebar tracking-tight font-bold">
          Zora
        </p>
        <p className="mt-1.5 font-label-sm text-label-sm text-on-sidebar-muted leading-relaxed">
          Local studio for developer posts
        </p>
      </div>

      <nav
        className="flex-1 overflow-y-auto px-3.5 pb-5 space-y-7"
        aria-label="Studio navigation"
      >
        <div>
          <p className="px-3.5 mb-2 studio-label text-on-sidebar-muted">Mode</p>
          <div className="space-y-1" role="group" aria-label="Content mode">
            {MODES.map(({ id, label, icon: Icon }) => {
              const active = mode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onModeChange?.(id)}
                  className={`sidebar-nav-item ${
                    active ? 'sidebar-nav-item-active' : 'sidebar-nav-item-idle'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="px-3.5 mb-2 studio-label text-on-sidebar-muted">
            Platform
          </p>
          <div className="space-y-1" role="tablist" aria-label="Target platform">
            {PLATFORMS.map(({ id, label, hint, icon: Icon }) => {
              const active = platform === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onPlatformChange?.(id)}
                  className={`sidebar-nav-item ${
                    active ? 'sidebar-nav-item-active' : 'sidebar-nav-item-idle'
                  }`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
                  <span className="flex-1 min-w-0">
                    <span className="block leading-tight">{label}</span>
                    <span
                      className={`block font-label-sm text-label-sm mt-0.5 ${
                        active ? 'text-on-primary/70' : 'text-on-sidebar-muted'
                      }`}
                    >
                      {hint}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="px-3.5 mb-2 studio-label text-on-sidebar-muted">Tone</p>
          <div className="space-y-1" role="group" aria-label="Tone and framing">
            {TONES.map(({ id, label }) => {
              const active = tone === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onToneChange?.(id)}
                  className={`sidebar-nav-item ${
                    active
                      ? 'bg-white/10 text-on-sidebar font-medium border border-secondary/45'
                      : 'sidebar-nav-item-idle border border-transparent'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      active ? 'bg-secondary' : 'bg-white/25'
                    }`}
                    aria-hidden
                  />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      <div className="px-3.5 pb-5 pt-3 border-t border-white/10">
        <div className="flex items-center gap-3 px-3.5 py-3">
          <FileText
            className="w-[18px] h-[18px] text-secondary shrink-0"
            strokeWidth={2}
          />
          <div className="min-w-0 flex-1">
            <p className="studio-label text-on-sidebar-muted">Drafts</p>
            <p className="font-headline-sm text-headline-sm text-on-sidebar tabular-nums">
              {draftCount}
            </p>
          </div>
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isStreaming ? 'bg-secondary animate-pulse' : 'bg-white/20'
            }`}
            title={isStreaming ? streamName : 'Idle'}
            aria-label={isStreaming ? `Streaming ${streamName}` : 'Idle'}
          />
        </div>
      </div>
    </aside>
  )
}
