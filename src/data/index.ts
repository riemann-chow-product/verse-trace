import type { Dynasty, Poet, Trace } from '../types'
import { placeById } from './places'
import { poetById, poets } from './poets'
import { tangLateTraces } from './traces/tang-late'
import { tangMiddleTraces } from './traces/tang-middle'
import { tangOpenTraces } from './traces/tang-open'
import { songTraces } from './traces/song'
import { mingTraces } from './traces/ming'
import { modernTraces } from './traces/modern'

export { placeById, places } from './places'
export { poetById, poets } from './poets'
export { poemTranslations } from './translations'
export type { Dynasty, Place, Poet, Poem, Trace } from '../types'

export const traces: Trace[] = [
  ...tangOpenTraces,
  ...tangMiddleTraces,
  ...tangLateTraces,
  ...songTraces,
  ...mingTraces,
  ...modernTraces,
].sort((a, b) => a.year - b.year)

export const traceById = new Map(traces.map((trace) => [trace.id, trace]))

export const tracesByPoet = new Map<string, Trace[]>(
  poets.map((poet) => [
    poet.id,
    traces.filter((trace) => trace.poetId === poet.id).sort((a, b) => a.year - b.year),
  ]),
)

export const TRACE_COUNT = traces.length
export const PLACE_COUNT = new Set(traces.map((trace) => trace.placeId)).size
export const POEM_COUNT = traces.reduce((sum, trace) => sum + trace.poems.length, 0)
export const YEAR_MIN = Math.min(...traces.map((trace) => trace.year))
export const YEAR_MAX = Math.max(...traces.map((trace) => trace.year))

/** 分时代时间轴：避免将唐宋与现代压缩到同一条刻度上 */
export interface EraRange {
  min: number
  max: number
  defaultYear: number
  label: string
}

export const ERA_RANGES: Record<Dynasty | 'all', EraRange> = {
  唐: { min: 680, max: 820, defaultYear: 755, label: '唐' },
  宋: { min: 960, max: 1300, defaultYear: 1082, label: '宋' },
  明: { min: 1350, max: 1650, defaultYear: 1500, label: '明' },
  现代: { min: 1880, max: 2000, defaultYear: 1936, label: '近现代' },
  all: { min: 680, max: 2000, defaultYear: 755, label: '全时段' },
}

export const ERA_ANCHORS: Record<Dynasty | 'all', { year: number; label: string }[]> = {
  唐: [
    { year: 726, label: '出蜀' },
    { year: 755, label: '安史之乱' },
    { year: 805, label: '永贞革新' },
  ],
  宋: [
    { year: 960, label: '宋立' },
    { year: 1079, label: '乌台诗案' },
    { year: 1127, label: '靖康之变' },
    { year: 1161, label: '隆兴和议前' },
    { year: 1279, label: '宋亡' },
  ],
  明: [
    { year: 1368, label: '明立' },
    { year: 1449, label: '土木之变' },
    { year: 1506, label: '龙场悟道' },
    { year: 1644, label: '明亡' },
  ],
  现代: [
    { year: 1893, label: '毛泽东生' },
    { year: 1919, label: '五四' },
    { year: 1927, label: '井冈山' },
    { year: 1934, label: '长征' },
    { year: 1937, label: '抗战' },
    { year: 1949, label: '建国' },
    { year: 1976, label: '毛泽东卒' },
  ],
  all: [
    { year: 755, label: '安史之乱' },
    { year: 1127, label: '靖康之变' },
    { year: 1279, label: '宋亡' },
    { year: 1506, label: '龙场悟道' },
    { year: 1937, label: '抗战' },
  ],
}

/** 开发期数据自检：确保每条行迹都能找到诗人与地点 */
if (import.meta.env.DEV) {
  for (const trace of traces) {
    if (!poetById.has(trace.poetId)) console.warn('[verse-trace] 未知诗人', trace.id)
    if (!placeById.has(trace.placeId)) console.warn('[verse-trace] 未知地点', trace.id, trace.placeId)
  }
}

export interface LinkedTrace {
  poet: Poet
  trace: Trace
  relation: '同地' | '同域' | '同时' | '同城'
}

/** 找同时代、同区域的诗人行迹：四维联动的核心 */
export function findContemporaneous(trace: Trace, yearWindow = 12): LinkedTrace[] {
  const place = placeById.get(trace.placeId)
  if (!place) return []
  return traces
    .filter((other) => other.id !== trace.id && other.poetId !== trace.poetId)
    .filter((other) => Math.abs(other.year - trace.year) <= yearWindow)
    .map((other) => {
      const otherPlace = placeById.get(other.placeId)
      let relation: LinkedTrace['relation'] = '同时'
      if (other.placeId === trace.placeId) relation = '同地'
      else if (otherPlace?.region === place.region) relation = '同城'
      else if (otherPlace && isNearby(place, otherPlace)) relation = '同域'
      return { poet: poetById.get(other.poetId)!, trace: other, relation }
    })
    .filter((item) => item.poet)
    .sort((a, b) => {
      const order = { 同地: 0, 同城: 1, 同域: 2, 同时: 3 }
      return order[a.relation] - order[b.relation] || Math.abs(a.trace.year - trace.year) - Math.abs(b.trace.year - trace.year)
    })
    .slice(0, 8)
}

/** 粗略邻近判断：经度 3 度、纬度 2.5 度以内视为同一文化地理圈 */
function isNearby(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  return Math.abs(a.lng - b.lng) < 3 && Math.abs(a.lat - b.lat) < 2.5
}

export function prevTrace(trace: Trace): Trace | undefined {
  const list = tracesByPoet.get(trace.poetId) ?? []
  const index = list.findIndex((item) => item.id === trace.id)
  return index > 0 ? list[index - 1] : undefined
}

export function nextTrace(trace: Trace): Trace | undefined {
  const list = tracesByPoet.get(trace.poetId) ?? []
  const index = list.findIndex((item) => item.id === trace.id)
  return index >= 0 && index < list.length - 1 ? list[index + 1] : undefined
}

export function tracesAtPlace(placeId: string): Trace[] {
  return traces.filter((trace) => trace.placeId === placeId)
}

/** 按地点聚合可见行迹，用于地图标记去重 */
export function groupByPlace(list: Trace[]): Map<string, Trace[]> {
  const groups = new Map<string, Trace[]>()
  for (const trace of list) {
    const group = groups.get(trace.placeId) ?? []
    group.push(trace)
    groups.set(trace.placeId, group)
  }
  return groups
}

export function formatYear(year: number): string {
  return year < 0 ? `公元前${Math.abs(year)}年` : `${year}年`
}
