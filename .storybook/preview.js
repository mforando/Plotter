import DesignPage from './DesignPage.mdx'
import './preview.css'

/** @type { import('@storybook/html-vite').Preview } */
export default {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    controls: { expanded: true, sort: 'none' },
    docs: {
      page: DesignPage,
      // "Show code" gives the whole design file, not the rendered HTML
      source: { language: 'js', transform: (code, { parameters }) => parameters.designSource ?? code }
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Start here', ['Welcome', 'Workflow', 'Your UUNA TEK A3', 'Pens and inks', 'Make a new piece'],
          'Tutorial', ['Course map', '1 Groundwork', '2 Code vs script', '3 Cleaning things up'],
          'Effects', 'Generative', ['Flow field', 'Packed circles', 'Perlin noise', ['Explained', 'Random or noise', 'Noise space', 'Rings']], 'Layers', 'Tools', ['Map portrait pipeline'], 'Compositions', 'Toolkit'
        ]
      }
    }
  }
}
