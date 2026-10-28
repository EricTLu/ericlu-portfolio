import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { applyTheme, DARK_QUERY, parsePreference, readPreference, resolveTheme, THEME_KEY } from './theme'
import type { ResolvedTheme, ThemePreference } from './theme'

type ThemeContextValue = {
  preference: ThemePreference
  theme: ResolvedTheme
  setPreference: (value: ThemePreference) => void
}
const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: PropsWithChildren) {
  const [preference, setPreferenceState] = useState(readPreference)
  const [systemDark, setSystemDark] = useState(() => matchMedia(DARK_QUERY).matches)
  const theme = resolveTheme(preference, systemDark)
  useLayoutEffect(() => applyTheme(theme), [theme])
  useEffect(() => {
    const media = matchMedia(DARK_QUERY)
    const onSystemChange = () => setSystemDark(media.matches)
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_KEY || event.key === null) setPreferenceState(parsePreference(event.newValue))
    }
    onSystemChange()
    media.addEventListener('change', onSystemChange)
    window.addEventListener('storage', onStorage)
    return () => {
      media.removeEventListener('change', onSystemChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])
  function setPreference(value: ThemePreference) {
    setPreferenceState(value)
    try { localStorage.setItem(THEME_KEY, value) } catch { /* Theme still works for this visit. */ }
  }
  return <ThemeContext.Provider value={{ preference, theme, setPreference }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
