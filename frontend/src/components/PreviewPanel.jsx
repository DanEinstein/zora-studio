import { useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  AtSign,
  Clock,
  Copy,
  Download,
  FileText,
  Globe,
  MoreHorizontal,
  RefreshCw,
  Sparkles,
} from 'lucide-react'
import RefinementBar from './RefinementBar'

const PLATFORM_META = {
  linkedin: { badge: 'LinkedIn Post', charLimit: 3000 },
  medium: { badge: 'Medium Article', charLimit: 12000 },
  substack: { badge: 'Substack Newsletter', charLimit: 8000 },
}

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

function countEntities(text) {
  const mentions = (text.match(/@[A-Za-z0-9_]+/g) || []).length
  const tags = (text.match(/#[A-Za-z0-9_]+/g) || []).length
  return { mentions, tags }
}

function readTimeMinutes(words) {
  if (words <= 0) return 0
  return Math.max(0.5, Math.round((words / 200) * 10) / 10)
}

export default function PreviewPanel({
  platform = 'linkedin',
  content = '',
  versions = [],
  activeVersionId = '',
  onVersionChange,
  onRegenerate,
  onRefine,
  isGenerating = false,
}) {
  const [copied, setCopied] = useState(false)
  const meta = PLATFORM_META[platform] || PLATFORM_META.linkedin
  const hasContent = Boolean(content?.trim())
  const actionsDisabled = isGenerating || !hasContent

  const metrics = useMemo(() => {
    const chars = content.length
    const words = countWords(content)
    const { mentions, tags } = countEntities(content)
    return {
      chars,
      words,
      readTime: readTimeMinutes(words),
      mentions,
      tags,
      charPct: Math.min(100, (chars / meta.charLimit) * 100),
    }
  }, [content, meta.charLimit])

  const versionLabel = (v) => {
    if (v.label === 'Active Staged' || v.id === '0') {
      const name = platform.charAt(0).toUpperCase() + platform.slice(1)
      return `Active Staged (${name})`
    }
    return v.label
  }

  const handleCopy = async () => {
    if (!content) return
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard may be unavailable */
    }
  }

  const handleExport = () => {
    if (!content) return
    const blob = new Blob([content || ''], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `zora-${platform}-draft.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="col-span-12 xl:col-span-6 flex flex-col gap-6 xl:sticky xl:top-20">
      <section className="studio-panel p-6 lg:p-7 flex flex-col gap-5">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  isGenerating
                    ? 'bg-secondary animate-pulse'
                    : hasContent
                      ? 'bg-tertiary'
                      : 'bg-outline/35'
                }`}
              />
              <h2 className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight">
                Staging Vault
              </h2>
              <span className="px-3 py-1 rounded-lg bg-secondary-container/70 text-on-secondary-container text-label-sm font-label-sm border border-secondary/20">
                {meta.badge}
              </span>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant pl-5">
              Generated preview and version history
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => onRegenerate?.()}
              disabled={actionsDisabled}
              className="studio-chip inline-flex items-center gap-2"
            >
              <RefreshCw
                className={`w-4 h-4 text-primary ${isGenerating ? 'animate-spin' : ''}`}
                strokeWidth={2}
              />
              Regenerate
            </button>
            <button
              type="button"
              onClick={handleExport}
              disabled={!hasContent}
              className="studio-chip inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-outline" strokeWidth={2} />
              Export Markdown
            </button>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!hasContent}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary font-label-sm text-label-sm font-semibold shadow-soft hover:bg-primary-fixed-dim transition-all disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Copy className="w-4 h-4" strokeWidth={2} />
              {copied ? 'Copied' : 'Copy to Clipboard'}
            </button>
          </div>
        </div>

        {versions.length > 0 ? (
          <div className="flex items-center gap-1 border-b border-outline-variant overflow-x-auto">
            {versions.map((v) => {
              const active = activeVersionId === v.id
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onVersionChange?.(v.id)}
                  className={
                    active
                      ? 'px-4 py-3 font-label-sm text-label-sm border-b-2 border-primary text-primary font-semibold flex items-center gap-2 whitespace-nowrap focus-visible:outline-none'
                      : 'px-4 py-3 font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none'
                  }
                >
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  {versionLabel(v)}
                </button>
              )
            })}
          </div>
        ) : null}

        <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3.5 ${hasContent ? '' : 'opacity-55'}`}>
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex flex-col justify-between min-h-[92px]">
            <div className="flex items-center justify-between text-label-sm font-label-sm gap-2">
              <span className="text-outline">Characters</span>
              <span className="text-primary font-bold tabular-nums">
                {metrics.chars.toLocaleString()}{' '}
                <span className="text-outline font-normal">
                  / {meta.charLimit >= 1000 ? `${Math.round(meta.charLimit / 1000)}k` : meta.charLimit}
                </span>
              </span>
            </div>
            <div className="w-full bg-surface-container-highest rounded-full h-2 mt-3 overflow-hidden">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${metrics.charPct}%` }}
              />
            </div>
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center justify-between min-h-[92px]">
            <div>
              <span className="text-outline text-label-sm font-label-sm block">Words</span>
              <span className="text-on-surface font-headline-md font-semibold text-headline-md tabular-nums">
                {metrics.words}
              </span>
            </div>
            <FileText className="w-6 h-6 text-outline/40" strokeWidth={1.5} />
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center justify-between min-h-[92px]">
            <div>
              <span className="text-outline text-label-sm font-label-sm block">Read Time</span>
              <span className="text-secondary font-headline-md font-semibold text-headline-md tabular-nums">
                {metrics.readTime} min
              </span>
            </div>
            <Clock className="w-6 h-6 text-outline/40" strokeWidth={1.5} />
          </div>
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant flex items-center justify-between min-h-[92px]">
            <div>
              <span className="text-outline text-label-sm font-label-sm block">Entities</span>
              <span className="text-on-surface font-label-sm font-semibold text-label-sm leading-snug">
                {metrics.mentions} mentions / {metrics.tags} tags
              </span>
            </div>
            <AtSign className="w-6 h-6 text-outline/40" strokeWidth={1.5} />
          </div>
        </div>
      </section>

      <section className="studio-panel p-6 lg:p-7 flex flex-col gap-5 min-h-[520px]">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm font-bold shadow-soft">
              You
            </div>
            <div>
              <span className="font-headline-sm text-headline-sm font-bold text-on-surface block">
                Your Name
              </span>
              <p className="text-on-surface-variant text-label-sm font-label-sm">
                Preview author
              </p>
              <div className="flex items-center gap-1.5 text-outline text-label-sm font-label-sm mt-0.5">
                <span>{isGenerating ? 'Streaming' : hasContent ? 'Draft' : 'Empty'}</span>
                <span aria-hidden>·</span>
                <Globe className="w-3.5 h-3.5" strokeWidth={2} />
              </div>
            </div>
          </div>
          <button
            type="button"
            className="p-2.5 rounded-xl text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            aria-label="More options"
          >
            <MoreHorizontal className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        {hasContent ? (
          <div className="prose-zora selection:bg-primary/15 selection:text-on-surface flex-1">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            {isGenerating ? (
              <span className="inline-block w-1.5 h-4 ml-0.5 align-middle bg-primary/70 animate-pulse rounded-sm" />
            ) : null}
          </div>
        ) : isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 py-20 text-center px-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary animate-pulse" strokeWidth={2} />
            </div>
            <div className="space-y-1.5">
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Synthesizing draft
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant max-w-sm">
                Streaming tokens into the staging vault for {meta.badge.toLowerCase()}.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-5 py-20 text-center px-6">
            <div className="w-16 h-16 rounded-2xl bg-surface-container-high border border-outline-variant flex items-center justify-center shadow-soft">
              <FileText className="w-7 h-7 text-outline" strokeWidth={1.75} />
            </div>
            <div className="space-y-2 max-w-sm">
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Staging vault is empty
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Fill the input studio with a topic and notes. Then generate to stage a live preview here.
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <span className="px-3 py-1.5 rounded-lg bg-surface-container-high text-outline font-label-sm text-label-sm border border-outline-variant">
                Idle
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-surface-container-high text-outline font-label-sm text-label-sm border border-outline-variant">
                No versions yet
              </span>
            </div>
          </div>
        )}
      </section>

      <RefinementBar onRefine={onRefine} disabled={actionsDisabled} />
    </div>
  )
}
