import { checkDesigns } from '../scripts/check-designs.js'

await checkDesigns(['compositions'], { only: ['wheres-william.js'], part: [1, 2] })
