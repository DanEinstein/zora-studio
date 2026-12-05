import {
  Bookmark,
  Briefcase,
  FileText,
  Layers,
  Newspaper,
  PenLine,
} from 'lucide-react'

const MODES = [
  { id: 'social', label: 'Social Post', icon: PenLine },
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
      <div className="px-5 pt-6 pb-5 border-b border-white/10">
        <div className="flex items-baseline gap-2.5">
          <span className="font-headline-md text-headline-md text-on-sidebar tracking-tight font-bold">
            Zora
          </span>
          <span className="px-2 py-0.5 rounded-md bg-primary text-on-primary font-label-sm text-label-sm tracking-wider uppercase">
            Studio
          </span>
        </div>
        <p className="mt-2 font-label-sm text-label-sm text-on-sidebar-muted leading-relaxed">
          Draft posts and articles for developer audiences
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-7" aria-label="Studio navigation">
        <div>
          <p className="px-3.5 mb-2.5 font-label-sm text-label-sm uppercase tracking-wider text-on-sidebar-muted">
            Mode
          </p>
          <div className="space-y-1.5" role="group" aria-label="Content mode">
            {MODES.map(({ id, label, icon: Icon }) => {
              const active = mode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onModeChange?.(id)}
                  className={`sidebar-nav-item ${active ? 'sidebar-nav-item-active' : 'sidebar-nav-item-idle'}`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="px-3.5 mb-2.5 font-label-sm text-label-sm uppercase tracking-wider text-on-sidebar-muted">
            Platform
          </p>
          <div className="space-y-1.5" role="tablist" aria-label="Target platform">
            {PLATFORMS.map(({ id, label, hint, icon: Icon }) => {
              const active = platform === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onPlatformChange?.(id)}
                  className={`sidebar-nav-item ${active ? 'sidebar-nav-item-active' : 'sidebar-nav-item-idle'}`}
                >
                  <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={2} />
                  <span className="flex-1 min-w-0">
                    <span className="block leading-tight">{label}</span>
                    <span
                      className={`block font-label-sm text-label-sm mt-0.5 ${
                        active ? 'text-on-primary/75' : 'text-on-sidebar-muted'
                      }`}
                    >
                      {hint}
                    </span>
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      active ? 'bg-secondary' : 'bg-white/20'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="px-3.5 mb-2.5 font-label-sm text-label-sm uppercase tracking-wider text-on-sidebar-muted">
            Tone
          </p>
          <div className="space-y-1.5" role="group" aria-label="Tone and framing">
            {TONES.map(({ id, label }) => {
              const active = tone === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onToneChange?.(id)}
                  className={`sidebar-nav-item ${
                    active
                      ? 'bg-white/10 text-on-sidebar font-semibold border border-secondary/50'
                      : 'sidebar-nav-item-idle border border-transparent'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      active ? 'bg-secondary' : 'bg-white/25'
                    }`}
                  />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      <div className="px-3.5 pb-5 pt-3 border-t border-white/10 space-y-2.5">
        <div className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-white/5 border border-white/10">
          <FileText className="w-[18px] h-[18px] text-secondary shrink-0" strokeWidth={2} />
          <div className="min-w-0">
            <p className="font-label-sm text-label-sm text-on-sidebar-muted uppercase tracking-wider">
              Drafts
            </p>
            <p className="font-headline-sm text-headline-sm text-on-sidebar tabular-nums">
              {draftCount}
            </p>
          </div>
        </div>

        <div className="px-3.5 py-3 rounded-xl border border-white/10">
          <div className="flex items-center gap-2 font-label-sm text-label-sm">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isStreaming ? 'bg-secondary animate-pulse' : 'bg-white/25'
              }`}
            />
            <span className={isStreaming ? 'text-on-sidebar' : 'text-on-sidebar-muted'}>
              {isStreaming ? `Stream: ${streamName}` : 'Idle'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}
