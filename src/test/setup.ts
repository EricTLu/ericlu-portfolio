import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

const media = new Map<string, MediaQueryList>()
export function setMedia(query: string, matches: boolean) {
  const entry = window.matchMedia(query)
  Object.defineProperty(entry, 'matches', { value: matches, configurable: true })
  entry.dispatchEvent(new Event('change'))
}
beforeEach(() => {
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal('IntersectionObserver', class { observe() {} unobserve() {} disconnect() {} })
  localStorage.clear()
  media.clear()
  vi.stubGlobal('matchMedia', (query: string) => {
    if (!media.has(query)) {
      const target = new EventTarget()
      const entry = Object.assign(target, { matches: false, media: query, onchange: null,
        addListener: vi.fn(), removeListener: vi.fn() }) as MediaQueryList
      media.set(query, entry)
    }
    return media.get(query)!
  })
})
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals() })
