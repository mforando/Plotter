// Reads OpenStreetMap data and sorts it into the same layers OpenHistoricalMap uses,
// so that tools/fetch-map.js can draw it with the same vintage style.
//
// OpenStreetMap shows places as they are today. To suit an old map style, this leaves
// out driveways, pipelines, shops and houses, and keeps roads, creeks, woods, barns,
// churches, cemeteries, schools and place names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const SERVERS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter']
const ROADS = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|track|path)(_link)?$/
const SITES = 'cemetery|farmland|orchard|meadow|forest|recreation_ground'
const PLAY = 'park|nature_reserve|golf_course'
const WATERWAYS = 'river|stream|canal|dam'
const AMENITIES = 'place_of_worship|school|townhall|grave_yard'
const BUILDINGS = 'barn|church|chapel|school|farm_auxiliary|cabin'

const queryFor = ({ south, west, north, east }) => {
  const box = `(${[south, west, north, east].map((n) => n.toFixed(5)).join()})`
  const parts = [
    'way[highway]', 'way[railway~"^(rail|abandoned|disused)$"]', `way[waterway~"^(${WATERWAYS})$"]`,
    'nwr[natural~"^(water|wood|wetland|peak|spring)$"]', `nwr[landuse~"^(${SITES})$"]`, `nwr[leisure~"^(${PLAY})$"]`,
    `nwr[amenity~"^(${AMENITIES})$"]`, `way[building~"^(${BUILDINGS})$"]`, 'nwr[historic][name]',
    'node[place~"^(town|village|hamlet|locality)$"]', 'rel[boundary=administrative][admin_level~"^[678]$"]'
  ]
  return `[out:json][timeout:90];(${parts.map((part) => `${part}${box};`).join('')});out geom;`
}

// Answers are kept, so trying other settings does not ask the volunteers' server again
const download = async (query, key) => {
  const folder = new URL('../node_modules/.cache/plotter-maps/', import.meta.url)
  const file = new URL(`${key}.json`, folder)
  try {
    const saved = JSON.parse(readFileSync(file, 'utf8'))
    if (saved.query === query) return saved.elements
  } catch { /* Nothing saved yet */ }
  let problem
  for (const server of SERVERS) {
    try {
      const response = await fetch(server, {
        method: 'POST',
        headers: { 'User-Agent': 'plotter-map-tool/1.0' },
        body: new URLSearchParams({ data: query }),
        signal: AbortSignal.timeout(100000)
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const { elements, remark } = await response.json()
      if (remark) throw new Error(remark)
      mkdirSync(folder, { recursive: true })
      writeFileSync(file, JSON.stringify({ query, elements }))
      return elements
    } catch (error) {
      problem = `${server}: ${error.message}`
    }
  }
  throw new Error(`Could not download OpenStreetMap data. ${problem}`)
}

const same = (a, b) => a.lat === b.lat && a.lon === b.lon
// Large areas are stored as separate stretches of edge. Join them into closed rings.
export const joinRings = (parts) => {
  const waiting = parts.map((part) => [...part])
  const rings = []
  while (waiting.length) {
    let ring = waiting.shift()
    while (!same(ring[0], ring.at(-1))) {
      const end = ring.at(-1)
      const next = waiting.findIndex((part) => same(part[0], end) || same(part.at(-1), end))
      if (next < 0) break
      const [part] = waiting.splice(next, 1)
      ring = ring.concat((same(part[0], end) ? part : part.reverse()).slice(1))
    }
    if (ring.length > 3 && same(ring[0], ring.at(-1))) rings.push(ring)
  }
  return rings
}

const areaOf = (ring) => {
  const across = 111320 * Math.cos((ring[0].lat * Math.PI) / 180)
  let sum = 0
  for (let i = 1; i < ring.length; i += 1) {
    const [a, b] = [ring[i - 1], ring[i]]
    sum += (a.lon - ring[0].lon) * (b.lat - ring[0].lat) - (b.lon - ring[0].lon) * (a.lat - ring[0].lat)
  }
  return (sum * across * 110574) / 2
}
const turned = (ring, clockwise) => (areaOf(ring) < 0) === clockwise ? ring : [...ring].reverse()

const POINT = 1
const LINE = 2
const AREA = 3

// Returns { layer name: [{ type, properties, rings }] }, with rings as { lat, lon } points
export const sortElements = (elements) => {
  const layers = {}
  const add = (layer, type, properties, rings) => {
    if (rings.length) (layers[layer] ??= []).push({ type, properties, rings })
  }
  const borders = new Set()
  for (const { type: kind, tags = {}, geometry, members = [], lat, lon, bounds } of elements) {
    const name = tags.name ? { name: tags.name } : {}
    const path = geometry?.filter(Boolean) ?? []
    if (tags.boundary === 'administrative') {
      for (const { ref, geometry: border } of members) {
        // Neighbours share borders. Draw each once.
        if (!border || borders.has(ref)) continue
        borders.add(ref)
        add('land_ohm_lines', LINE, { type: 'administrative', admin_level: Number(tags.admin_level) }, [border.filter(Boolean)])
      }
      continue
    }
    const partsOf = (inner) => members.filter((m) => m.geometry && (m.role === 'inner') === inner).map((m) => m.geometry)
    const outer = kind === 'relation' ? joinRings(partsOf(false)) : joinRings(path.length > 3 && same(path[0], path.at(-1)) ? [path] : [])
    const rings = [...outer.map((ring) => turned(ring, false)), ...joinRings(partsOf(true)).map((ring) => turned(ring, true))]
    const area = Math.abs(rings.reduce((sum, ring) => sum + areaOf(ring), 0))
    const centre = kind === 'node' ? { lat, lon } : bounds &&
      { lat: (bounds.minlat + bounds.maxlat) / 2, lon: (bounds.minlon + bounds.maxlon) / 2 }
    const label = (layer, type, extra = {}) => {
      if (tags.name && centre) add(layer, POINT, { ...name, type, area, ...extra }, [[centre]])
    }

    if (ROADS.test(tags.highway)) add('transport_lines', LINE, { ...name, class: 'highway', type: tags.highway }, [path])
    else if (tags.railway) add('transport_lines', LINE, { class: 'railway', type: tags.railway, usage: tags.usage }, [path])
    else if (tags.waterway) add('water_lines', LINE, { ...name, type: tags.waterway }, [path])
    else if (tags.place) label('place_points_centroids', tags.place)
    else if (tags.natural === 'water') add('water_areas', AREA, { type: 'water', area }, rings)
    else if (tags.natural === 'peak') label('landuse_points_centroids', 'peak')
    else if (tags.natural === 'spring') label('other_points_centroids', 'spring', { class: 'natural' })
    else {
      if (tags.building && kind !== 'node') add('buildings', AREA, { type: tags.building }, rings)
      const use = tags.natural ?? tags.landuse ?? tags.leisure ?? (tags.amenity === 'grave_yard' ? 'cemetery' : undefined)
      if (use) {
        add('landuse_areas', AREA, { type: use, area }, rings)
        label('landuse_points_centroids', use)
      } else if (tags.amenity) label('amenity_points_centroids', tags.amenity)
      else if (tags.historic) label('other_points_centroids', tags.historic, { class: 'historic' })
    }
  }
  return layers
}

export const fetchOsm = async (box, key) => sortElements(await download(queryFor(box), key))
