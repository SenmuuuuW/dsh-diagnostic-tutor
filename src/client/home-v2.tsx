/** Redesigned Learning Home for v1.2 — focused Continue experience and mature design. */
import { useEffect, useState, type ReactNode } from 'react'

import type { OverviewResponse, TaskView } from '../contract.js'
import type { PathView } from '../path.js'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'
import { useLang } from './i18n.js'
import type { PathClient } from './path-client.js'

export interface HomePageProps {
  overview: OverviewResponse
  path: PathView | null
  reviewClient: PathClient
  onOpenLesson?: (() => void) | undefined
  onOpenRoute: () => void
  onOpenReview: () => void
  onOpenProject: (courseId: string) => void
}

function daysUntil(date: string | null | undefined): number | null {
  if (!date) return null
  const target = Date.parse(`${date}T12:00:00Z`)
  if (!Number.isFinite(target)) return null
  const now = new Date()
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), 12)
  return Math.max(0, Math.ceil((target - today) / 86_400_000))
}

function whenText(iso: string, lang: 'en' | 'zh'): string {
  const stamp = Date.parse(iso)
  if (!Number.isFinite(stamp)) return ''
  const days = Math.max(0, Math.floor((Date.now() - stamp) / 86_400_000))
  if (days < 1) return lang === 'zh' ? '今天' : 'Today'
  if (days < 2) return lang === 'zh' ? '昨天' : 'Yesterday'
  if (days < 7) return lang === 'zh' ? `${days} 天前` : `${days}d ago`
  const weeks = Math.floor(days / 7)
  return lang === 'zh' ? `${weeks} 周前` : `${weeks}w ago`
}

/** Empty state when no courses exist yet */
function EmptyHome({ text, onOpenRoute }: { text: ReturnType<typeof useDesignText>; onOpenRoute: () => void }): ReactNode {
  return (
    <div className="dtx-home-v2">
      <div className="dtx-home-v2-empty">
        <div className="dtx-home-v2-empty-icon">
          <Icon name="book" size={48} />
        </div>
        <h1>{text.libraryEmptyTitle}</h1>
        <p>{text.libraryEmptyBody}</p>
        <button type="button" className="dtx-primary" onClick={onOpenRoute}>
          {text.libraryPromptTitle}
          <Icon name="arrow-right" size={16} />
        </button>
      </div>
    </div>
  )
}

/** Primary Continue Learning card */
function ContinueCard({
  title,
  subtitle,
  meta,
  buttonLabel,
  onAction,
  isCurrent,
}: {
  title: string
  subtitle: string
  meta: string
  buttonLabel: string
  onAction: () => void
  isCurrent: boolean
}): ReactNode {
  return (
    <div className="dtx-home-v2-continue" data-current={isCurrent}>
      <div className="dtx-home-v2-continue-content">
        <p className="dtx-home-v2-eyebrow">{subtitle}</p>
        <h2>{title}</h2>
        <p className="dtx-home-v2-meta">{meta}</p>
      </div>
      <button type="button" className="dtx-primary" onClick={onAction}>
        {buttonLabel}
        <Icon name="arrow-right" size={16} />
      </button>
    </div>
  )
}

/** Course card in the library */
function CourseCard({
  title,
  when,
  progress,
  isCurrent,
  onClick,
}: {
  title: string
  when: string
  progress: string
  isCurrent: boolean
  onClick: () => void
}): ReactNode {
  return (
    <button
      type="button"
      className="dtx-home-v2-course"
      data-current={isCurrent}
      onClick={onClick}
    >
      <div className="dtx-home-v2-course-icon">
        <Icon name={title.match(/machine|data|math|code/i) ? 'graph' : title.match(/physics|astro|space/i) ? 'planet' : 'book'} size={22} />
      </div>
      <div className="dtx-home-v2-course-main">
        <span className="dtx-home-v2-course-title">{title}</span>
        <span className="dtx-home-v2-course-meta">
          {when} · {progress}
        </span>
      </div>
      {isCurrent && (
        <span className="dtx-home-v2-course-badge">Current</span>
      )}
      <Icon name="chevron-right" size={16} className="dtx-home-v2-course-arrow" />
    </button>
  )
}

function ReviewCard({
  count,
  text,
  onOpen,
}: {
  count: number | null
  text: ReturnType<typeof useDesignText>
  onOpen: () => void
}): ReactNode {
  return (
    <button type="button" className="dtx-home-v2-review dtx-home-review" onClick={onOpen}>
      <div className="dtx-home-v2-review-icon">
        <Icon name="check" size={24} />
      </div>
      <div className="dtx-home-v2-review-main">
        <span className="dtx-home-v2-review-title">{text.homeReviewLabel}</span>
        <span className="dtx-home-v2-review-count">
          {count === null ? '—' : count === 0 ? text.homeReviewNone : `${count} due`}
        </span>
      </div>
    </button>
  )
}

export function HomePageV2({
  overview,
  path,
  reviewClient,
  onOpenLesson,
  onOpenRoute,
  onOpenReview,
  onOpenProject,
}: HomePageProps): ReactNode {
  const text = useDesignText()
  const lang = useLang()
  const [due, setDue] = useState<number | null>(null)

  useEffect(() => {
    let live = true
    const load = async () => {
      if (reviewClient.reviewNext === undefined) return
      try {
        const result = await reviewClient.reviewNext()
        if (live) setDue(result.count)
      } catch {
        /* Review unavailable is not fatal */
      }
    }
    void load()
    return () => {
      live = false
    }
  }, [reviewClient])

  // Empty state
  if (overview.library.length === 0 && overview.course === null) {
    return <EmptyHome text={text} onOpenRoute={onOpenRoute} />
  }

  const attempt = path?.run?.attempts.find((entry) => entry.id === path.run?.activeAttemptId)
  const accepted = path?.path.acceptedVersion ?? null
  const route = path?.path.curricula.find((entry) => entry.version === (attempt?.version ?? accepted)) ?? null
  const index = route?.items.findIndex((entry) => entry.id === attempt?.itemId) ?? -1
  const item = index >= 0 ? route?.items[index] : route?.items[0]
  const module = item === undefined ? undefined : route?.modules.find((entry) => entry.id === item.moduleId)
  const completed = path?.run?.attempts.filter((entry) => entry.status === 'completed' && entry.version === (attempt?.version ?? accepted)).length ?? 0
  const totalItems = route?.items.length ?? 0

  // Determine Continue action
  const hasContinue = attempt !== undefined && onOpenLesson !== undefined
  const continueTitle = item?.title ?? text.homeNoLesson
  const continueSubtitle = hasContinue ? text.homeContinueLabel : overview.course?.title ?? ''
  const continueMeta = module?.title ?? overview.course?.title ?? ''
  const continueButton = hasContinue ? text.homeContinue : item !== undefined ? text.homeStart : text.homeOpenRoute
  const continueAction = hasContinue && onOpenLesson !== undefined ? onOpenLesson : onOpenRoute

  return (
    <div className="dtx-home-v2 dtx-home">
      <header className="dtx-home-v2-header">
        <h1>{text.homeTitle}</h1>
      </header>

      <div className="dtx-home-copy">
        {overview.course !== null && (
          <ContinueCard
            title={continueTitle}
            subtitle={continueSubtitle}
            meta={continueMeta}
            buttonLabel={continueButton}
            onAction={continueAction}
            isCurrent={hasContinue}
          />
        )}

      <div className="dtx-home-v2-grid">
        <section className="dtx-home-v2-section">
          <div className="dtx-home-v2-section-head">
            <h2>{text.homeCoursesTitle}</h2>
            <span className="dtx-home-v2-section-count">{overview.library.length > 0 ? overview.library.length : overview.course !== null ? 1 : 0}</span>
          </div>
          <div className="dtx-home-v2-courses">
            {overview.library.length > 0 ? (
              overview.library.map((project) => {
                const isCurrent = project.id === overview.course?.id
                const progress =
                  project.confirmed > 0
                    ? `${project.confirmed} ${project.confirmed === 1 ? 'concept' : 'concepts'}`
                    : 'Getting started'
                return (
                  <CourseCard
                    key={project.id}
                    title={project.title}
                    when={whenText(project.updatedAt, lang)}
                    progress={progress}
                    isCurrent={isCurrent}
                    onClick={() => onOpenProject(project.id)}
                  />
                )
              })
            ) : overview.course !== null ? (
              <CourseCard
                title={overview.course.title}
                when={whenText(overview.course.updatedAt || new Date().toISOString(), lang)}
                progress="Current course"
                isCurrent={true}
                onClick={() => onOpenProject(overview.course!.id)}
              />
            ) : null}
          </div>
        </section>

        <aside className="dtx-home-v2-sidebar">
          <ReviewCard count={due} text={text} onOpen={onOpenReview} />

          {route !== null && totalItems > 0 && (
            <div className="dtx-home-v2-progress">
              <div className="dtx-home-v2-progress-head">
                <span className="dtx-home-v2-progress-label">Progress</span>
                <span className="dtx-home-v2-progress-fraction">
                  {completed} / {totalItems}
                </span>
              </div>
              <div className="dtx-home-v2-progress-bar">
                <div
                  className="dtx-home-v2-progress-fill"
                  style={{ width: `${totalItems > 0 ? (completed / totalItems) * 100 : 0}%` }}
                />
              </div>
            </div>
          )}
        </aside>
      </div>
      </div>
    </div>
  )
}
