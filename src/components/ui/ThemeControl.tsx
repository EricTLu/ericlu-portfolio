import { useEffect, useId, useRef, useState } from 'react'
import { useTheme } from '../../app/theme/ThemeProvider'
import type { ThemePreference } from '../../app/theme/theme'
const choices: ThemePreference[] = ['light', 'dark', 'system']
export function ThemeControl() {
  const { preference, setPreference } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => {
    const close = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false) }
    const closeOnFocus = (event: FocusEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', closeOnFocus)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('focusin', closeOnFocus) }
  }, [])
  return <div ref={ref} className="theme-picker" onKeyDown={event => {
    if (event.key === 'Escape' && open) { event.stopPropagation(); setOpen(false); button.current?.focus() }
  }}>
    <button ref={button} type="button" className="theme-trigger" aria-label={`Color theme: ${preference}`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" /></svg>
      <span>Theme</span>
    </button>
    <div id={id} hidden={!open} className="theme-options" role="group" aria-label="Color theme">
      {choices.map(choice => <button key={choice} type="button" aria-pressed={preference === choice} onClick={() => {setPreference(choice);setOpen(false);button.current?.focus()}}>{choice[0].toUpperCase() + choice.slice(1)}<span aria-hidden="true">{preference === choice ? '•' : ''}</span></button>)}
    </div>
  </div>
}
