// Turns OpenHistoricalMap data into plottable map data.
//
//   npm run map -- --name=london-1895 --lat=51.5115 --lon=-0.119 --year=1895 --scale=9000
//
// For places OpenHistoricalMap has not reached yet, use today's OpenStreetMap data,
// drawn in the same vintage style. --roads widens the roads, which helps at small scales:
//
//   npm run map -- --source=osm --name=hereford-township --lat=40.4472 --lon=-75.5828 --scale=35000 --roads=3
//
// 1. Downloads map tiles that cover the paper.
// 2. Keeps only what existed in the chosen year.
// 3. Runs the "OpenHistoricalMap Historical" style (CC0) to find out which style
//    layer draws each feature, and in which colour and width.
// 4. Works out the street blocks: the land left over between the roads.
// 5. Saves everything in millimetres to src/assets/maps. Labels stay as words.
import { readFileSync, writeFileSync } from 'node:fs'
import { VectorTile } from '@mapbox/vector-tile'
import { featureFilter, latest, normalizePropertyExpression } from '@maplibre/maplibre-gl-style-spec'
import ClipperLib from 'clipper-lib'
import Pbf from 'pbf'
import { lineLength, optimise } from '../src/lib/index.js'
import { fetchOsm } from './osm.js'

const settings = {
  name: 'london-1895', lat: 51.5115, lon: -0.119, year: 1895, scale: 9000, width: 265, height: 388, roads: 1, source: 'ohm'
}
for (const flag of process.argv.slice(2)) {
  const [, key, value] = flag.match(/^--(\w+)=(.+)$/) ?? []
  if (!(key in settings) || (typeof settings[key] === 'number' && !Number.isFinite(Number(value)))) {
    console.error(`Did not understand "${flag}". Settings: ${Object.keys(settings).join(', ')}`)
    process.exit(1)
  }
  settings[key] = typeof settings[key] === 'number' ? Number(value) : value
}
const { name, lat, lon, year, scale, width, height, roads: roadScale, source } = settings
const fromOsm = source === 'osm'
if (!fromOsm && source !== 'ohm') {
  console.error('The source is either ohm (OpenHistoricalMap) or osm (OpenStreetMap).')
  process.exit(1)
}
if (!/^[a-z0-9-]+$/.test(name)) {
  console.error('Names use lower case letters, numbers and dashes.')
  process.exit(1)
}

const ZOOM = 15
const LABEL_ZOOM = 16.5
const style = JSON.parse(readFileSync(new URL('./styles/ohm-historical.json', import.meta.url)))

// ---- Where the paper sits on the map

const count = 2 ** ZOOM
const tileMetres = (40075016.686 * Math.cos((lat * Math.PI) / 180)) / count
const tileSize = (tileMetres / scale) * 1000 // one tile, in mm on paper
const pixel = tileSize / 512 // one style pixel, in mm on paper
const centreX = ((lon + 180) / 360) * count
const centreY = ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * count
const originX = centreX - width / 2 / tileSize
const originY = centreY - height / 2 / tileSize

const tiles = []
for (let x = Math.floor(originX); x <= Math.floor(originX + width / tileSize); x += 1) {
  for (let y = Math.floor(originY); y <= Math.floor(originY + height / tileSize); y += 1) tiles.push({ x, y })
}
if (!fromOsm && tiles.length > 60) {
  console.error(`That needs ${tiles.length} tiles, which is a lot to ask of a volunteer server. Use a smaller scale number.`)
  process.exit(1)
}

const download = async ({ x, y }) => {
  const url = `https://vtiles.openhistoricalmap.org/maps/ohm/${ZOOM}/${x}/${y}.pbf`
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(40000) })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return { x, y, tile: new VectorTile(new Pbf(new Uint8Array(await response.arrayBuffer()))) }
    } catch (error) {
      if (attempt === 3) throw new Error(`Could not download ${url}: ${error.message}`)
    }
  }
}
const loaded = []
if (fromOsm) {
  console.log('Downloading OpenStreetMap data...')
  const across = (longitude) => ((longitude + 180) / 360) * count
  const down = (latitude) => ((1 - Math.asinh(Math.tan((latitude * Math.PI) / 180)) / Math.PI) / 2) * count
  const latitudeOf = (y) => (Math.atan(Math.sinh(Math.PI * (1 - (2 * y) / count))) * 180) / Math.PI
  const longitudeOf = (x) => (x / count) * 360 - 180
  const [wide, tall] = [width / tileSize, height / tileSize]
  const layers = await fetchOsm({
    south: latitudeOf(originY + tall), west: longitudeOf(originX), north: latitudeOf(originY), east: longitudeOf(originX + wide)
  }, name)
  // Present it as one big tile that covers the paper
  const tile = {
    layers: Object.fromEntries(Object.entries(layers).map(([key, features]) => [key, {
      extent: 1,
      length: features.length,
      feature: (i) => ({
        type: features[i].type,
        properties: features[i].properties,
        loadGeometry: () => features[i].rings.map((ring) => ring.map((p) => ({ x: across(p.lon) - originX, y: down(p.lat) - originY })))
      })
    }]))
  }
  loaded.push({ x: originX, y: originY, wide, tall, tile })
} else {
  console.log(`Downloading ${tiles.length} tiles...`)
  for (let i = 0; i < tiles.length; i += 4) loaded.push(...await Promise.all(tiles.slice(i, i + 4).map(download)))
}

// ---- Shapes. Clipper works in whole numbers, so mm are multiplied by 1000.

const { Clipper, ClipperOffset, PolyTree, Paths, PolyType, ClipType, PolyFillType, JoinType, EndType } = ClipperLib
const UP = 1000
const windowPath = [[0, 0], [width, 0], [width, height], [0, height]].map(([x, y]) => ({ X: x * UP, Y: y * UP }))

const combine = (type, subject, clip, open = false) => {
  const clipper = new Clipper()
  clipper.AddPaths(subject, PolyType.ptSubject, !open)
  if (clip.length) clipper.AddPaths(clip, PolyType.ptClip, true)
  const tree = new PolyTree()
  clipper.Execute(type, tree, PolyFillType.pftNonZero, PolyFillType.pftNonZero)
  return open ? Clipper.OpenPathsFromPolyTree(tree) : tree
}
const toPaths = (tree) => Clipper.PolyTreeToPaths(tree)
const unionOf = (paths) => toPaths(combine(ClipType.ctUnion, paths, []))
const subtract = (paths, clip) => toPaths(combine(ClipType.ctDifference, paths, clip))
const crop = (paths) => toPaths(combine(ClipType.ctIntersection, paths, [windowPath]))
const cropOpen = (paths) => combine(ClipType.ctIntersection, paths, [windowPath], true)
const cutOpen = (paths, clip) => combine(ClipType.ctDifference, paths, clip, true)
const widen = (paths, radius) => {
  const offset = new ClipperOffset(2, 0.02 * UP)
  offset.AddPaths(paths, JoinType.jtRound, EndType.etOpenRound)
  const result = new Paths()
  offset.Execute(result, radius * UP)
  return result
}
const closeLoop = (path) => [...path, path[0]]
const round = (n) => Math.round(n * 100) / 100
const flat = (path) => path.flatMap((p) => [round(p.X / UP), round(p.Y / UP)])
const simplify = (paths) => Clipper.CleanPolygons(paths, 0.03 * UP).filter((path) => path.length > 2)

// ---- Reading the style

const PROPERTIES = { ...latest.paint_line, ...latest.paint_fill, ...latest.paint_symbol, ...latest.layout_symbol }
const evaluate = (value, key, zoom, feature) => {
  if (value === undefined) return PROPERTIES[key].default
  return normalizePropertyExpression(value, key, PROPERTIES[key]).evaluate({ zoom }, feature, {})
}
// Colours come back as fractions, multiplied by how see-through they are
const toHex = ({ r, g, b, a }) =>
  '#' + [r, g, b].map((n) => Math.round((a ? n / a : 0) * 255).toString(16).padStart(2, '0')).join('')
const brightness = (hex) =>
  [0.3, 0.59, 0.11].reduce((sum, share, i) => sum + share * parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16), 0)

const TYPES = { fill: 3, line: 2 }
const visible = (layer, zoom) => layer.layout?.visibility !== 'none' &&
  zoom >= (layer.minzoom ?? 0) && zoom < (layer.maxzoom ?? 24)
const styleLayers = style.layers.filter((layer) => layer.source === 'ohm').map((layer) => ({
  ...layer, matches: layer.filter ? featureFilter(layer.filter, `${layer.id}.filter`).filter : () => true
}))

const existed = ({ start_decdate: start, end_decdate: end }) =>
  (start === undefined || start <= year + 1) && (end === undefined || end >= year)

// Every feature of one tile layer that existed that year, in paper positions
const cache = new Map()
const featuresOf = (sourceLayer) => {
  if (!cache.has(sourceLayer)) {
    cache.set(sourceLayer, loaded.flatMap(({ x, y, wide = 1, tall = 1, tile }) => {
      const layer = tile.layers[sourceLayer]
      if (!layer) return []
      const place = (p) => ({
        X: Math.round((x + p.x / layer.extent - originX) * tileSize * UP),
        Y: Math.round((y + p.y / layer.extent - originY) * tileSize * UP)
      })
      // Tiles overlap a little. Trim lines to their own tile so none is drawn twice.
      const corner = (dx, dy) => place({ x: dx * wide * layer.extent, y: dy * tall * layer.extent })
      const edge = [corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)]
      return Array.from({ length: layer.length }, (_, i) => layer.feature(i))
        .filter((feature) => existed(feature.properties))
        .map((feature) => ({
          type: feature.type,
          properties: feature.properties,
          edge,
          paths: feature.loadGeometry().map((ring) => ring.map(place))
        }))
    }))
  }
  return cache.get(sourceLayer)
}
const trimmed = ({ paths, edge }) =>
  combine(ClipType.ctIntersection, paths.filter((p) => p.length > 1), [edge], true)

// ---- Roads: find each road's style layers, then draw the two edges of the road

const roadGroups = new Map() // edge colour -> { id, paths by half width }
const thinGroups = new Map() // paths, railways, streams: one line down the middle
const addTo = (groups, key, make, width_, paths) => {
  if (!groups.has(key)) groups.set(key, { ...make, widths: new Map() })
  const { widths } = groups.get(key)
  widths.set(width_, [...(widths.get(width_) ?? []), ...paths])
}

const lineLayers = styleLayers.filter((layer) => layer.type === 'line' && visible(layer, ZOOM) &&
  ['transport_lines', 'water_lines', 'other_lines', 'natural_lines', ...(fromOsm ? ['land_ohm_lines'] : [])].includes(layer['source-layer']))
for (const sourceLayer of new Set(lineLayers.map((layer) => layer['source-layer']))) {
  const layers = lineLayers.filter((layer) => layer['source-layer'] === sourceLayer)
  for (const feature of featuresOf(sourceLayer)) {
    if (feature.type !== TYPES.line) continue
    const styles = layers.filter((layer) => layer.matches({ zoom: ZOOM }, feature)).map((layer) => ({
      id: layer.id,
      dashed: Boolean(layer.paint?.['line-dasharray']),
      color: toHex(evaluate(layer.paint?.['line-color'], 'line-color', ZOOM, feature)),
      width: evaluate(layer.paint?.['line-width'], 'line-width', ZOOM, feature) * pixel * (sourceLayer === 'transport_lines' ? roadScale : 1)
    }))
    if (!styles.length) continue
    const paths = trimmed(feature)
    // White-on-cream would vanish in ink, so take the darkest colour the style uses
    const ink = styles.reduce((a, b) => (brightness(b.color) < brightness(a.color) ? b : a))
    const rail = /rail|subway|tram|funicular/.test(ink.id)
    const widest = Math.max(...styles.map((s) => s.width))
    const isRoad = sourceLayer === 'transport_lines' && !rail && !styles.some((s) => s.dashed) && widest > 0.55
    if (isRoad) {
      addTo(roadGroups, ink.color, { id: ink.id, color: ink.color }, round(widest / 2), paths)
    } else {
      addTo(thinGroups, ink.id, { id: ink.id, color: ink.color, rail, dashed: ink.dashed && !rail }, 0, paths)
    }
  }
}

const roads = [...roadGroups.values()].map((group) => ({
  ...group,
  area: unionOf([...group.widths].flatMap(([half, paths]) => widen(paths, half))),
  // Slightly slimmer, so that where two roads meet the junction stays open
  inner: unionOf([...group.widths].flatMap(([half, paths]) => widen(paths, Math.max(0.1, half - 0.12))))
}))
const roadArea = unionOf(roads.flatMap((road) => road.area))

// ---- Areas: water, parks, buildings. The style draws later layers on top.

const areaLayers = styleLayers.filter((layer) => layer.type === 'fill' && visible(layer, ZOOM) &&
  !layer.paint?.['fill-pattern'] && layer['source-layer'] !== 'transport_areas')
const areas = []
for (const layer of areaLayers) {
  const byColor = new Map()
  for (const feature of featuresOf(layer['source-layer'])) {
    if (feature.type !== TYPES.fill || !layer.matches({ zoom: ZOOM }, feature)) continue
    const color = evaluate(layer.paint?.['fill-color'], 'fill-color', ZOOM, feature)
    if (color.a < 0.1) continue
    const key = toHex(color)
    byColor.set(key, [...(byColor.get(key) ?? []), ...feature.paths])
  }
  for (const [color, paths] of byColor) {
    areas.push({ id: layer.id, color, kind: layer['source-layer'], paths: crop(unionOf(paths)) })
  }
}
const waterArea = unionOf(areas.filter((area) => area.kind === 'water_areas').flatMap((area) => area.paths))
let covered = roadArea
for (const area of [...areas].reverse()) {
  const isWater = area.kind === 'water_areas'
  // Bridges cross water, but other areas stop at the kerb
  area.visible = simplify(subtract(area.paths, covered))
  area.edges = isWater ? cutOpen(cropOpen(area.paths.map(closeLoop)), roadArea) : []
  covered = unionOf([...covered, ...area.paths])
}

// ---- Blocks: the paper, minus roads and water

const readBlocks = (tree, kind) => {
  const blocks = []
  const visit = (node) => {
    for (const outer of node.Childs()) {
      const rings = simplify([outer.Contour(), ...outer.Childs().map((hole) => hole.Contour())])
      if (rings.length && Math.abs(Clipper.Area(rings[0])) > 0.8 * UP * UP) blocks.push({ kind, rings: rings.map(flat) })
      for (const hole of outer.Childs()) visit(hole)
    }
  }
  visit(tree)
  return blocks
}
const blocks = [
  ...readBlocks(combine(ClipType.ctDifference, [windowPath], [...roadArea, ...waterArea]), 'land'),
  ...readBlocks(combine(ClipType.ctDifference, waterArea, roadArea), 'water')
]

// ---- Keep-out zones: roads and water, plus a margin wide enough for the pen that
// draws them and the pen that stays away (two halves of 0.3mm, and a little air)

const MARGIN = 0.35
const grow = (paths) => {
  const offset = new ClipperOffset(2, 0.02 * UP)
  offset.AddPaths(paths, JoinType.jtRound, EndType.etClosedPolygon)
  const result = new Paths()
  offset.Execute(result, MARGIN * UP)
  return result
}
const isWaterOrRoad = (group) => !group.rail && /^(water_lines|roads)/.test(group.id)
const thinPaths = [...thinGroups.values()].filter(isWaterOrRoad).flatMap(({ widths }) => [...widths.values()].flat())
const keepOut = crop(unionOf([...grow(roadArea), ...grow(waterArea), ...grow(areas.filter((area) => /watercover/.test(area.id)).flatMap((area) => area.paths)), ...widen(thinPaths, MARGIN)]))

// ---- Labels

const LABEL_KINDS = {
  transport_lines: 'road', water_lines: 'water', water_areas_centroids: 'water', place_points_centroids: 'place'
}
const found = []
for (const layer of styleLayers) {
  const field = layer.layout?.['text-field']
  if (layer.type !== 'symbol' || !field || !visible(layer, LABEL_ZOOM)) continue
  for (const feature of featuresOf(layer['source-layer'])) {
    if (!layer.matches({ zoom: LABEL_ZOOM }, feature)) continue
    let text = String(evaluate(field, 'text-field', LABEL_ZOOM, feature))
      .replace(/\{(\w+)\}/g, (_, property) => feature.properties[property] ?? '')
      .replace(/\s+/g, ' ').trim()
    if (!text) continue
    if (evaluate(layer.layout['text-transform'], 'text-transform', LABEL_ZOOM, feature) === 'uppercase') text = text.toUpperCase()
    found.push({
      text,
      kind: LABEL_KINDS[layer['source-layer']] ?? 'poi',
      layer: layer.id,
      color: toHex(evaluate(layer.paint?.['text-color'], 'text-color', LABEL_ZOOM, feature)),
      italic: /italic/i.test(JSON.stringify(layer.layout['text-font'] ?? '')),
      size: evaluate(layer.layout['text-size'], 'text-size', LABEL_ZOOM, feature),
      feature
    })
  }
}

const labels = []
const roadPaths = new Map()
for (const { feature, ...label } of found) {
  if (feature.type === TYPES.line) {
    const key = `${label.kind}|${label.text}`
    if (!roadPaths.has(key)) roadPaths.set(key, { ...label, paths: [] })
    roadPaths.get(key).paths.push(...trimmed(feature))
  } else {
    const all = feature.paths.flat()
    const x = all.reduce((sum, p) => sum + p.X, 0) / all.length / UP
    const y = all.reduce((sum, p) => sum + p.Y, 0) / all.length / UP
    const known = labels.some((other) => other.text === label.text)
    if (!known && x > 0 && y > 0 && x < width && y < height) {
      labels.push({ ...label, size: round(label.size * 0.17), x: round(x), y: round(y), angle: 0 })
    }
  }
}
// A road name goes once, on its longest straight stretch, reading left to right
for (const { paths, ...label } of roadPaths.values()) {
  const lines = cropOpen(paths).map((path) => ({
    layer: 0, stroke: true, fill: false, points: path.map((p) => ({ x: p.X / UP, y: p.Y / UP }))
  }))
  if (!lines.length) continue
  const joined = optimise(lines, { join: 0.3 }).sort((a, b) => lineLength(b.points) - lineLength(a.points))[0].points
  const size = round(label.size * 0.13)
  const room = label.text.length * size * 0.55
  let best = null
  for (let i = 0; i < joined.length; i += 1) {
    for (let j = i + 1; j < joined.length; j += 1) {
      const [a, b] = [joined[i], joined[j]]
      const straight = Math.hypot(b.x - a.x, b.y - a.y)
      if (straight > (best?.straight ?? room) && lineLength(joined.slice(i, j + 1)) < straight * 1.01) best = { a, b, straight }
    }
  }
  if (!best) continue
  let angle = (Math.atan2(best.b.y - best.a.y, best.b.x - best.a.x) * 180) / Math.PI
  if (angle > 90 || angle <= -90) angle += angle > 0 ? -180 : 180
  labels.push({ ...label, size, x: round((best.a.x + best.b.x) / 2), y: round((best.a.y + best.b.y) / 2), angle: round(angle) })
}

// ---- Save

const land = style.layers.find((layer) => layer.id === 'land')
const data = {
  name,
  title: `${fromOsm ? 'Today' : year}, 1:${scale}`,
  credit: `Map data: ${fromOsm ? '© OpenStreetMap contributors, ODbL' : 'OpenHistoricalMap contributors'}. Style: OpenHistoricalMap Historical, CC0.`,
  settings,
  width,
  height,
  paper: toHex(evaluate(land.paint['fill-color'], 'fill-color', ZOOM, { type: 3, properties: {} })),
  areas: areas.filter((area) => area.visible.length).map(({ id, color, kind, visible: shapes, edges }) => ({
    id, color, kind, rings: shapes.map(flat), edges: edges.map(flat)
  })),
  roads: roads.filter((road) => road.area.length).map(({ id, color, area }, i) => ({
    id,
    color,
    paths: cutOpen(cropOpen(area.map(closeLoop)), roads.filter((_, j) => j !== i).flatMap((other) => other.inner)).map(flat)
  })),
  lines: [...thinGroups.values()].map(({ id, color, rail, dashed, widths }) => ({
    id, color, rail, dashed, paths: cropOpen([...widths.values()].flat()).map(flat)
  })).filter((group) => group.paths.length),
  blocks,
  keepOut: Clipper.CleanPolygons(keepOut, 0.01 * UP).filter((path) => path.length > 2).map(flat),
  labels
}
const file = new URL(`../src/assets/maps/${name}.js`, import.meta.url)
writeFileSync(file, `// Made by tools/fetch-map.js. ${data.credit}\nexport default ${JSON.stringify(data)}\n`)
console.log(`Saved src/assets/maps/${name}.js`)
console.log(`${data.areas.length} area layers, ${data.roads.length} road colours, ${data.lines.length} line layers, ${blocks.length} blocks, ${labels.length} labels`)
