import type { ComponentPropsWithoutRef } from 'react'
export function TextLink({ children, className = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a className={`text-link ${className}`} {...props}>{children}
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 19 19 5M5 5h14v14" /></svg>
  </a>
}
