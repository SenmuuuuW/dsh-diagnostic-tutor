/** Redesigned Course Workspace for v1.2 — clear route structure and lesson navigation */
import { useState, type ReactNode } from 'react'

import type { CurriculumItem, Curriculum, PathView, CourseAttempt } from '../path.js'
import type { NodeView, TaskView } from '../contract.js'
import { Icon } from './design-icons.jsx'
import { useDesignText } from './design-text.js'
import { useLang } from './i18n.js'
import type { PathClient } from './path-client.js'
import { CourseSetup } from './course-setup.jsx'

export interface CoursePageV2Props {
  courseId: string
  title: string
  nodes: readonly NodeView[]
  path: PathView | null
  sessionId?: string | undefined
  client: PathClient
  onOpenChat?: (() => void) | undefined
  tasks?: readonly TaskView[]
  onStarted?: (() => void) | undefined
  onOpenLesson?: (() => void) | undefined
  onOpenEvidence?: (() => void) | undefined
  onOpenKnowledge?: (() => void) | undefined
  onOpenInsights?: (() => void) | undefined
}

function duration(minutes: number, lang: 'en' | 'zh'): string {
  if (minutes < 60) return lang === 'zh' ? `${minutes} 分钟` : `${minutes} min`
  const hours = Math.round(minutes / 60 * 10) / 10
  return lang === 'zh' ? `${hours} 小时` : `${hours}h`
}

interface LessonCardProps {
  code: string
  title: string
  topics: string
  minutes: number
  status: 'planned' | 'current' | 'completed'
  onClick: () => void
  lang: 'en' | 'zh'
}

function LessonCard({ code, title, topics, minutes, status, onClick, lang }: LessonCardProps): ReactNode {
  const text = useDesignText()
  return (
    <button type="button" className="dtx-course-v2-lesson dtx-lesson" data-status={status} onClick={onClick}>
      <div className="dtx-course-v2-lesson-state">
        {status === 'completed' && <Icon name="check" size={14} />}
        {status === 'current' && <span className="dtx-course-v2-lesson-dot" />}
      </div>
      <div className="dtx-course-v2-lesson-main">
        <div className="dtx-course-v2-lesson-head">
          <span className="dtx-course-v2-lesson-code">{code}</span>
          <span className="dtx-course-v2-lesson-duration">{duration(minutes, lang)}</span>
        </div>
        <h4 className="dtx-course-v2-lesson-title">{title}</h4>
        {topics && <p className="dtx-course-v2-lesson-topics">{topics}</p>}
      </div>
    </button>
  )
}

interface ModuleCardProps {
  number: number
  title: string
  description: string
  hours: string
  lessonCount: number
  lessons: readonly { code: string; title: string; topics: string; minutes: number; status: 'planned' | 'current' | 'completed'; onClick: () => void }[]
  isOpen: boolean
  isCurrent: boolean
  onToggle: () => void
  lang: 'en' | 'zh'
}

function ModuleCard({ number, title, description, hours, lessonCount, lessons, isOpen, isCurrent, onToggle, lang }: ModuleCardProps): ReactNode {
  const text = useDesignText()
  return (
    <div className="dtx-course-v2-module dtx-route-card" data-open={isOpen} data-current={isCurrent}>
      <button type="button" className="dtx-course-v2-module-toggle" onClick={onToggle}>
        <div className="dtx-course-v2-module-num">{number}</div>
        <div className="dtx-course-v2-module-main">
          <h3 className="dtx-course-v2-module-title">{title}</h3>
          <p className="dtx-course-v2-module-desc">{description}</p>
        </div>
        <div className="dtx-course-v2-module-meta">
          {hours} · {lessonCount} {lessonCount === 1 ? 'lesson' : 'lessons'}
        </div>
        <Icon name="chevron-right" size={18} className="dtx-course-v2-module-chevron" />
      </button>
      {isOpen && (
        <div className="dtx-course-v2-lessons">
          {lessons.map((lesson, idx) => (
            <LessonCard key={idx} {...lesson} lang={lang} />
          ))}
        </div>
      )}
    </div>
  )
}

function RouteHeader({ version, itemCount, onExpand }: { version: number; itemCount: number; onExpand: () => void }): ReactNode {
  const text = useDesignText()
  return (
    <div className="dtx-course-v2-route-head">
      <div>
        <p className="dtx-course-v2-eyebrow">Learning Route</p>
        <h2>Route v{version}</h2>
        <p className="dtx-course-v2-route-meta">{itemCount} lessons</p>
      </div>
      <button type="button" className="dtx-secondary" onClick={onExpand}>
        {text.expandAll}
        <Icon name="chevron-right" size={16} />
      </button>
    </div>
  )
}

export function CoursePageV2({
  courseId,
  title,
  nodes,
  path,
  sessionId,
  client,
  onOpenChat,
  tasks,
  onStarted,
  onOpenLesson,
  onOpenKnowledge,
  onOpenInsights,
}: CoursePageV2Props): ReactNode {
  const text = useDesignText()
  const lang = useLang()
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set())

  // The header and the tab strip belong to the course, not to the route: the
  // knowledge map is readable before (and while) the route loads, so it must not
  // disappear behind a loading body.
  const header = (
    <header className="dtx-course-v2-header">
      <div>
        <p className="dtx-course-v2-eyebrow">{text.tabCourse}</p>
        <h1>{title}</h1>
        {path?.path.brief?.purpose !== undefined && (
          <p className="dtx-course-v2-purpose">{path.path.brief.purpose}</p>
        )}
      </div>
    </header>
  )
  const tabs = (
    <nav className="dtx-course-v2-tabs" aria-label={text.tabCourse}>
      <button type="button" className="dtx-course-v2-tab dtx-course-v2-tab-active" aria-current="page">
        {text.courseModules}
      </button>
      {onOpenKnowledge !== undefined && (
        <button type="button" className="dtx-course-v2-tab" onClick={onOpenKnowledge}>
          {text.tabKnowledge}
        </button>
      )}
      {onOpenInsights !== undefined && (
        <button type="button" className="dtx-course-v2-tab" onClick={onOpenInsights}>
          {text.tabInsights}
        </button>
      )}
    </nav>
  )

  if (path === null) {
    return <div className="dtx-course-v2"><div className="dtx-course-v2-content">{header}{tabs}<p className="dtx-status">{text.loading}</p></div></div>
  }

  const accepted = path.path.acceptedVersion
  if (accepted === null) {
    return <div className="dtx-course-v2"><div className="dtx-course-v2-content">{header}{tabs}
      <CourseSetup courseId={courseId} title={title} path={path} sessionId={sessionId} client={client} onOpenChat={onOpenChat} />
    </div></div>
  }

  const attempt = path.run?.attempts.find((a) => a.id === path.run?.activeAttemptId)
  const route = path.path.curricula.find((c) => c.version === (attempt?.version ?? accepted))

  if (route === undefined) {
    return <div className="dtx-course-v2"><div className="dtx-course-v2-content">{header}{tabs}<p className="dtx-status">{text.loading}</p></div></div>
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev)
      if (next.has(moduleId)) {
        next.delete(moduleId)
      } else {
        next.add(moduleId)
      }
      return next
    })
  }

  const expandAll = () => {
    setExpandedModules(new Set(route.modules.map((m) => m.id)))
  }

  // Build module data
  const moduleData = route.modules.map((module, moduleIdx) => {
    const moduleLessons = route.items.filter((item) => item.moduleId === module.id)
    const totalMinutes = moduleLessons.reduce((sum, item) => {
      const min = item.minutes?.min ?? 30
      const max = item.minutes?.max ?? min
      return sum + Math.round((min + max) / 2)
    }, 0)

    const lessons = moduleLessons.map((item, lessonIdx) => {
      const itemAttempt = path?.run?.attempts.find((a) => a.itemId === item.id && a.version === route.version)
      const status: 'planned' | 'current' | 'completed' =
        itemAttempt?.status === 'completed' ? 'completed' :
        attempt?.itemId === item.id ? 'current' : 'planned'

      const min = item.minutes?.min ?? 30
      const max = item.minutes?.max ?? min
      const avgMinutes = Math.round((min + max) / 2)

      return {
        code: `${moduleIdx + 1}.${lessonIdx + 1}`,
        title: item.title,
        topics: item.topics?.slice(0, 2).join(', ') ?? '',
        minutes: avgMinutes,
        status,
        onClick: () => {
          if (onOpenLesson) onOpenLesson()
        },
      }
    })

    const hasCurrent = lessons.some((l) => l.status === 'current')

    return {
      number: moduleIdx + 1,
      title: module.title,
      description: module.overview ?? '',
      hours: duration(totalMinutes, lang),
      lessonCount: moduleLessons.length,
      lessons,
      isOpen: expandedModules.has(module.id) || hasCurrent,
      isCurrent: hasCurrent,
      onToggle: () => toggleModule(module.id),
    }
  })

  const completed = path?.run?.attempts.filter((a) => a.status === 'completed' && a.version === route.version).length ?? 0

  return (
    <div className="dtx-course-v2 dtx-course-layout dtx-course">
      <div className="dtx-course-v2-content">
        {header}
        {tabs}

        <div className="dtx-course-v2-progress">
          <div className="dtx-course-v2-progress-text">
            <span className="dtx-course-v2-progress-label">{text.courseProgress}</span>
            <span className="dtx-course-v2-progress-fraction">
              {completed} / {route.items.length}
            </span>
          </div>
          <div className="dtx-course-v2-progress-bar">
            <div
              className="dtx-course-v2-progress-fill"
              style={{ width: `${route.items.length > 0 ? (completed / route.items.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <RouteHeader version={route.version} itemCount={route.items.length} onExpand={expandAll} />

        <div className="dtx-course-v2-modules">
          {moduleData.map((module) => (
            <ModuleCard key={module.number} {...module} lang={lang} />
          ))}
        </div>

        <aside className="dtx-course-side">
          <section className="dtx-card">
            <h2>{text.courseInfoTitle}</h2>
            <ul className="dtx-course-info-list">
              <li><span>{text.courseRoute(route.version)}</span></li>
              <li><span>{text.courseLessons(route.items.length)}</span></li>
              <li><span>{text.courseCompleted(completed, route.items.length)}</span></li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  )
}
