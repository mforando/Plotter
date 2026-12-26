import { checkDesigns } from '../scripts/check-designs.js'

await checkDesigns(['compositions'], { only: ['broken-grid.js'] })
