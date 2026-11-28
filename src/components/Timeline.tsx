import type { CSSProperties } from 'react'
import { YEAR_MAX, YEAR_MIN } from '../data'

interface Props {
  year: number
  onYear: (year: number) => void
  playing: boolean
  onPlaying: (playing: boolean) => void
  speed: number
  onSpeed: (speed: number) => void
}

const anchors = [
  { year: 755, label: '安史之乱' },
  { year: 805, label: '永贞革新' },
  { year: 907, label: '唐亡' },
  { year: 960, label: '宋立' },
  { year: 1079, label: '乌台诗案' },
  { year: 1127, label: '靖康之变' },
  { year: 1161, label: '隆兴和议前' },
]

function dynastyOf(year: number) {
  if (year < 618) return '隋末'
  if (year < 907) return '唐'
  if (year < 960) return '五代'
  return '宋'
}

export default function Timeline({ year, onYear, playing, onPlaying, speed, onSpeed }: Props) {
  const span = YEAR_MAX - YEAR_MIN
  const percent = ((year - YEAR_MIN) / span) * 100

  return (
    <div className="timeline">
      <div className="timeline-main">
        <button
          className={`play-btn ${playing ? 'is-playing' : ''}`}
          onClick={() => onPlaying(!playing)}
          aria-label={playing ? '暂停时间流动' : '播放时间流动'}
          title={playing ? '暂停' : '让时间流动'}
        >
          {playing ? (
            <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" /></svg>
          )}
        </button>

        <div className="timeline-track">
          <div className="timeline-labels">
            <span className="timeline-year">{year} <small>年</small></span>
            <span className="timeline-dynasty">{dynastyOf(year)}</span>
          </div>
          <div className="range-wrap">
            <div className="range-fill" style={{ width: `${percent}%` }} />
            <input
              type="range"
              min={YEAR_MIN}
              max={YEAR_MAX}
              value={year}
              onChange={(event) => onYear(Number(event.target.value))}
              aria-label="选择年份"
              style={{ '--fill': `${percent}%` } as CSSProperties}
            />
            <div className="range-anchors">
              {anchors.map((anchor) => (
                <button
                  key={anchor.year}
                  className={`anchor ${year === anchor.year ? 'is-active' : ''}`}
                  style={{ left: `${((anchor.year - YEAR_MIN) / span) * 100}%` }}
                  onClick={() => onYear(anchor.year)}
                  title={`${anchor.year} · ${anchor.label}`}
                >
                  <span className="anchor-dot" />
                  <span className="anchor-label">{anchor.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="timeline-ticks">
            <span>{YEAR_MIN}</span>
            <span>唐 · 618—907</span>
            <span>宋 · 960—1279</span>
            <span>{YEAR_MAX}</span>
          </div>
        </div>

        <div className="speed-control" title="时间流速">
          {[1, 2, 4].map((item) => (
            <button
              key={item}
              className={speed === item ? 'is-active' : ''}
              onClick={() => onSpeed(item)}
            >
              {item}×
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
