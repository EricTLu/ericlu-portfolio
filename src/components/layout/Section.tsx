import type { ComponentPropsWithoutRef } from 'react'
import { Container } from './Container'
type Props = ComponentPropsWithoutRef<'section'> & { labelledBy: string }
export function Section({ children, className = '', labelledBy, ...props }: Props) {
  return <section aria-labelledby={labelledBy} className={`section-space ${className}`} {...props}>
    <Container>{children}</Container>
  </section>
}
