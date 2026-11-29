import type { CSSProperties } from 'react'
import type { Dynasty } from '../data'

interface Props {
  year: number
  onYear: (year: number) => void
  playing: boolean
  onPlaying: (playing: boolean) => void
  speed: number
  onSpeed: (speed: number) => void
  minYear: number
  maxYear: number
  era: Dynasty | 'all'
  onEra: (era: Dynasty | 'all') => void
  eraLabel: string
  anchors: { year: number; label: string }[]
}

const eras: { value: Dynasty | 'all'; label: string }[] = [
  { value: '唐', label: '唐' },
  { value: '宋', label: '宋' },
  { value: '明', label: '明' },
  { value: '现代', label: '现代' },
  { value: 'all', label: '全时段' },
]

export default function Timeline({
  year,
  onYear,
  playing,
  onPlaying,
  speed,
  onSpeed,
  minYear,
  maxYear,
  era,
  onEra,
  eraLabel,
  anchors,
}: Props) {
  const span = maxYear - minYear
  const percent = Math.max(0, Math.min(100, ((year - minYear) / span) * 100))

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
            <span className="timeline-dynasty">{eraLabel}</span>
            <div className="era-tabs">
              {eras.map((item) => (
                <button
                  key={item.value}
                  className={era === item.value ? 'is-active' : ''}
                  onClick={() => onEra(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="range-wrap">
            <div className="range-fill" style={{ width: `${percent}%` }} />
            <input
              type="range"
              min={minYear}
              max={maxYear}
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
                  style={{ left: `${((anchor.year - minYear) / span) * 100}%` }}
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
            <span>{minYear}</span>
            <span>拖动时间，观察行迹如何生长</span>
            <span>{maxYear}</span>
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
