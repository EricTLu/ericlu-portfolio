export type Shot = { src: string; alt: string; caption: string; width: number; height: number; format?: 'wide' | 'mobile' }

export type Project = {
  slug: string
  title: string
  context: string
  /** Course code, when the project was coursework listed on the homepage. */
  course?: string
  period: string
  tech: readonly string[]
  /** One sentence for the project selector and homepage. */
  summary: string
  /** Real imagery for covers. Projects without screenshots show a typographic cover. */
  cover: Shot | null
  coverMark: string
  problem: string
  role?: string
  did: readonly string[]
  decisions: readonly { title: string; body: string }[]
  result: string
  links: readonly { label: string; href: string }[]
  /** Shown when a project has no public links, so the absence is explained rather than empty. */
  linkNote?: string
  credit?: string
  gallery: readonly Shot[]
}

export const projects: readonly Project[] = [
  {
    slug: 'campus-transit-dashboard',
    title: 'Campus Transit Analytics Dashboard',
    context: 'CSE 332 capstone',
    course: 'CSE 332',
    period: 'Oct – Nov 2026',
    tech: ['D3.js', 'Leaflet', 'GeoJSON', 'JavaScript', 'Python'],
    summary: 'A single-screen geographic interface for exploring campus bus data: a Leaflet map linked to four coordinated D3 views.',
    cover: null,
    coverMark: 'Map + 4 linked views',
    problem: 'Campus bus data comes from separate sources: live vehicle positions, arrival predictions, and a static schedule. This project brings them onto one screen for exploring routes, stops, and timing.',
    role: 'I designed the interface, collected the data, specified the requirements, directed iterative development, and validated the dashboard through browser testing and review of automated test results.',
    did: [
      'Collected 3,611 GPS observations from 24 vehicles over three sessions by polling the campus GTFS-Realtime feeds.',
      'Joined the observations to the static schedule, which matched 2,168 arrival predictions. Stale records were flagged, not imputed.',
      'Designed a Leaflet map of routes, stops, and GPS positions linked to four coordinated D3 views: box plots, a time-of-day chart, a scatterplot, and parallel coordinates.',
    ],
    decisions: [
      { title: 'Brushing and linking across every view', body: 'Selecting a range in one view highlights the same records on the map and in the other charts, so a pattern spotted in one view can be checked in the rest.' },
      { title: 'Scales that fit skewed delays', body: 'The delay data is skewed, so the charts use symlog axes and summarize with medians and interquartile ranges rather than means.' },
    ],
    result: 'A working single-screen dashboard built on 3,611 GPS observations and 2,168 matched arrival predictions, validated through browser testing and review of automated test results.',
    links: [],
    linkNote: 'The repository is private coursework, so there is no public code or live demo.',
    gallery: [],
  },
  {
    slug: 'drawing-by-drew',
    title: 'The Drew Gallery',
    context: 'Portfolio website for an artist and photographer',
    period: 'June 2026',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    summary: 'A responsive site that organizes an artist’s work into nine category galleries.',
    cover: { src: '/projects/drew/home-desktop.jpg', alt: 'The Drew Gallery homepage: a warm paper background, a large serif title, a pencil portrait, and photographs.', caption: 'The live homepage.', width: 1440, height: 1000 },
    coverMark: 'Drew',
    problem: 'An artist and photographer’s work spans drawing, painting, portraits, and photography. The site gives it one home, organized into nine category galleries.',
    did: [
      'Designed and built a responsive site with nine category galleries that share one layout and stylesheet.',
      'Implemented an image lightbox with keyboard navigation, and lazy-loaded the gallery images.',
      'Added a dark-mode toggle whose setting is saved across pages with localStorage.',
      'Published the site on GitHub Pages.',
    ],
    decisions: [
      { title: 'One layout for nine galleries', body: 'Every category page uses the same layout and stylesheet, so the galleries stay consistent and a style change applies everywhere at once.' },
      { title: 'A theme that follows you between pages', body: 'The dark-mode setting is stored in localStorage, so it carries across pages instead of resetting on each one.' },
    ],
    result: 'The site is live on GitHub Pages, and its code is public on GitHub.',
    links: [
      { label: 'Live site', href: 'https://drewdrawsofficial.github.io/The-Drew-Gallery/index.html' },
      { label: 'Code', href: 'https://github.com/drewdrawsofficial/The-Drew-Gallery' },
    ],
    credit: 'The artwork and photography are Drew’s. I designed and built the website.',
    gallery: [
      { src: '/projects/drew/categories-desktop.jpg', alt: 'The category index on desktop, with a preview image for each collection.', caption: 'The category index links each collection to its own gallery.', format: 'wide', width: 1440, height: 1000 },
      { src: '/projects/drew/categories-mobile.jpg', alt: 'The same category index on a 390-pixel-wide phone screen.', caption: 'On a phone, the index becomes a compact two-column grid.', format: 'mobile', width: 390, height: 844 },
      { src: '/projects/drew/lightbox-desktop.jpg', alt: 'A pencil portrait open in the site’s lightbox, with previous, next, and close controls.', caption: 'The lightbox, which also works with the arrow keys and Escape.', format: 'wide', width: 1440, height: 1000 },
    ],
  },
  {
    slug: 'run-a-business',
    title: 'Run a Business',
    context: 'Interactive decision game for CSE 312',
    period: 'Apr 2026',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase'],
    summary: 'A mobile-first game where left/right business choices shape four hidden stats, with a live dashboard for the class.',
    cover: null,
    coverMark: 'Left / Right',
    problem: 'A game for a class presentation: the audience plays on their phones while the presenter’s screen shows how the class played.',
    did: [
      'Built a mobile-first game in which left/right business choices apply formula-based effects to four hidden stats that determine the ending.',
      'Stored each run in Firebase Realtime Database.',
      'Built a desktop host dashboard and a presentation mode that show class-wide averages, with a QR code so the audience could play.',
    ],
    decisions: [
      { title: 'Choices, not numbers', body: 'Players only see two options at a time. Each choice applies formula-based effects to four hidden stats, and those stats decide the ending.' },
      { title: 'A QR code on the presentation screen', body: 'Presentation mode shows a QR code so the audience could open the game on their own phones and play during the talk.' },
    ],
    result: 'The game is live on Vercel. Runs are stored in Firebase, and presentation mode shows the class-wide averages.',
    links: [
      { label: 'Live demo', href: 'https://cse-312-project-running-a-business.vercel.app' },
      { label: 'Code', href: 'https://github.com/EricTLu/CSE-312-Project-Running-a-Business-' },
    ],
    gallery: [],
  },
]

export const projectBySlug = (slug: string | undefined) => projects.find(project => project.slug === slug)
