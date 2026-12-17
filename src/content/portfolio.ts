export const portfolio = {
  name: 'Eric Lu',
  pitch: 'I design and build interactive, data-driven interfaces, especially maps and linked visualizations.',
  degree: 'B.S. in Computer Science, Stony Brook University',
  graduation: 'Expected May 2027',
  email: 'ericthanhlu@gmail.com',
  github: 'https://github.com/EricTLu',
  linkedin: 'https://www.linkedin.com/in/eric-lu-30b49a311',
  /** Public path of a résumé PDF without a phone number. The download only appears once this is set. */
  resume: null as string | null,
} as const

export const about = [
  'I’m a Computer Science student at Stony Brook University, graduating in May 2027.',
  'I build interfaces that make data easier to explore, especially maps and views that are linked to each other.',
  'I also enjoy graphic design, and it shapes how I think about what it is like to use the things I build.',
] as const

export const coursework = {
  term: 'Fall 2026',
  courses: [
    { code: 'CSE 332', title: 'Introduction to Visualization' },
    { code: 'CSE 351', title: 'Introduction to Data Science' },
    { code: 'CSE 316', title: 'Fundamentals of Software Development' },
    { code: 'CSE 320', title: 'Systems Fundamentals II' },
  ],
} as const

export const skills = [
  { group: 'Programming', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C'] },
  { group: 'Front-end development', items: ['HTML', 'CSS', 'React', 'Vite'] },
  { group: 'Visualization and data', items: ['D3.js', 'Leaflet', 'GeoJSON', 'pandas', 'NumPy', 'scikit-learn', 'Matplotlib', 'seaborn'] },
  { group: 'Tools and platforms', items: ['Git', 'GitHub', 'GitHub Pages', 'Firebase', 'Vercel', 'Jupyter'] },
] as const

export const honors = [
  { title: 'Valedictorian and Commencement Speaker', detail: 'Mount Vernon High School', date: 'June 2024' },
  { title: 'Harvard-Radcliffe Club of Westchester Award', detail: '', date: 'June 2023' },
  { title: 'Junior Achievement Ambassador', detail: 'Helped teach financial literacy workshops for 100+ elementary students', date: '2023 – 2024' },
] as const

export const navigation = [
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const
