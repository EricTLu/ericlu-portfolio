import { readFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
const html = await readFile('dist/index.html', 'utf8')
assert(html.includes('Content-Security-Policy'))
assert(html.includes("connect-src 'none'"))
assert(html.includes('strict-origin-when-cross-origin'))
for (const script of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
 assert(html.includes(createHash('sha256').update(script[1]).digest('base64')), 'Inline script needs an exact CSP hash')
}
async function check(dir) {
 for (const entry of await readdir(dir, { withFileTypes: true })) {
  const file = `${dir}/${entry.name}`
  assert(!/(^|\/)(\.env[^/]*|node_modules|src|\.git|\.agents)(\/|$)|\.(pem|key|map|ts|tsx)$/.test(file), `Unexpected deployment file: ${file}`)
  if (entry.isDirectory()) await check(file)
  else if (entry.name.endsWith('.js')) assert(!(await readFile(file, 'utf8')).includes('A11Y_AUDIT'), 'Dev audit helper leaked into production')
 }
}
await check('dist')
console.log('Production CSP hashes and deployment file boundaries passed')
