import { places, poets, tracesByPoet, type Dynasty } from '../data'

interface Props {
  search: string
  onSearch: (value: string) => void
  dynasty: Dynasty | 'all'
  onDynasty: (value: Dynasty | 'all') => void
  region: string
  onRegion: (value: string) => void
  selectedPoetId: string | null
  onSelectPoet: (id: string | null) => void
  open: boolean
}

const regions = Array.from(new Set(places.map((place) => place.region)))

export default function Sidebar({
  search,
  onSearch,
  dynasty,
  onDynasty,
  region,
  onRegion,
  selectedPoetId,
  onSelectPoet,
  open,
}: Props) {
  const query = search.trim().toLowerCase()
  const filtered = poets.filter((poet) => {
    if (dynasty !== 'all' && poet.dynasty !== dynasty) return false
    const hasRegion =
      region === 'all' ||
      (tracesByPoet.get(poet.id) ?? []).some((trace) => {
        const place = places.find((item) => item.id === trace.placeId)
        return place?.region === region
      })
    if (!hasRegion) return false
    if (!query) return true
    return (
      poet.name.includes(query) ||
      poet.alias.toLowerCase().includes(query) ||
      poet.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      poet.bio.toLowerCase().includes(query)
    )
  })

  return (
    <aside className={`sidebar ${open ? 'is-open' : ''}`}>
      <div className="sidebar-head">
        <div className="section-kicker">寻人</div>
        <div className="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3a7 7 0 105.2 11.7l4.6 4.6 1.4-1.4-4.6-4.6A7 7 0 0010 3zm0 2a5 5 0 110 10 5 5 0 010-10z" /></svg>
          <input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="搜诗人、字号、关键词"
            aria-label="搜索诗人"
          />
          {search && <button className="clear-search" onClick={() => onSearch('')} aria-label="清空搜索">×</button>}
        </div>

        <div className="filter-row">
          {(['all', '唐', '宋', '明', '现代'] as const).map((item) => (
            <button
              key={item}
              className={`chip ${dynasty === item ? 'is-active' : ''}`}
              onClick={() => onDynasty(item)}
            >
              {item === 'all' ? '全部' : item}
            </button>
          ))}
          <select value={region} onChange={(event) => onRegion(event.target.value)} aria-label="按地域筛选">
            <option value="all">所有地域</option>
            {regions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className="poet-list">
        <button
          className={`poet-row all-poets ${selectedPoetId === null ? 'is-active' : ''}`}
          onClick={() => onSelectPoet(null)}
        >
          <span className="poet-mark all-mark">◎</span>
          <span className="poet-meta">
            <strong>所有诗人</strong>
            <small>在地图上同时看见所有人</small>
          </span>
          <span className="poet-count">{poets.length}</span>
        </button>

        {filtered.map((poet) => {
          const count = tracesByPoet.get(poet.id)?.length ?? 0
          return (
            <button
              key={poet.id}
              className={`poet-row ${selectedPoetId === poet.id ? 'is-active' : ''}`}
              onClick={() => onSelectPoet(poet.id)}
              title={poet.epithet}
            >
              <span className="poet-mark" style={{ background: poet.color }}>{poet.name[0]}</span>
              <span className="poet-meta">
                <strong>{poet.name} <i>{poet.dynasty}</i></strong>
                <small>{poet.birthYear}—{poet.deathYear} · {poet.epithet}</small>
              </span>
              <span className="poet-count">{count}</span>
            </button>
          )
        })}
        {filtered.length === 0 && <div className="empty-list">没有符合条件的诗人</div>}
      </div>

      <div className="sidebar-foot">
        <div className="legend-title">图例</div>
        <div className="legend-row"><span className="legend-dot" /> 行迹落点（按年份累积）</div>
        <div className="legend-row"><span className="legend-line" /> 流动的行迹线</div>
        <p className="data-note">古今地名以历史治所今址为准，行迹年份取可考证的创作或仕宦节点。</p>
      </div>
    </aside>
  )
}
