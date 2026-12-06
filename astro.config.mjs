import mdx from '@astrojs/mdx'
import { unified } from '@astrojs/markdown-remark'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  // Astro 7 defaults to `'jsx'`, which strips whitespace between inline
  // elements (e.g. `<a>link</a> text` loses its space). `true` keeps the
  // pre-v7 behavior our templates were written against
  compressHTML: true,
  integrations: [react(), mdx(), sitemap()],
  markdown: {
    // Astro 7's default processor (Sätteri) renders `--` as an en dash, but
    // posts were written expecting SmartyPants' `--` → em dash. The unified
    // (remark) processor keeps the original rendering
    processor: unified(),
    shikiConfig: {
      theme: 'dracula',
    },
  },
  site: 'https://kyleshevlin.com',
  vite: {
    plugins: [tailwindcss()],
  },
})
