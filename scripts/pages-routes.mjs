import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises'

// GitHub Pages serves static files only, so each app route gets its own copy of index.html.
// Project routes come from the project list, so they can't drift out of date.
const projects = await readFile('src/content/projects.ts', 'utf8')
const slugs = [...projects.matchAll(/^\s*slug: '([^']+)'/gm)].map(match => match[1])
if (!slugs.length) throw new Error('No project slugs found in src/content/projects.ts')

for (const route of ['projects', ...slugs.map(slug => `projects/${slug}`), 'about', 'contact', 'privacy', 'accessibility', 'terms']) {
  await mkdir(`dist/${route}`, { recursive: true })
  await copyFile('dist/index.html', `dist/${route}/index.html`)
}
await copyFile('dist/index.html', 'dist/404.html')
await writeFile('dist/.nojekyll', '')
console.log(`Wrote routes for ${slugs.length} projects: ${slugs.join(', ')}`)
