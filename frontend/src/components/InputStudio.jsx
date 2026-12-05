import { useEffect, useMemo, useState } from 'react'
import { Code2, Sparkles, Tag, Terminal, X } from 'lucide-react'

const COMBINED_MAX = 4000

function isMacPlatform() {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
}

export default function InputStudio({
  topic,
  onTopicChange,
  description,
  onDescriptionChange,
  notes,
  onNotesChange,
  tags,
  onTagsChange,
  onGenerate,
  isGenerating = false,
}) {
  const [tagDraft, setTagDraft] = useState('')
  const modHint = useMemo(() => (isMacPlatform() ? 'Cmd' : 'Ctrl'), [])

  const combinedLength = topic.length + description.length + notes.length
  const notesLines = notes ? notes.split('\n').length : 0
  const noteWords = notes.trim().split(/\s+/).filter(Boolean).length
  const approxTokens = noteWords ? Math.round(noteWords * 1.3) : 0

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        if (!isGenerating) onGenerate?.()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onGenerate, isGenerating])

  const commitTag = () => {
    const value = tagDraft.trim()
    if (!value) return
    const normalized = value.startsWith('#') || value.startsWith('@') ? value : `#${value}`
    if (!tags.includes(normalized)) {
      onTagsChange([...tags, normalized])
    }
    setTagDraft('')
  }

  const removeTag = (tag) => {
    onTagsChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className="col-span-12 xl:col-span-6 flex flex-col gap-6">
      <section className="studio-panel p-6 lg:p-7 flex flex-col gap-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Terminal className="w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                Input Studio
              </h2>
              <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
                Concept description and source notes
              </p>
            </div>
          </div>
          <span className="font-label-sm text-label-sm text-secondary flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary-container/60 border border-secondary/20">
            <Code2 className="w-3.5 h-3.5" strokeWidth={2} />
            MD + RUST
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
            Topic or concept title
          </span>
          <input
            type="text"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder="e.g. Raft Consensus Implementation Notes"
            className="studio-field font-headline-sm text-headline-sm"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">
            Event or study description
          </span>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Describe the event, breakthrough or study milestone..."
            className="studio-field font-body-md text-body-md resize-none leading-relaxed min-h-[140px]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between font-label-sm text-label-sm text-outline gap-2">
            <span className="uppercase tracking-wider">Raw notes and code snippets</span>
            <span className="text-on-surface-variant tabular-nums shrink-0 normal-case tracking-normal">
              {approxTokens} tokens / {notesLines} lines / {combinedLength}/{COMBINED_MAX}
            </span>
          </div>
          <div className="relative rounded-xl bg-surface-container-lowest p-2 overflow-hidden border border-outline-variant shadow-soft focus-within:ring-2 focus-within:ring-primary/15 focus-within:border-primary/50 transition-[box-shadow,border-color]">
            <div className="flex gap-2">
              <div className="select-none py-2.5 px-1.5 text-right font-label-sm text-label-sm text-outline/50 flex flex-col gap-1">
                {Array.from({ length: Math.max(6, Math.min(notesLines, 14)) }, (_, i) => (
                  <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                ))}
              </div>
              <textarea
                rows={8}
                spellCheck={false}
                value={notes}
                maxLength={COMBINED_MAX}
                onChange={(e) => onNotesChange(e.target.value)}
                className="w-full bg-transparent text-on-surface font-code-lg text-code-lg p-2.5 focus:outline-none resize-none leading-relaxed placeholder:text-outline selection:bg-primary/15 selection:text-on-surface min-h-[200px]"
                placeholder="Paste raw notes, bullets or code..."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="studio-panel p-6 lg:p-7 flex flex-col gap-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
            <Tag className="w-5 h-5" strokeWidth={2} />
          </div>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              Hashtags and mentions
            </h2>
            <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">
              Audience tags for distribution
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant min-h-[64px] focus-within:ring-2 focus-within:ring-primary/15 focus-within:border-primary/50 transition-[box-shadow,border-color]">
          {tags.map((tag) => {
            const isMention = tag.startsWith('@')
            return (
              <span
                key={tag}
                className={
                  isMention
                    ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface text-secondary font-label-sm text-label-sm border border-secondary/25'
                    : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface text-primary font-label-sm text-label-sm border border-primary/25'
                }
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-error transition-colors flex items-center focus-visible:outline-none focus-visible:text-error"
                  aria-label={`Remove ${tag}`}
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </span>
            )
          })}
          <input
            value={tagDraft}
            onChange={(e) => setTagDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault()
                commitTag()
              } else if (e.key === 'Backspace' && !tagDraft && tags.length) {
                removeTag(tags[tags.length - 1])
              }
            }}
            onBlur={commitTag}
            className="bg-transparent text-on-surface text-body-sm placeholder:text-outline outline-none px-2 py-1.5 flex-1 min-w-[160px]"
            placeholder="Add #tag or @mention..."
          />
        </div>
      </section>

      <button
        type="button"
        disabled={isGenerating}
        onClick={() => onGenerate?.()}
        className="group w-full overflow-hidden rounded-2xl bg-primary px-6 py-5 shadow-card hover:shadow-card-hover hover:bg-primary-fixed-dim active:scale-[0.997] transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="flex items-center justify-between w-full gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              <Sparkles
                className={`text-on-primary w-6 h-6 transition-transform duration-300 ${isGenerating ? 'animate-pulse' : 'group-hover:rotate-12'}`}
                strokeWidth={2}
              />
            </div>
            <div className="text-left">
              <span className="text-on-primary font-headline-sm text-headline-sm font-bold block leading-none">
                {isGenerating ? 'Generating draft...' : 'Generate Post / Article'}
              </span>
              <span className="text-on-primary/75 font-label-sm text-label-sm mt-1.5 block">
                Synthesize notes into the target format
              </span>
            </div>
          </div>
          <kbd className="px-3 py-2 rounded-lg bg-white/15 text-on-primary/90 text-label-sm font-label-sm border border-white/20">
            {modHint} + Enter
          </kbd>
        </div>
      </button>
    </div>
  )
}
