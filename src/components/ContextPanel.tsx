import { useRef, useState, type CSSProperties } from 'react'
import {
  findContemporaneous,
  formatYear,
  nextTrace,
  placeById,
  poemTranslations,
  poetById,
  prevTrace,
  tracesAtPlace,
  tracesByPoet,
  type Poem,
  type Trace,
} from '../data'

interface Props {
  trace: Trace
  onClose: () => void
  onSelectTrace: (id: string) => void
}

const sections = [
  { id: 'person', label: '此人' },
  { id: 'time', label: '此时' },
  { id: 'place', label: '此地' },
  { id: 'mood', label: '此境' },
] as const

function PoemCard({ item }: { item: Poem }) {
  const [showTranslation, setShowTranslation] = useState(false)
  const translation = poemTranslations[item.title]

  return (
    <article className="poem-card">
      <h4>{item.title}</h4>
      <div className="poem-lines">
        {item.lines.map((line, index) => <p key={index}>{line}</p>)}
      </div>
      {item.note && <p className="poem-note">{item.note}</p>}
      {translation && (
        <div className="poem-translation">
          <button
            className="translation-toggle"
            aria-expanded={showTranslation}
            onClick={() => setShowTranslation((current) => !current)}
          >
            {showTranslation ? '收起白话意译' : '查看白话意译'}
          </button>
          {showTranslation && <p className="translation-text">{translation}</p>}
        </div>
      )}
    </article>
  )
}

export default function ContextPanel({ trace, onClose, onSelectTrace }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string>('person')
  const poet = poetById.get(trace.poetId)!
  const place = placeById.get(trace.placeId)!
  const previous = prevTrace(trace)
  const next = nextTrace(trace)
  const links = findContemporaneous(trace)
  const samePlace = tracesAtPlace(trace.placeId).filter((item) => item.id !== trace.id).slice(0, 4)
  const journey = tracesByPoet.get(poet.id) ?? []

  const jump = (id: string) => {
    setActive(id)
    document.getElementById(`ctx-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside className="context-panel" style={{ '--accent': poet.color } as CSSProperties}>
      <header className="ctx-header">
        <div className="ctx-head-row">
          <div>
            <div className="ctx-kicker">交叉情境 · {poet.dynasty === '现代' ? '近现代' : `${poet.dynasty}代`}</div>
            <h2>{poet.name}<small>{poet.alias}</small></h2>
          </div>
          <button className="ctx-close" onClick={onClose} aria-label="关闭情境面板">×</button>
        </div>
        <div className="ctx-meta">
          <span>{formatYear(trace.year)}</span>
          <i />
          <span>{trace.stage}</span>
          <i />
          <span>{place.name} · {place.modern}</span>
        </div>
        <nav className="ctx-nav">
          {sections.map((section) => (
            <button
              key={section.id}
              className={active === section.id ? 'is-active' : ''}
              onClick={() => jump(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="ctx-body" ref={scrollRef}>
        <section id="ctx-person" className="ctx-section">
          <div className="ctx-section-title"><span>01</span> 此人</div>
          <p className="ctx-lead">{poet.epithet}</p>
          <p className="ctx-text">{poet.bio}</p>
          <div className="tag-row">
            {poet.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
          </div>
          <div className="journey-strip">
            <div className="journey-title">一生行迹 <small>{journey.length} 站</small></div>
            <div className="journey-dots">
              {journey.map((item) => (
                <button
                  key={item.id}
                  className={`journey-dot ${item.id === trace.id ? 'is-current' : ''}`}
                  style={{ '--dot': poet.color } as CSSProperties}
                  onClick={() => onSelectTrace(item.id)}
                  title={`${item.year} · ${placeById.get(item.placeId)?.name} · ${item.title}`}
                />
              ))}
            </div>
            <div className="journey-years"><span>{journey[0]?.year}</span><span>{journey[journey.length - 1]?.year}</span></div>
          </div>
        </section>

        <section id="ctx-time" className="ctx-section">
          <div className="ctx-section-title"><span>02</span> 此时</div>
          <h3 className="ctx-event-title">{trace.title}</h3>
          {trace.era && <div className="era-note">时代背景 · {trace.era}</div>}
          <p className="ctx-text">{trace.event}</p>
          <div className="before-after">
            <div className="ba-block">
              <div className="ba-label">此前</div>
              <p>{trace.before}</p>
            </div>
            <div className="ba-block">
              <div className="ba-label">此后</div>
              <p>{trace.after ?? (next ? `${next.event.slice(0, 54)}…` : '行迹在此终止。')}</p>
            </div>
          </div>
          <div className="stage-pill">人生阶段 · {trace.stage}</div>
        </section>

        <section id="ctx-place" className="ctx-section">
          <div className="ctx-section-title"><span>03</span> 此地</div>
          <div className="place-card">
            <div className="place-names">
              <div><small>古称</small><strong>{place.name}</strong></div>
              <span className="place-arrow">→</span>
              <div><small>今地</small><strong>{place.modern}</strong></div>
            </div>
            <div className="place-sub">
              <span>{place.region}</span>
              <span>{place.lat.toFixed(2)}°N　{place.lng.toFixed(2)}°E</span>
            </div>
            {place.note && <p className="place-note">{place.note}</p>}
          </div>

          {samePlace.length > 0 && (
            <div className="link-block">
              <div className="link-label">也在这里留下行迹</div>
              {samePlace.map((item) => (
                <button key={item.id} className="link-row" onClick={() => onSelectTrace(item.id)}>
                  <span className="link-dot" style={{ background: poetById.get(item.poetId)?.color }} />
                  <span><strong>{poetById.get(item.poetId)?.name}</strong> · {item.year} · {item.title}</span>
                </button>
              ))}
            </div>
          )}

          {links.length > 0 && (
            <div className="link-block">
              <div className="link-label">同时代 · 同一片区域</div>
              {links.map((link) => (
                <button key={link.trace.id} className="link-row" onClick={() => onSelectTrace(link.trace.id)}>
                  <span className="link-dot" style={{ background: link.poet.color }} />
                  <span>
                    <strong>{link.poet.name}</strong>
                    <em className="relation">{link.relation}</em>
                    · {link.trace.year} · {placeById.get(link.trace.placeId)?.name}
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        <section id="ctx-mood" className="ctx-section">
          <div className="ctx-section-title"><span>04</span> 此境</div>
          <p className="mood-text">「{trace.mood}」</p>
          <div className="tag-row">
            {trace.moodTags.map((tag) => <span key={tag} className="tag mood-tag">{tag}</span>)}
          </div>
          {trace.poems.length > 0 ? (
            <div className="poem-list">
              {trace.poems.map((poemItem) => <PoemCard key={poemItem.title} item={poemItem} />)}
            </div>
          ) : (
            <p className="ctx-text">此站未见可确证系年的作品，行迹本身即是注脚。</p>
          )}
        </section>
      </div>

      <footer className="ctx-footer">
        <button disabled={!previous} onClick={() => previous && onSelectTrace(previous.id)}>
          ← 上一站
        </button>
        <span>{journey.findIndex((item) => item.id === trace.id) + 1} / {journey.length}</span>
        <button disabled={!next} onClick={() => next && onSelectTrace(next.id)}>
          下一站 →
        </button>
      </footer>
    </aside>
  )
}
