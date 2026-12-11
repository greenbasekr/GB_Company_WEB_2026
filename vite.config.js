import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { newsPosts } from './src/data/news.js'
import { projects } from './src/data/projects.js'

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/GB_Company_WEB_2026/' : '/',
  // docs also contains the original design supplied by the site owner.
  build: { outDir: 'docs', emptyOutDir: false },
  plugins: [react(), {
    name: 'github-pages-route-files',
    apply: 'build',
    async closeBundle() {
      const output = resolve('docs')
      const html = await readFile(resolve(output, 'index.html'), 'utf8')
      // Pages has no SPA fallback: give each public route its own index.html.
      const routes = ['companyInfo', 'service', 'project', 'news',
        ...projects.map(project => `project/${project.id}`),
        'project/battery-diagnosis', 'project/result-1', 'project/result-2',
        ...newsPosts.map(post => `news/${post.id}`)]
      for (const route of routes) {
        const directory = resolve(output, route)
        await mkdir(directory, { recursive: true })
        await writeFile(resolve(directory, 'index.html'), html)
      }
      await writeFile(resolve(output, '.nojekyll'), '')
      await writeFile(resolve(output, '404.html'), html)
    },
  }],
}))
