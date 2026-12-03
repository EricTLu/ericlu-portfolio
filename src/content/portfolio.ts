export const portfolio = {
  name: 'Eric Lu',
  university: 'Stony Brook University',
  field: 'Computer Science',
  interests: ['Software engineering', 'Software development'],
  github: 'https://github.com/EricTLu',
} as const

// Candidate only: do not render as a completed project or infer contributions.
export const projectCandidates = [
  { name: 'DrawingByDrew', status: 'awaiting-verification' },
] as const

// Add navigation items only when their destinations are implemented.
export const navigation = [
  { label: 'Overview', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'GitHub', href: portfolio.github },
] as const
