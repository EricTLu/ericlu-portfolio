import { useTheme } from '../../app/theme/ThemeProvider'
import type { ThemePreference } from '../../app/theme/theme'
const choices: ThemePreference[] = ['light', 'dark', 'system']
export function ThemeControl() {
  const { preference, setPreference } = useTheme()
  return <div className="theme-control" role="group" aria-label="Color theme">
    {choices.map(choice => <button key={choice} type="button" aria-pressed={preference === choice}
      onClick={() => setPreference(choice)}>{choice[0].toUpperCase() + choice.slice(1)}</button>)}
  </div>
}
