import { PLACE_COUNT, POEM_COUNT, TRACE_COUNT, poets } from '../data'

interface Props {
  tourActive: boolean
  onTour: () => void
  onExitTour: () => void
  showLines: boolean
  onToggleLines: () => void
  showLabels: boolean
  onToggleLabels: () => void
  onInfo: () => void
  onToggleSidebar: () => void
  visibleCount: number
}

export default function TopBar({
  tourActive,
  onTour,
  onExitTour,
  showLines,
  onToggleLines,
  showLabels,
  onToggleLabels,
  onInfo,
  onToggleSidebar,
  visibleCount,
}: Props) {
  return (
    <header className="topbar">
      <div className="brand-block">
        <button className="mobile-menu" onClick={onToggleSidebar} aria-label="展开诗人列表">☰</button>
        <div className="seal">诗<br />地</div>
        <div className="brand-text">
          <h1>诗词地志</h1>
          <p>以时空漫游，替代列表浏览</p>
        </div>
      </div>

      <div className="top-stats">
        <div><strong>{poets.length}</strong><span>位诗人</span></div>
        <i />
        <div><strong>{TRACE_COUNT}</strong><span>处行迹</span></div>
        <i />
        <div><strong>{PLACE_COUNT}</strong><span>个古今地名</span></div>
        <i />
        <div><strong>{POEM_COUNT}</strong><span>首作品</span></div>
        <i />
        <div className="live-stat"><strong>{visibleCount}</strong><span>此刻可见</span></div>
      </div>

      <div className="top-actions">
        <button className={`icon-action ${showLines ? 'is-on' : ''}`} onClick={onToggleLines} title="显示或隐藏行迹线">
          <svg viewBox="0 0 24 24"><path d="M3 17c4-8 7 4 11-4s5 2 7-3" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <button className={`icon-action ${showLabels ? 'is-on' : ''}`} onClick={onToggleLabels} title="显示或隐藏地名">
          <svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h11M4 18h7" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </button>
        <button className="icon-action" onClick={onInfo} title="关于这个项目">?</button>
        {tourActive ? (
          <button className="tour-btn is-active" onClick={onExitTour}>退出漫游 ×</button>
        ) : (
          <button className="tour-btn" onClick={onTour}>
            <span className="tour-icon">✦</span> 开始漫游
          </button>
        )}
      </div>
    </header>
  )
}
