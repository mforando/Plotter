import { checkDesigns } from '../scripts/check-designs.js'

await checkDesigns(['compositions'], { only: ['river-stones.js'], part: [1, 2] })
