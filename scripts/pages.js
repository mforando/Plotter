// Build the site that GitHub Pages serves: `npm run pages`, then commit docs/ and push.
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

// This replaces everything in docs/. The guide pages are in src/docs/, which is not touched.
execSync('npx storybook build -o docs', { stdio: 'inherit' })
// Tells GitHub to serve the files as they are
writeFileSync('docs/.nojekyll', '')
console.log('Built docs/. The index.html in the main folder opens it.')
