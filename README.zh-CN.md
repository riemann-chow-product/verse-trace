# 诗迹 · Shiji

**以时空漫游，重访诗词现场。**

[English](./README.md) · 简体中文

诗迹是一个可探索的诗意地理原型。打开网站，你看到的不是按朝代、作者、体裁排列的列表，而是一张地图：诗人的行迹在历史地形上流动；点击任何一个坐标，进入「此人、此时、此地、此境」的交叉情境。

> 印章上的名字是「诗迹」。旧名「诗词地志」已不再使用。

## 功能

- **地图即主入口**——全屏 Leaflet 地图与流动行迹线，不再把地图做成附属标签页。
- **分时代时间轴**——唐 / 宋 / 明 / 现代 / 全时段切换；可拖动、以 1×/2×/4× 播放，并跳转到安史之乱、靖康之变、龙场悟道、长征、明亡等历史锚点。
- **四维情境面板**——此人 / 此时 / 此地 / 此境，联动诗人前后经历、事件、古今地名对照、同区域同时代诗人与当地作品。
- **作品与白话译文**——收录 140 首作品，每首原文下方直接显示整段白话意译。
- **导览漫游**——36 个跨时代精选站点，支持暂停 / 继续；停下来读诗时不会丢失当前进度。
- **筛选**——诗人搜索、朝代与地域筛选、行迹线与地名开关。
- **无需地图密钥**——改用 Esri World Shaded Relief 瓦片并做羊皮纸色调处理；原 CARTO 图源需要 API Key。

## 当前数据规模

| 项目 | 数量 |
| --- | ---: |
| 诗人 | 43 |
| 行迹节点 | 301 |
| 行迹涉及的古今地名 | 110 |
| 作品与白话译文 | 140 |

涵盖王勃、李白、杜甫、王维、苏轼、李清照、陆游、辛弃疾、杨万里、文天祥等唐宋诗人，解缙、高启、于谦、王阳明、唐寅、杨慎、徐渭、夏完淳等明代诗人，以及毛泽东、鲁迅、郭沫若、徐志摩、艾青、戴望舒等现代诗人。毛泽东节点包括长沙、井冈山、会昌、遵义、娄山关、六盘山、岷山、延安、重庆、武汉、庐山，以及 1965 年重上井冈山。

数据以探索体验为目的整理：历史地点为近似落位，白话译文是阅读辅助，不作学术训诂。

## 快速开始

需要 Node.js 18+ 与 npm。

```bash
npm install
npm run dev
```

打开 <http://localhost:5173/>。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

## 目录结构

```text
src/
├── App.tsx                  # 应用状态、漫游逻辑、时代切换
├── types.ts                 # Place / Poet / Trace / Poem 数据模型
├── components/
│   ├── TopBar.tsx           # 品牌、统计、漫游入口
│   ├── Sidebar.tsx          # 诗人搜索与朝代/地域筛选
│   ├── MapCanvas.tsx        # Leaflet 地图、行迹线、地点标记
│   ├── Timeline.tsx         # 时代标签、滑块、播放、历史锚点
│   └── ContextPanel.tsx     # 四维情境、作品与白话译文
├── data/
│   ├── places.ts            # 古今地名对照表
│   ├── poets.ts             # 诗人小传
│   ├── traces/
│   │   ├── tang-open.ts
│   │   ├── tang-middle.ts
│   │   ├── tang-late.ts
│   │   ├── song.ts
│   │   ├── ming.ts
│   │   └── modern.ts
│   ├── translations.ts      # 诗题 → 白话意译
│   ├── traceUtil.ts         # t() / poem() 构造函数
│   └── index.ts             # 派生索引、时代范围、历史锚点
└── styles.css
```

## 新增一个节点

1. 若地点尚不存在，在 `src/data/places.ts` 中用唯一的 `p('id', '古称', '今地', lat, lng, region, note)` 新增。
2. 在对应的 `src/data/traces/*.ts` 中用 `t()` 添加行迹，传入诗人 id、年份、地点 id、事件、前后经历、心境、心境标签、作品与人生阶段。
3. 在 `src/data/translations.ts` 中按传给 `poem()` 的**完整诗题**新增译文条目。
4. 可选：将该行迹 id 加入 `src/App.tsx` 的 `curatedTour`。

行迹 id 由 `${poetId}-${year}-${placeId}` 生成，因此这一组合需保持唯一。

## 技术栈

React 18 · TypeScript · Vite 6 · Leaflet 1.9 · Esri World Shaded Relief 瓦片。无后端，全部数据以本地 TypeScript 模块组织。

## 许可证

[MIT](./LICENSE) © 2026 riemann-chow-product
