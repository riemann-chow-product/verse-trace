# 诗迹 · Shiji

**Time-travel through poetry.**

[简体中文](./README.zh-CN.md)

诗迹 is an explorable poetic geography prototype. Instead of opening a list organized by dynasty, author, or genre, you start from a map: poet trajectories flow across historical terrain, and every stop unfolds into a four-dimensional context — **the person, the moment, the place, and the mood**.

> The name on the seal is 诗迹 ("poetic traces"). The former name 诗词地志 is no longer used.

## Features

- **Map as the main entry point** — a full-screen Leaflet map with animated trajectory lines; no separate "map tab".
- **Era-aware timeline** — switch between Tang, Song, Ming, Modern, and All periods; drag the slider, play at 1×/2×/4×, and jump to historical anchors such as the An Lushan Rebellion, Jingkang Incident, Long March, and the fall of Ming.
- **Four-dimensional context panel** — 此人 / 此时 / 此地 / 此境 links a stop to the poet's life, the event, the place's ancient–modern name correspondence, contemporary poets in the same region, and the works written there.
- **Poems with vernacular translations** — 140 curated works, each with a directly displayed plain-language translation beneath the original text.
- **Guided tour** — 36 curated stops across all eras, with pause/resume controls so you can stop and read a poem without losing your place.
- **Filtering** — search poets, filter by dynasty and region, toggle trajectory lines and place labels.
- **No API key required** — Esri World Shaded Relief tiles with a parchment-style CSS filter replace the original CARTO tiles, which required an API key.

## Current dataset

| Item | Count |
| --- | ---: |
| Poets | 43 |
| Trace nodes | 301 |
| Places used by traces | 110 |
| Poems with vernacular translations | 140 |

Covered poets include Tang and Song figures (Wang Bo, Li Bai, Du Fu, Wang Wei, Su Shi, Li Qingzhao, Lu You, Xin Qiji, Yang Wanli, Wen Tianxiang, …), Ming figures (Xie Jin, Gao Qi, Yu Qian, Wang Yangming, Tang Yin, Yang Shen, Xu Wei, Xia Wanchun), and modern figures (Mao Zedong, Lu Xun, Guo Moruo, Xu Zhimo, Ai Qing, Dai Wangshu). Mao Zedong's nodes include Changsha, Jinggangshan, Huichang, Zunyi, Loushanguan, Liupanshan, Minshan, Yan'an, Chongqing, Wuhan, Lushan, and a 1965 return to Jinggangshan.

The dataset is curated for exploration. Historical locations are approximate, and the vernacular translations are reading aids rather than scholarly annotations.

## Quick start

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:5173/>.

Production build and local preview:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── App.tsx                  # application state, tour logic, era switching
├── types.ts                 # Place / Poet / Trace / Poem models
├── components/
│   ├── TopBar.tsx           # brand, stats, tour entry
│   ├── Sidebar.tsx          # poet search and dynasty/region filters
│   ├── MapCanvas.tsx        # Leaflet map, trajectories, place markers
│   ├── Timeline.tsx         # era tabs, slider, playback, anchors
│   └── ContextPanel.tsx     # four-dimensional context, poems, translations
├── data/
│   ├── places.ts            # ancient–modern place registry
│   ├── poets.ts             # poet biographies
│   ├── traces/
│   │   ├── tang-open.ts
│   │   ├── tang-middle.ts
│   │   ├── tang-late.ts
│   │   ├── song.ts
│   │   ├── ming.ts
│   │   └── modern.ts
│   ├── translations.ts      # poem title → plain-language translation
│   ├── traceUtil.ts         # t() / poem() constructors
│   └── index.ts             # derived indexes, era ranges, anchors
└── styles.css
```

## Adding a stop

1. Add the place in `src/data/places.ts` if it is not there yet, using a unique `p('id', '古称', '今地', lat, lng, region, note)` id.
2. Add a trace in the appropriate `src/data/traces/*.ts` file with the `t()` helper, passing the poet id, year, place id, event, before/after context, mood, mood tags, poems, and stage.
3. Add an entry in `src/data/translations.ts` keyed by the **exact** poem title passed to `poem()`.
4. Optionally add the trace id to `curatedTour` in `src/App.tsx`.

Trace ids are generated as `${poetId}-${year}-${placeId}`, so keep that combination unique.

## Tech stack

React 18 · TypeScript · Vite 6 · Leaflet 1.9 · Esri World Shaded Relief tiles. No backend; all data lives in local TypeScript modules.

## License

[MIT](./LICENSE) © 2026 riemann-chow-product
