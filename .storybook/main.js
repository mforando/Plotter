import remarkGfm from 'remark-gfm'

/** @type { import('@storybook/html-vite').StorybookConfig } */
export default {
  stories: ['../src/docs/**/*.mdx', '../src/**/*.stories.js'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // Without this, tables in .mdx pages show up as plain text
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } }
    }
  ],
  framework: { name: '@storybook/html-vite', options: {} },
  core: { disableTelemetry: true }
}
