import { useEffect, useRef, useState } from 'react'
import * as L from 'leaflet'
import { groupByPlace, placeById, poetById, traceById, type Trace } from '../data'

interface Props {
  traces: Trace[]
  year: number
  selectedPoetId: string | null
  selectedTraceId: string | null
  showLines: boolean
  showLabels: boolean
  onSelect: (traceId: string) => void
}

interface Layers {
  routes: L.LayerGroup
  points: L.LayerGroup
  focus: L.LayerGroup
}

const TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'

export default function MapCanvas({
  traces,
  year,
  selectedPoetId,
  selectedTraceId,
  showLines,
  showLabels,
  onSelect,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(4)
  const mapRef = useRef<L.Map | null>(null)
  const layersRef = useRef<Layers | null>(null)
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  useEffect(() => {
    if (!containerRef.current) return
    const map = L.map(containerRef.current, {
      zoomControl: false,
      attributionControl: true,
      minZoom: 3,
      maxZoom: 10,
      preferCanvas: false,
    }).setView([33.8, 109.5], 4)

    L.tileLayer(TILE_URL, {
      maxZoom: 13,
      attribution: 'Tiles &copy; Esri &mdash; Sources: USGS, NGA',
      className: 'historic-tiles',
    }).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    layersRef.current = {
      routes: L.layerGroup().addTo(map),
      points: L.layerGroup().addTo(map),
      focus: L.layerGroup().addTo(map),
    }
    mapRef.current = map
    map.on('zoomend', () => setZoom(map.getZoom()))

    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
      map.remove()
      mapRef.current = null
      layersRef.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const layers = layersRef.current
    if (!map || !layers) return

    layers.routes.clearLayers()
    layers.points.clearLayers()

    const visible = traces.filter((trace) => trace.year <= year)

    // 行迹线：选中诗人高亮流动，其余以淡墨示意外
    if (showLines) {
      const byPoet = new Map<string, Trace[]>()
      for (const trace of visible) {
        const group = byPoet.get(trace.poetId) ?? []
        group.push(trace)
        byPoet.set(trace.poetId, group)
      }
      for (const [poetId, list] of byPoet) {
        if (list.length < 2) continue
        const poet = poetById.get(poetId)
        if (!poet) continue
        const isActive = selectedPoetId === null || selectedPoetId === poetId
        const points = list
          .sort((a, b) => a.year - b.year)
          .map((trace) => {
            const place = placeById.get(trace.placeId)!
            return [place.lat, place.lng] as [number, number]
          })
        L.polyline(points, {
          color: poet.color,
          weight: isActive ? 2.2 : 1,
          opacity: isActive ? 0.72 : 0.16,
          dashArray: isActive ? '7 7' : '2 6',
          lineCap: 'round',
          className: isActive ? 'trace-line is-active' : 'trace-line',
          interactive: false,
        }).addTo(layers.routes)
      }
    }

    // 地点标记：同一地点聚合，避免重叠
    for (const [placeId, list] of groupByPlace(visible)) {
      const place = placeById.get(placeId)
      if (!place) continue
      const isSelected = list.some((trace) => trace.id === selectedTraceId)
      const hasActivePoet =
        selectedPoetId === null || list.some((trace) => trace.poetId === selectedPoetId)
      const colors = Array.from(new Set(list.map((trace) => poetById.get(trace.poetId)?.color ?? '#888')))
      const primary = colors[0]
      const label = showLabels && (isSelected || zoom >= 5 || (selectedPoetId !== null && hasActivePoet))
        ? place.name
        : ''
      const icon = L.divIcon({
        className: 'pin-wrapper',
        iconSize: [0, 0],
        iconAnchor: [0, 0],
        html: `<div class="poet-pin ${isSelected ? 'is-selected' : ''} ${hasActivePoet ? '' : 'is-muted'}" style="--pin:${primary};--pin2:${colors[1] ?? primary}">
          <span class="pin-halo"></span>
          <span class="pin-dot"></span>
          ${label ? `<span class="pin-label">${label}${list.length > 1 ? `<i>${list.length}</i>` : ''}</span>` : ''}
        </div>`,
      })
      const marker = L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : hasActivePoet ? 100 : 0,
        keyboard: true,
        title: `${place.name}｜${place.modern}｜${list.length} 条行迹`,
      })
      marker.on('click', () => {
        const ordered = [...list].sort((a, b) => a.year - b.year)
        const preferred = ordered.find((trace) => trace.id === selectedTraceId) ?? ordered[ordered.length - 1]
        onSelectRef.current(preferred.id)
      })
      marker.addTo(layers.points)
    }

    // 焦点涟漪
    layers.focus.clearLayers()
    const activeTrace = selectedTraceId ? traceById.get(selectedTraceId) : undefined
    const activePlace = activeTrace ? placeById.get(activeTrace.placeId) : undefined
    if (activePlace && activeTrace && activeTrace.year <= year) {
      const poet = poetById.get(activeTrace.poetId)
      L.circleMarker([activePlace.lat, activePlace.lng], {
        radius: 16,
        color: poet?.color ?? '#a83b2c',
        weight: 1.2,
        opacity: 0.5,
        fillOpacity: 0,
        className: 'focus-ring',
        interactive: false,
      }).addTo(layers.focus)
      L.circleMarker([activePlace.lat, activePlace.lng], {
        radius: 5,
        color: '#fff',
        weight: 2,
        fillColor: poet?.color ?? '#a83b2c',
        fillOpacity: 1,
        interactive: false,
      }).addTo(layers.focus)
    }
  }, [traces, year, selectedPoetId, selectedTraceId, showLines, showLabels, zoom])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedTraceId) return
    const trace = traceById.get(selectedTraceId)
    const place = trace ? placeById.get(trace.placeId) : undefined
    if (!place) return
    const targetZoom = Math.max(map.getZoom(), 5)
    map.flyTo([place.lat, place.lng], targetZoom, { duration: 0.85 })
  }, [selectedTraceId])

  return <div className="map-canvas" ref={containerRef} aria-label="诗人行迹时空地图" />
}
