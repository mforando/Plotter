import assert from 'node:assert/strict'
import test from 'node:test'
import { design } from '../src/compositions/wheres-william-park.js'
import * as L from '../src/lib/index.js'

const draw = (settings = {}) => design.draw({ ...L.defaultsOf(design), ...settings }, L.getPage(design.page))
const plain = draw()

test('William is in every park, with nothing in front of his face, and every dog is busy', () => {
  for (const settings of [{}, { seed: 16 }, { seed: 5, dogs: 90, dogSize: 46 }, { seed: 2 }, { seed: 13 }]) {
    const name = JSON.stringify(settings)
    const { william, scene } = Object.keys(settings).length ? draw(settings) : plain
    assert.equal(scene.filter((item) => item === william).length, 1, name)
    for (const p of william.face) {
      assert.ok(p.x > 10 && p.x < 410 && p.y > 10 && p.y < 287, name)
      assert.ok(!L.isCovered(p, william, scene), `face covered: ${name}`)
    }
    assert.ok(L.visiblePart(william, scene) > 0.5, name)
    const dogs = scene.filter((item) => item.dog)
    if (!settings.dogs) assert.ok(dogs.length > 250, `only ${dogs.length} dogs`)
    // The one behind the newspaper has a toilet instead
    assert.equal(dogs.filter(({ look }) => !look.poop).length, 1, name)
    for (const { dog, look } of dogs.filter((item) => item !== william)) {
      assert.ok(!look.freckles)
      if (['patch', 'bib', 'spots'].includes(dog.marks) && [dog.coat, dog.mark].includes(L.INK)) assert.ok(look.collar !== L.RED_INK && look.bandana !== L.RED_INK, `${name}: a ${dog.breed} looks too much like William`)
    }
    const stories = scene.filter((item) => item.story)
    assert.deepEqual(stories.map(({ story }) => story).sort(), ['climber', 'pooCloud', 'throne', ...Object.keys(L.PARK_STORIES)].sort())
    for (const item of stories) assert.ok(L.visiblePart(item, scene) > 0.4, `${item.story} is hidden: ${name}`)
  }
})

test('every pen is used, nothing leaves the frame, and the answer only adds a circle', () => {
  const { lines, pens, william } = plain
  assert.equal(new Set(lines.map((line) => line.layer)).size, pens.length)
  for (const { points } of lines) for (const p of points) assert.ok(p.x > 9.99 && p.y > 9.99 && p.x < 410.01 && p.y < 287.01)
  const answer = draw({ answer: true })
  assert.equal(answer.lines.length, lines.length + 3)
  const ring = answer.lines[answer.lines.length - 1]
  assert.equal(pens[ring.layer].name, 'Red')
  assert.ok(L.boundsOf(ring.points).minX < william.box.minX)
})

test('any breed can squat, with something to show for it', () => {
  for (const breed of ['dachshund', 'dane/great', 'poodle/toy', 'william']) {
    const toon = L.toonFrom({ breed, tones: [] })
    for (const pose of L.SQUATS) {
      const [busy, idle] = [true, false].map((poop) => L.createToon(toon, 0, 0, 25, { pose, look: { poop } }))
      assert.ok(busy.covers.length === idle.covers.length + 4, `${breed} ${pose}`)
      assert.ok(busy.box.maxY - busy.box.minY < 36 && busy.lines.every(({ points }) => points.every((p) => Number.isFinite(p.x + p.y))))
    }
  }
})
