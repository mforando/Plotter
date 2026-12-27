import { checkDesigns } from '../scripts/check-designs.js'

await checkDesigns(['compositions'], { only: ['wheres-william-park.js'], part: [2, 3] })
