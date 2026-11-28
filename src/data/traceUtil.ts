import type { Poem, Trace } from '../types'

export const poem = (title: string, lines: string[], note?: string): Poem => ({ title, lines, note })

/** 紧凑构造一条行迹记录 */
export const t = (
  poetId: string,
  year: number,
  placeId: string,
  title: string,
  event: string,
  before: string,
  mood: string,
  moodTags: string[],
  poems: Poem[],
  stage: string,
  extra?: { after?: string; era?: string },
): Trace => ({
  id: `${poetId}-${year}-${placeId}`,
  poetId,
  year,
  placeId,
  title,
  event,
  before,
  mood,
  moodTags,
  poems,
  stage,
  after: extra?.after,
  era: extra?.era,
})
