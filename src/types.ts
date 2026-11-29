/** 数据模型：地点—行迹—作品—心境 四维联动 */

export type Dynasty = '唐' | '宋' | '明' | '现代'

export interface Place {
  id: string
  /** 古称 */
  name: string
  /** 今地 */
  modern: string
  lat: number
  lng: number
  /** 文化地理分区 */
  region: string
  /** 古今地名对照说明 */
  note?: string
}

export interface Poem {
  title: string
  lines: string[]
  note?: string
}

export interface Trace {
  id: string
  poetId: string
  year: number
  placeId: string
  /** 事件小标题 */
  title: string
  /** 此地发生了什么 */
  event: string
  /** 抵达此地之前经历了什么 */
  before: string
  /** 此后去向 */
  after?: string
  /** 人生阶段 */
  stage: string
  /** 当时的心境 */
  mood: string
  /** 心境关键词 */
  moodTags: string[]
  /** 在此地或此时写下的作品 */
  poems: Poem[]
  /** 时代背景 */
  era?: string
}

export interface Poet {
  id: string
  name: string
  /** 字 / 号 */
  alias: string
  dynasty: Dynasty
  birthYear: number
  deathYear: number
  /** 籍贯地点 id */
  homePlaceId: string
  /** 行迹主色 */
  color: string
  /** 一句话定语 */
  epithet: string
  bio: string
  tags: string[]
}

export interface ContemporaneousLink {
  poetId: string
  traceId: string
  /** 与当前点的关系 */
  relation: string
}
