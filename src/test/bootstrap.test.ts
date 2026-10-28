import { expect, it } from 'vitest'
import html from '../../index.html?raw'
import { resolveTheme, parsePreference } from '../app/theme/theme'

// Exercise the actual pre-paint script so it cannot silently drift from React's resolver.
const bootstrap = html.match(/<script>([\s\S]*?)<\/script>/)![1]
it.each([
  ['light', true], ['dark', false], ['system', true], ['system', false], ['invalid', true], [null, false],
] as const)('initial HTML theme agrees with React for %s, system dark=%s', (stored, dark) => {
  const run = new Function('localStorage', 'matchMedia', bootstrap)
  document.head.innerHTML = '<meta name="theme-color" content="">'
  run({ getItem: () => stored }, () => ({ matches: dark }))
  expect(document.documentElement.dataset.theme).toBe(resolveTheme(parsePreference(stored), dark))
})
it('paints a system theme even if storage is denied', () => {
  document.head.innerHTML = '<meta name="theme-color" content="">'
  new Function('localStorage', 'matchMedia', bootstrap)(
    { getItem: () => { throw new Error('blocked') } }, () => ({ matches: true }),
  )
  expect(document.documentElement.dataset.theme).toBe('dark')
})
