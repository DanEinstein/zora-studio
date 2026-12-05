import { useCallback, useMemo, useState } from 'react'
import AppSidebar from './components/AppSidebar'
import InputStudio from './components/InputStudio'
import PreviewPanel from './components/PreviewPanel'
import { useGenerateContent } from './hooks/useGenerateContent'

const STREAM_LABELS = {
  linkedin: 'LINKEDIN_SYNTHESIS_V2',
  medium: 'MEDIUM_ESSAY_V1',
  substack: 'SUBSTACK_DIGEST_V1',
}

export default function App() {
  const {
    content,
    isStreaming,
    error,
    versions,
    activeVersionIndex,
    setActiveVersionIndex,
    generate,
    refine,
    regenerate,
  } = useGenerateContent()

  const [mode, setMode] = useState('social') // social | article
  const [platform, setPlatform] = useState('linkedin')
  const [topic, setTopic] = useState('')
  const [description, setDescription] = useState('')
  const [notes, setNotes] = useState('')
  const [tags, setTags] = useState([])
  const [tone, setTone] = useState('technical')

  const streamName = STREAM_LABELS[platform] || STREAM_LABELS.linkedin

  const previewVersions = useMemo(
    () => versions.map((v, i) => ({ id: String(i), label: v.label })),
    [versions],
  )

  const activeVersionId =
    activeVersionIndex >= 0 ? String(activeVersionIndex) : ''

  const handleModeChange = (nextMode) => {
    setMode(nextMode)
    if (nextMode === 'social') {
      setPlatform('linkedin')
    } else {
      setPlatform('medium')
    }
  }

  const buildPayload = useCallback(
    () => ({
      platform,
      topic,
      context: description,
      tone,
      include_hashtags: tags.length > 0,
      include_code: notes.trim().length > 0,
      tags,
      code_notes: notes,
      refinement: null,
    }),
    [platform, topic, description, tone, tags, notes],
  )

  const handleGenerate = useCallback(async () => {
    await generate(buildPayload())
  }, [generate, buildPayload])

  const handleRegenerate = useCallback(async () => {
    await regenerate()
  }, [regenerate])

  const handleRefine = useCallback(
    (chipLabel) => {
      refine(chipLabel)
    },
    [refine],
  )

  const handleVersionChange = useCallback(
    (id) => {
      const index = Number(id)
      if (!Number.isNaN(index)) {
        setActiveVersionIndex(index)
      }
    },
    [setActiveVersionIndex],
  )

  const busy = isStreaming

  return (
    <div className="bg-background font-body-md text-on-surface antialiased min-h-screen">
      <AppSidebar
        mode={mode}
        onModeChange={handleModeChange}
        platform={platform}
        onPlatformChange={setPlatform}
        tone={tone}
        onToneChange={setTone}
        draftCount={versions.length}
        isStreaming={isStreaming}
        streamName={streamName}
      />

      <main className="ml-sidebar min-h-screen flex flex-col">
        <div className="sticky top-0 z-30 border-b border-outline-variant bg-background/90 backdrop-blur-md">
          <div className="px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
                <span
                  className={`w-2 h-2 rounded-full bg-secondary ${isStreaming ? 'animate-pulse' : 'opacity-40'}`}
                />
                {isStreaming ? `Stream active: ${streamName}` : 'Ready'}
              </div>
              <span className="hidden sm:inline text-outline-variant">|</span>
              <span className="font-label-sm text-label-sm text-outline uppercase tracking-wide">
                {platform}
              </span>
            </div>
            <span
              className={
                isStreaming
                  ? 'px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-label-sm text-label-sm font-medium border border-primary/20'
                  : 'px-3 py-1.5 rounded-lg bg-surface text-on-surface-variant font-label-sm text-label-sm font-medium border border-outline-variant'
              }
            >
              {isStreaming ? 'Generating' : 'Idle'}
            </span>
          </div>
        </div>

        {error ? (
          <div role="alert" className="px-6 lg:px-8 pt-5">
            <div className="px-4 py-3 rounded-xl bg-error-container text-on-error-container font-label-sm text-label-sm border border-error/20">
              {error}
            </div>
          </div>
        ) : null}

        <div className="px-6 lg:px-8 py-6 lg:py-8 grid grid-cols-12 gap-6 lg:gap-7 items-start w-full flex-1">
          <InputStudio
            topic={topic}
            onTopicChange={setTopic}
            description={description}
            onDescriptionChange={setDescription}
            notes={notes}
            onNotesChange={setNotes}
            tags={tags}
            onTagsChange={setTags}
            onGenerate={handleGenerate}
            isGenerating={busy}
          />
          <PreviewPanel
            platform={platform}
            content={content}
            versions={previewVersions}
            activeVersionId={activeVersionId}
            onVersionChange={handleVersionChange}
            onRegenerate={handleRegenerate}
            onRefine={handleRefine}
            isGenerating={busy}
          />
        </div>
      </main>
    </div>
  )
}
