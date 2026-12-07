import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  CircleCheck,
  Eye,
  EyeOff,
  Languages,
  ListOrdered,
  Play,
  Shuffle,
  Volume2,
} from 'lucide-react'
import { sections, sentences, vocabulary, type SectionId, type SentenceCard, type VocabularyCard } from './data'
import './App.css'

type Mode = 'sentences' | 'vocabulary'
type Order = 'sequence' | 'shuffle'
type View = 'home' | 'practice' | 'complete'
type SectionFilter = 'all' | SectionId

interface Session {
  mode: Mode
  section: SectionFilter
  order: Order
  onlyDifficult: boolean
  ids: string[]
  index: number
}

const SESSION_KEY = 'snto-interpreting-session-v1'
const BOOKMARKS_KEY = 'snto-interpreting-bookmarks-v1'
const difficultyLabels = [
  { level: '较难', name: '完整表达' },
  { level: '适中', name: '现场推荐' },
  { level: '简易', name: '应急开口' },
]

function loadBookmarks(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]')
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : []
  } catch {
    return []
  }
}

function loadSession(): Session | null {
  try {
    const value = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
    if (!value || !Array.isArray(value.ids) || typeof value.index !== 'number') return null
    const validIds = value.ids.filter((id: unknown): id is string => typeof id === 'string')
    if (!validIds.length) return null
    return { ...value, ids: validIds, index: Math.max(0, Math.min(value.index, validIds.length - 1)) }
  } catch {
    return null
  }
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.88
  window.speechSynthesis.speak(utterance)
}

export default function App() {
  const [view, setView] = useState<View>('home')
  const [mode, setMode] = useState<Mode>('sentences')
  const [section, setSection] = useState<SectionFilter>('all')
  const [order, setOrder] = useState<Order>('sequence')
  const [onlyDifficult, setOnlyDifficult] = useState(false)
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks)
  const [session, setSession] = useState<Session | null>(loadSession)
  const [revealed, setRevealed] = useState(false)
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks))
  }, [bookmarks])

  useEffect(() => {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  }, [session])

  useEffect(() => () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  useEffect(() => {
    if (view !== 'practice' || !revealed) return
    const frame = requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById('english-answers')?.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [revealed, view])

  const availableItems = useMemo(() => {
    const source: (SentenceCard | VocabularyCard)[] = mode === 'sentences' ? sentences : vocabulary
    return source.filter((item) => {
      const inSection = mode === 'vocabulary' || section === 'all' || (item as SentenceCard).section === section
      const inBookmarks = !onlyDifficult || bookmarks.includes(item.id)
      return inSection && inBookmarks
    })
  }, [mode, section, onlyDifficult, bookmarks])

  const currentItem = useMemo(() => {
    if (!session) return null
    const source: (SentenceCard | VocabularyCard)[] = session.mode === 'sentences' ? sentences : vocabulary
    return source.find((item) => item.id === session.ids[session.index]) || null
  }, [session])

  const sectionName = (id: SectionFilter) => id === 'all' ? '全部章节' : sections.find((item) => item.id === id)?.name || ''

  const startPractice = (resume = false) => {
    if (resume && session) {
      setView('practice')
      setRevealed(false)
      window.scrollTo({ top: 0 })
      return
    }
    if (!availableItems.length) return
    const ids = availableItems.map((item) => item.id)
    const nextSession: Session = {
      mode,
      section,
      order,
      onlyDifficult,
      ids: order === 'shuffle' ? shuffle(ids) : ids,
      index: 0,
    }
    setSession(nextSession)
    setRevealed(false)
    setView('practice')
    window.scrollTo({ top: 0 })
  }

  const restartPractice = () => {
    if (!session) return
    const source: (SentenceCard | VocabularyCard)[] = session.mode === 'sentences' ? sentences : vocabulary
    const items = source.filter((item) => {
      const inSection = session.mode === 'vocabulary' || session.section === 'all' || (item as SentenceCard).section === session.section
      return inSection && (!session.onlyDifficult || bookmarks.includes(item.id))
    })
    if (!items.length) {
      setView('home')
      return
    }
    const ids = items.map((item) => item.id)
    setSession({ ...session, ids: session.order === 'shuffle' ? shuffle(ids) : ids, index: 0 })
    setRevealed(false)
    setView('practice')
    window.scrollTo({ top: 0 })
  }

  const moveTo = (index: number) => {
    if (!session) return
    setSession({ ...session, index })
    setRevealed(false)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const nextItem = () => {
    if (!session) return
    if (session.index >= session.ids.length - 1) {
      setView('complete')
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    } else {
      moveTo(session.index + 1)
    }
  }

  const toggleBookmark = (id: string) => {
    setBookmarks((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const backHome = () => {
    setView('home')
    setRevealed(false)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    window.scrollTo({ top: 0 })
  }

  if (view === 'practice' && session && currentItem) {
    const isSentence = session.mode === 'sentences'
    const sentence = isSentence ? currentItem as SentenceCard : null
    const word = !isSentence ? currentItem as VocabularyCard : null
    const isBookmarked = bookmarks.includes(currentItem.id)
    const currentSection = sentence ? sectionName(sentence.section) : word?.group || ''
    const unit = isSentence ? '句' : '词'
    const progress = ((session.index + 1) / session.ids.length) * 100

    return (
      <div className="app-shell practice-shell">
        <header className="practice-header">
          <button className="icon-button" onClick={backHome} aria-label="返回首页">
            <ChevronLeft aria-hidden="true" />
          </button>
          <div className="practice-title">
            <span>{currentSection}</span>
            <strong>{isSentence ? '句子翻译' : '关键词汇'}</strong>
          </div>
          <button
            className={`bookmark-button ${isBookmarked ? 'is-active' : ''}`}
            onClick={() => toggleBookmark(currentItem.id)}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? '取消不熟标记' : '标记为不熟'}
          >
            <Bookmark aria-hidden="true" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? '已标记' : '不熟'}</span>
          </button>
        </header>

        <div className="progress-area">
          <div className="progress-meta">
            <span>{session.order === 'sequence' ? '顺序练习' : '随机练习'}{session.onlyDifficult ? ' · 只练不熟' : ''}</span>
            <span>第 {session.index + 1} / {session.ids.length} {unit}</span>
          </div>
          <div className="progress-track" role="progressbar" aria-valuemin={1} aria-valuemax={session.ids.length} aria-valuenow={session.index + 1} aria-label={`本轮进度，第 ${session.index + 1} ${unit}，共 ${session.ids.length} ${unit}`}>
            <div style={{ width: `${progress}%` }} />
          </div>
        </div>

        <main className="practice-main">
          <section className="prompt-block" aria-labelledby="chinese-prompt">
            <p className="prompt-kicker">先自己开口，再看英文</p>
            <h1 id="chinese-prompt">{currentItem.zh}</h1>
          </section>

          {!revealed ? (
            <button className="reveal-button" onClick={() => setRevealed(true)}>
              <Eye aria-hidden="true" />
              <span>显示英文</span>
              {isSentence && <small>三版表达 · 从难到易</small>}
            </button>
          ) : (
            <div className="answers" id="english-answers" aria-live="polite">
              <div className="answers-heading">
                <span>参考表达</span>
                <button className="text-button" onClick={() => setRevealed(false)}>
                  <EyeOff aria-hidden="true" />收起英文
                </button>
              </div>
              {sentence ? sentence.en.map((text, index) => (
                <section className="answer-version" key={difficultyLabels[index].level}>
                  <div className="answer-label">
                    <span className={`difficulty difficulty-${index}`}>{difficultyLabels[index].level}</span>
                    <span>{difficultyLabels[index].name}</span>
                    <button className="speak-button" onClick={() => speak(text)} disabled={!speechSupported} aria-label={`播放${difficultyLabels[index].level}版本英文`} title={speechSupported ? '播放英文' : '当前浏览器不支持发音'}>
                      <Volume2 aria-hidden="true" />
                    </button>
                  </div>
                  <p lang="en">{text}</p>
                </section>
              )) : word && (
                <section className="answer-version vocabulary-answer">
                  <div className="answer-label">
                    <span>英文术语</span>
                    <button className="speak-button" onClick={() => speak(word.en)} disabled={!speechSupported} aria-label="播放英文术语" title={speechSupported ? '播放英文' : '当前浏览器不支持发音'}>
                      <Volume2 aria-hidden="true" />
                    </button>
                  </div>
                  <p lang="en">{word.en}</p>
                </section>
              )}
            </div>
          )}
        </main>

        <footer className="bottom-nav">
          <button className="nav-button secondary" onClick={() => moveTo(session.index - 1)} disabled={session.index === 0}>
            <ArrowLeft aria-hidden="true" />上一{unit}
          </button>
          <button className={`nav-button ${revealed ? 'primary' : 'secondary'}`} onClick={nextItem}>
            {session.index === session.ids.length - 1 ? '完成本轮' : revealed ? `下一${unit}` : '跳过'}
            {session.index === session.ids.length - 1 ? <Check aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
          </button>
        </footer>
      </div>
    )
  }

  if (view === 'complete' && session) {
    const sessionBookmarks = session.ids.filter((id) => bookmarks.includes(id)).length
    return (
      <div className="app-shell completion-shell">
        <main className="completion-content">
          <CircleCheck className="completion-icon" aria-hidden="true" />
          <p className="eyebrow">本轮练习完成</p>
          <h1>{session.ids.length} {session.mode === 'sentences' ? '个句子' : '个词汇'}，已经过完一遍</h1>
          <p>{sessionBookmarks ? `其中 ${sessionBookmarks} 项仍标记为不熟，可以接着练。` : '没有保留不熟标记，可以换随机顺序再检查一遍。'}</p>
          <div className="completion-actions">
            <button className="primary-action" onClick={restartPractice}>
              <Play aria-hidden="true" />再练一轮
            </button>
            <button className="secondary-action" onClick={backHome}>返回首页</button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app-shell home-shell">
      <header className="home-header">
        <div className="brand-line"><Languages aria-hidden="true" /><span>SNTO · 铝模参观</span></div>
        <h1>现场口译训练</h1>
        <p>先中文，后英文。每句三版表达，从难到易。</p>
      </header>

      <main className="home-main">
        {session && (
          <button className="continue-button" onClick={() => startPractice(true)}>
            <span className="continue-icon"><Play aria-hidden="true" /></span>
            <span><strong>继续上次练习</strong><small>{session.mode === 'sentences' ? '句子翻译' : '关键词汇'} · 第 {session.index + 1} / {session.ids.length} {session.mode === 'sentences' ? '句' : '词'}</small></span>
            <ArrowRight aria-hidden="true" />
          </button>
        )}

        <div className="mode-tabs" role="tablist" aria-label="练习内容">
          <button role="tab" aria-selected={mode === 'sentences'} className={mode === 'sentences' ? 'active' : ''} onClick={() => setMode('sentences')}>
            <Languages aria-hidden="true" /><span>句子翻译</span><small>{sentences.length} 句</small>
          </button>
          <button role="tab" aria-selected={mode === 'vocabulary'} className={mode === 'vocabulary' ? 'active' : ''} onClick={() => setMode('vocabulary')}>
            <BookOpen aria-hidden="true" /><span>关键词汇</span><small>{vocabulary.length} 词</small>
          </button>
        </div>

        <section className="settings-section" aria-labelledby="order-heading">
          <h2 id="order-heading">练习顺序</h2>
          <div className="segmented-control">
            <button className={order === 'sequence' ? 'active' : ''} onClick={() => setOrder('sequence')} aria-pressed={order === 'sequence'}>
              <ListOrdered aria-hidden="true" />顺序练习
            </button>
            <button className={order === 'shuffle' ? 'active' : ''} onClick={() => setOrder('shuffle')} aria-pressed={order === 'shuffle'}>
              <Shuffle aria-hidden="true" />随机练习
            </button>
          </div>
        </section>

        {mode === 'sentences' && (
          <section className="settings-section" aria-labelledby="section-heading">
            <h2 id="section-heading">练习范围</h2>
            <div className="section-options">
              <button className={section === 'all' ? 'active' : ''} onClick={() => setSection('all')} aria-pressed={section === 'all'}>全部句子</button>
              {sections.map((item) => (
                <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => setSection(item.id)} aria-pressed={section === item.id}>{item.shortName}</button>
              ))}
            </div>
          </section>
        )}

        <section className="difficult-setting">
          <div><strong>只练不熟</strong><span>当前范围有 {availableItems.length} 项可练</span></div>
          <button className={`switch ${onlyDifficult ? 'active' : ''}`} role="switch" aria-checked={onlyDifficult} aria-label="只练不熟" onClick={() => setOnlyDifficult(!onlyDifficult)}>
            <span />
          </button>
        </section>

        <button className="primary-action start-button" onClick={() => startPractice()} disabled={!availableItems.length}>
          <Play aria-hidden="true" />{availableItems.length ? `开始${mode === 'sentences' ? '句子' : '词汇'}练习` : '当前范围还没有不熟标记'}
        </button>
      </main>

      <footer className="home-footer">进度与不熟标记保存在当前手机浏览器</footer>
    </div>
  )
}
