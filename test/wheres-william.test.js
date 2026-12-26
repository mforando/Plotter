import assert from 'node:assert/strict'
import test from 'node:test'
import crowd from '../src/assets/beach-dogs.js'
import { design } from '../src/compositions/wheres-william.js'
import * as L from '../src/lib/index.js'

const draw = (settings = {}) => design.draw({ ...L.defaultsOf(design), ...settings }, L.getPage(design.page))

test('William is on every beach, inside the frame, with nothing in front of his face', () => {
  for (const settings of [{}, { seed: 3 }, { seed: 5, dogs: 100, dogSize: 40 }, { style: 'traced', dogs: 130 }, ...[1, 2, 4, 6, 8, 9, 10, 11].map((seed) => ({ seed }))]) {
    const { william, scene } = draw(settings)
    const name = JSON.stringify(settings)
    assert.equal(scene.filter((item) => item === william).length, 1, name)
    assert.ok(william.face.length > 0)
    for (const p of william.face) {
      assert.ok(p.x > 10 && p.x < 410 && p.y > 10 && p.y < 287, name)
      for (const item of scene) {
        if (item === william || item.y <= william.y) continue
        assert.ok(!item.covers.some((cover) => L.pointInPolygon(p, cover)), `face covered: ${name}`)
      }
    }
    const seen = L.visiblePart(william, scene.filter((item) => item !== william))
    assert.ok(seen > 0.5, `only ${seen} of him shows: ${name}`)
  }
})

test('the answer circles William and changes nothing else', () => {
  const plain = draw()
  const { lines, william } = draw({ answer: true })
  assert.equal(lines.length, plain.lines.length + 3)
  const ring = L.boundsOf(lines[lines.length - 1].points)
  assert.ok(ring.minX < william.box.minX && ring.maxX > william.box.maxX)
})

test('every pen is used, and nothing leaves the frame', () => {
  const { lines, pens } = draw()
  assert.equal(new Set(lines.map((line) => line.layer)).size, pens.length)
  for (const { points } of lines) {
    for (const p of points) assert.ok(p.x > 9.99 && p.y > 9.99 && p.x < 410.01 && p.y < 287.01)
  }
})

test('the crowd is big enough that dogs seldom repeat', () => {
  assert.equal(crowd.dogs.length, 120)
  assert.ok(crowd.william)
})

test('the beach is packed, and only William is black and white with a red collar', () => {
  const red = L.BEACH_PENS.findIndex((pen) => pen.name === 'Red')
  const black = L.BEACH_PENS.findIndex((pen) => pen.name === 'Black')
  for (const seed of [7, 3, 12]) {
    const { scene, william } = draw({ seed })
    const dogs = scene.filter((item) => item.dog)
    assert.ok(dogs.length > 300, `only ${dogs.length} dogs`)
    assert.equal(william.look.collar, red)
    for (const { dog, look } of dogs.filter((item) => item !== william)) {
      assert.ok(!look.freckles)
      if (['patch', 'bib', 'spots'].includes(dog.marks) && [dog.coat, dog.mark].includes(black)) {
        assert.ok(look.collar !== red && look.bandana !== red, `seed ${seed}: a ${dog.breed} looks too much like William`)
      }
    }
  }
})

test('every breed on the beach can be drawn in every pose', () => {
  for (const photo of crowd.dogs) assert.ok(L.toonFrom(photo).ears, photo.breed)
  const toon = L.toonFrom(crowd.william, 'william')
  for (const pose of [...L.TOON_POSES, 'swim']) {
    const { lines, box } = L.createToon(toon, 0, 0, 25, { pose })
    assert.ok(lines.length > 20, pose)
    for (const { points } of lines) for (const p of points) assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), pose)
    assert.ok(box.maxY - box.minY < 32 && box.maxX - box.minX < 32, pose)
  }
})

test('every story is there, and can be seen in the crowd', () => {
  const all = [L.STORIES, L.SEA_STORIES, L.SKY_STORIES].flatMap((kinds) => Object.keys(kinds)).filter((kind) => kind !== 'cloud').sort()
  for (const settings of [{}, { seed: 3 }, { seed: 12 }]) {
    const { scene } = draw(settings)
    const stories = scene.filter((item) => item.story)
    assert.deepEqual([...new Set(stories.map((item) => item.story))].sort(), all)
    for (const item of stories) {
      const seen = L.visiblePart(item, scene)
      const least = L.STORIES[item.story] ? 0.4 : 0.9
      assert.ok(seen > least, `only ${seen.toFixed(2)} of the ${item.story} shows ${JSON.stringify(settings)}`)
    }
  }
  assert.ok(!draw({ stories: false }).scene.some((item) => item.story))
})
