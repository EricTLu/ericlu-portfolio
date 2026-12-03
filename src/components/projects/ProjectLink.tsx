import { useEffect, useState } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

export function ProjectLink(props: LinkProps) {
  const [reduce, setReduce] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return <Link {...props} viewTransition={!reduce} />
}
