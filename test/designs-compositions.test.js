import { checkDesigns } from '../scripts/check-designs.js'

// The slow ones have files of their own: designs-nana-*.test.js and designs-william-*.test.js
await checkDesigns(['compositions'], { skip: ['nana-over-hereford.js', 'nana-over-hereford-rough.js', 'wheres-william.js'] })
