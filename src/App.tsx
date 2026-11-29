import { useEffect, useMemo, useState } from 'react'
import ContextPanel from './components/ContextPanel'
import MapCanvas from './components/MapCanvas'
import Sidebar from './components/Sidebar'
import Timeline from './components/Timeline'
import TopBar from './components/TopBar'
import {
  ERA_ANCHORS,
  ERA_RANGES,
  TRACE_COUNT,
  placeById,
  poetById,
  poets,
  traceById,
  tracesByPoet,
  type Dynasty,
} from './data'

interface TourState {
  ids: string[]
  index: number
  paused: boolean
}

const curatedTour = [
  'wangbo-675-nanchang',
  'libai-701-mianzhou',
  'libai-742-changan',
  'libai-759-kuiizhou',
  'dufu-756-fuzhou',
  'dufu-760-yizhou',
  'liuzongyuan-805-yongzhou',
  'baijuyi-815-jiujiang',
  'sushi-1079-huzhou',
  'sushi-1082-huangzhou',
  'sushi-1097-danzhou',
  'liqingzhao-1127-kaifeng',
  'luyou-1172-hanzhong',
  'xinqiji-1174-jiankang',
  'yangwanli-1187-linan',
  'wentianxiang-1279-lingdingyang',
  'wentianxiang-1281-beijing',
  'xiejin-1408-jiankang',
  'gaoqi-1368-jiankang',
  'yuqian-1449-beijing',
  'wangyangming-1506-longchang',
  'tangyin-1505-gusu',
  'yangshen-1559-yongchang',
  'xiawanchun-1647-jiankang',
  'maozedong-1910-shaoshan',
  'maozedong-1925-changsha',
  'maozedong-1929-shanghang',
  'maozedong-1934-huichang',
  'maozedong-1935-zunyi',
  'maozedong-1935-loushanguan',
  'maozedong-1935-minshan',
  'maozedong-1936-yanan',
  'maozedong-1961-guangzhou',
  'maozedong-1965-jinggangshan',
  'luxun-1932-shanghai',
  'xuzhim-1928-cambridge',
]

export default function App() {
  const [year, setYear] = useState(755)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [selectedPoetId, setSelectedPoetId] = useState<string | null>(null)
  const [selectedTraceId, setSelectedTraceId] = useState<string | null>(null)
  const [dynasty, setDynasty] = useState<Dynasty | 'all'>('唐')
  const [region, setRegion] = useState('all')
  const [search, setSearch] = useState('')
  const [showLines, setShowLines] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [tour, setTour] = useState<TourState | null>(null)
  const [infoOpen, setInfoOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const eraRange = ERA_RANGES[dynasty]

  const changeEra = (next: Dynasty | 'all') => {
    setDynasty(next)
    setYear(ERA_RANGES[next].defaultYear)
    setSelectedPoetId(null)
    setSelectedTraceId(null)
    setTour(null)
    setPlaying(false)
  }

  const visiblePoetIds = useMemo(() => {
    const query = search.trim().toLowerCase()
    return new Set(
      poets
        .filter((poet) => {
          if (dynasty !== 'all' && poet.dynasty !== dynasty) return false
          if (region !== 'all') {
            const inRegion = (tracesByPoet.get(poet.id) ?? []).some((trace) =>
              placeById.get(trace.placeId)?.region === region,
            )
            if (!inRegion) return false
          }
          if (!query) return true
          return (
            poet.name.includes(query) ||
            poet.alias.toLowerCase().includes(query) ||
            poet.tags.some((tag) => tag.toLowerCase().includes(query)) ||
            poet.bio.toLowerCase().includes(query)
          )
        })
        .map((poet) => poet.id),
    )
  }, [dynasty, region, search])

  const filteredTraces = useMemo(
    () =>
      selectedPoetId
        ? (tracesByPoet.get(selectedPoetId) ?? []).filter((trace) => visiblePoetIds.has(trace.poetId))
        : Array.from(tracesByPoet.values())
            .flat()
            .filter((trace) => visiblePoetIds.has(trace.poetId)),
    [selectedPoetId, visiblePoetIds],
  )

  const visibleTraces = useMemo(
    () => filteredTraces.filter((trace) => trace.year <= year),
    [filteredTraces, year],
  )

  const selectedTrace = selectedTraceId ? traceById.get(selectedTraceId) : undefined

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setYear((current) => (current >= eraRange.max ? eraRange.min : current + 1))
    }, 720 / speed)
    return () => window.clearInterval(timer)
  }, [playing, speed, eraRange.min, eraRange.max])

  useEffect(() => {
    if (!tour || tour.paused) return
    const trace = traceById.get(tour.ids[tour.index])
    if (trace) {
      setYear(trace.year)
      setSelectedTraceId(trace.id)
      setSelectedPoetId(trace.poetId)
      setSidebarOpen(false)
    }
    const timer = window.setTimeout(() => {
      if (tour.index >= tour.ids.length - 1) {
        setPlaying(false)
        setTour(null)
      } else {
        setTour({ ...tour, index: tour.index + 1, paused: false })
      }
    }, 3200)
    return () => window.clearTimeout(timer)
  }, [tour])

  const selectTrace = (id: string) => {
    const trace = traceById.get(id)
    if (!trace) return
    setSelectedTraceId(id)
    if (trace.year > year) setYear(trace.year)
  }

  const selectPoet = (id: string | null) => {
    setSelectedPoetId(id)
    setSelectedTraceId(null)
    setTour(null)
    setDynasty(id ? poetById.get(id)?.dynasty ?? 'all' : 'all')
    setRegion('all')
    setSearch('')
    if (id) {
      const list = tracesByPoet.get(id) ?? []
      if (list.length && list[0].year > year) setYear(list[0].year)
    } else {
      setYear(ERA_RANGES.all.defaultYear)
    }
    setSidebarOpen(false)
  }

  const startTour = () => {
    const ids = (selectedPoetId ? (tracesByPoet.get(selectedPoetId) ?? []).map((trace) => trace.id) : curatedTour)
      .filter((id) => traceById.has(id))
    if (!ids.length) return
    setPlaying(false)
    setDynasty(selectedPoetId ? poetById.get(selectedPoetId)?.dynasty ?? 'all' : 'all')
    setTour({ ids, index: 0, paused: false })
  }

  const tourTrace = tour ? traceById.get(tour.ids[tour.index]) : undefined

  return (
    <div className="app">
      <TopBar
        tourActive={Boolean(tour)}
        onTour={startTour}
        onExitTour={() => setTour(null)}
        showLines={showLines}
        onToggleLines={() => setShowLines((value) => !value)}
        showLabels={showLabels}
        onToggleLabels={() => setShowLabels((value) => !value)}
        onInfo={() => setInfoOpen(true)}
        onToggleSidebar={() => setSidebarOpen((value) => !value)}
        visibleCount={visibleTraces.length}
      />

      <div className="workspace">
        <Sidebar
          search={search}
          onSearch={setSearch}
          dynasty={dynasty}
          onDynasty={changeEra}
          region={region}
          onRegion={setRegion}
          selectedPoetId={selectedPoetId}
          onSelectPoet={selectPoet}
          open={sidebarOpen}
        />

        <main className="stage">
          <MapCanvas
            traces={filteredTraces}
            year={year}
            selectedPoetId={selectedPoetId}
            selectedTraceId={selectedTraceId}
            showLines={showLines}
            showLabels={showLabels}
            onSelect={selectTrace}
          />

          <div className="map-hint">
            <span className="hint-icon">◈</span>
            拖动地图 · 滚轮缩放 · 点击坐标进入情境
          </div>

          {selectedTrace && (
            <div className="stage-dim" onClick={() => setSelectedTraceId(null)} />
          )}

          {selectedTrace && (
            <ContextPanel trace={selectedTrace} onClose={() => setSelectedTraceId(null)} onSelectTrace={selectTrace} />
          )}

          {tourTrace && (
            <div className="tour-caption">
              <div className="tour-caption-top">
                <span>{tour!.paused ? '已暂停' : '漫游中'}</span>
                <span>{tour!.index + 1} / {tour!.ids.length}</span>
                <div className="tour-actions">
                  <button
                    onClick={() => setTour((current) => current ? { ...current, paused: !current.paused } : current)}
                    aria-label={tour!.paused ? '继续漫游' : '暂停漫游'}
                    title={tour!.paused ? '继续漫游' : '暂停漫游'}
                  >
                    {tour!.paused ? '继续' : '暂停'}
                  </button>
                  <button onClick={() => setTour(null)} aria-label="退出漫游" title="退出漫游">×</button>
                </div>
              </div>
              <strong>{tourTrace.title}</strong>
              <small>
                {poetById.get(tourTrace.poetId)?.name} · {tourTrace.year} · {placeById.get(tourTrace.placeId)?.name}
              </small>
              <div className="tour-progress">
                <span style={{ width: `${((tour!.index + 1) / tour!.ids.length) * 100}%` }} />
              </div>
            </div>
          )}

          <Timeline
            year={year}
            onYear={(value) => {
              setYear(value)
              if (tour) setTour(null)
            }}
            playing={playing}
            onPlaying={(value) => {
              setPlaying(value)
              if (value) setTour(null)
            }}
            speed={speed}
            onSpeed={setSpeed}
            minYear={eraRange.min}
            maxYear={eraRange.max}
            era={dynasty}
            onEra={changeEra}
            eraLabel={eraRange.label}
            anchors={ERA_ANCHORS[dynasty]}
          />
        </main>
      </div>

      {infoOpen && (
        <div className="modal-backdrop" onClick={() => setInfoOpen(false)}>
          <div className="info-modal" onClick={(event) => event.stopPropagation()}>
            <button className="ctx-close" onClick={() => setInfoOpen(false)} aria-label="关闭">×</button>
            <div className="seal small">诗<br />地</div>
            <h2>这不是一份诗词目录</h2>
            <p className="info-lead">诗词写在具体的地点、具体的旅途、具体的人生阶段里。诗迹把地图作为入口，让你沿着行迹重新进入作品发生的现场。</p>
            <div className="info-grid">
              <div><span>此人</span><p>谁在这里？他的身份、经历与一生行迹。</p></div>
              <div><span>此时</span><p>哪一年？此前发生了什么，此后又去向何处。</p></div>
              <div><span>此地</span><p>古称何地、今在何处，还有谁在同一片区域活动。</p></div>
              <div><span>此境</span><p>心境关键词，以及在此地写下的作品。</p></div>
            </div>
            <p className="info-note">当前原型收录 {poets.length} 位诗人（唐、宋、明、近现代）、{TRACE_COUNT} 条行迹。年份取可考证的创作、仕宦或贬谪节点；古今地名以历史治所今址为准。数据可继续扩展至更多诗人与更细的行迹点。</p>
            <button className="info-cta" onClick={() => setInfoOpen(false)}>进入地图</button>
          </div>
        </div>
      )}
    </div>
  )
}
