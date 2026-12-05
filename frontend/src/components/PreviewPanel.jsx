import { useMemo, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Copy, Download, FileText, RefreshCw, Sparkles } from 'lucide-react'
import RefinementBar from './RefinementBar'

const PLATFORM_META = {
  linkedin: { badge: 'LinkedIn', charLimit: 3000 },
  medium: { badge: 'Medium', charLimit: 12000 },
  substack: { badge: 'Substack', charLimit: 8000 },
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
      return `Draft (${meta.badge})`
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
    const blob = new Blob([content || ''], {
      type: 'text/markdown;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `zora-${platform}-draft.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const limitLabel =
    meta.charLimit >= 1000
      ? `${Math.round(meta.charLimit / 1000)}k`
      : String(meta.charLimit)

  return (
    <div className="col-span-12 xl:col-span-6 flex flex-col gap-6 xl:sticky xl:top-16">
      <section className="studio-panel p-6 lg:p-8 flex flex-col gap-5">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface tracking-tight">
                Preview
              </h2>
              <span className="px-2.5 py-0.5 rounded-md bg-secondary-container/70 text-on-secondary-container text-label-sm font-label-sm">
                {meta.badge}
              </span>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">
              Generated draft and version history
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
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
              Export
            </button>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!hasContent}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm font-semibold hover:bg-primary-fixed-dim transition-all disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Copy className="w-4 h-4" strokeWidth={2} />
              {copied ? 'Copied' : 'Copy'}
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
                      ? 'px-3.5 py-2.5 font-label-sm text-label-sm border-b-2 border-primary text-primary font-semibold flex items-center gap-2 whitespace-nowrap focus-visible:outline-none'
                      : 'px-3.5 py-2.5 font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none'
                  }
                >
                  {versionLabel(v)}
                </button>
              )
            })}
          </div>
        ) : null}

        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-px rounded-xl overflow-hidden border border-outline-variant bg-outline-variant ${
            hasContent ? '' : 'opacity-50'
          }`}
        >
          <div className="bg-surface p-4 min-h-[88px] flex flex-col justify-between">
            <span className="studio-label">Characters</span>
            <div className="mt-2">
              <span className="text-on-surface font-semibold tabular-nums text-body-md">
                {metrics.chars.toLocaleString()}
              </span>
              <span className="text-outline font-label-sm text-label-sm">
                {' '}
                / {limitLabel}
              </span>
              <div className="w-full bg-surface-container-highest rounded-full h-1.5 mt-2 overflow-hidden">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all"
                  style={{ width: `${metrics.charPct}%` }}
                />
              </div>
            </div>
          </div>
          <div className="bg-surface p-4 min-h-[88px] flex flex-col justify-between">
            <span className="studio-label">Words</span>
            <span className="text-on-surface font-semibold tabular-nums text-headline-sm mt-2">
              {metrics.words}
            </span>
          </div>
          <div className="bg-surface p-4 min-h-[88px] flex flex-col justify-between">
            <span className="studio-label">Read time</span>
            <span className="text-secondary font-semibold tabular-nums text-headline-sm mt-2">
              {metrics.readTime} min
            </span>
          </div>
          <div className="bg-surface p-4 min-h-[88px] flex flex-col justify-between">
            <span className="studio-label">Entities</span>
            <span className="text-on-surface font-label-sm text-label-sm font-medium mt-2 leading-snug">
              {metrics.mentions} mentions
              <br />
              {metrics.tags} tags
            </span>
          </div>
        </div>
      </section>

      <section className="studio-panel p-6 lg:p-8 flex flex-col gap-5 min-h-[520px]">
        <div className="flex items-center gap-3 pb-4 border-b border-outline-variant">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-sm text-label-sm font-semibold">
            You
          </div>
          <div>
            <span className="font-headline-sm text-headline-sm font-semibold text-on-surface block">
              Author preview
            </span>
            <p className="text-on-surface-variant text-label-sm font-label-sm mt-0.5">
              {isGenerating ? 'Streaming' : hasContent ? 'Draft ready' : 'Waiting for input'}
            </p>
          </div>
        </div>

        {hasContent ? (
          <div className="prose-zora selection:bg-primary/15 selection:text-on-surface flex-1">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            {isGenerating ? (
              <span className="inline-block w-1.5 h-4 ml-0.5 align-middle bg-primary/70 animate-pulse rounded-sm" />
            ) : null}
          </div>
        ) : isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-20 text-center px-6">
            <Sparkles
              className="w-6 h-6 text-primary animate-pulse"
              strokeWidth={2}
            />
            <div className="space-y-1">
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Writing draft
              </p>
              <p className="font-label-sm text-label-sm text-on-surface-variant max-w-sm">
                Streaming tokens into the {meta.badge} preview.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 py-20 text-center px-6">
            <FileText
              className="w-7 h-7 text-outline/70"
              strokeWidth={1.75}
            />
            <div className="space-y-1.5 max-w-sm">
              <p className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Nothing staged yet
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Add a topic and notes on the left. Then generate to see a live
                preview here.
              </p>
            </div>
          </div>
        )}
      </section>

      <RefinementBar onRefine={onRefine} disabled={actionsDisabled} />
    </div>
  )
}
