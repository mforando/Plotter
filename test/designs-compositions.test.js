import { checkDesigns } from '../scripts/check-designs.js'

// The slow ones have files of their own: designs-<name>-*.test.js
await checkDesigns(['compositions'], { skip: ['nana-over-hereford.js', 'nana-over-hereford-rough.js', 'wheres-william.js', 'wheres-william-park.js', 'river-stones.js', 'evening-ridges.js', 'broken-grid.js'] })
