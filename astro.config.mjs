import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeBlogEnhancements } from './src/plugins/rehype-blog-enhancements.mjs';

export default defineConfig({
  site: 'https://c1ves.github.io',
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeBlogEnhancements],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: false,
      wrap: false,
    },
  },
});
