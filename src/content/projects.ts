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
    context: 'Archived · CSE 332 capstone',
    course: 'CSE 332',
    period: 'Oct – Nov 2026',
    tech: ['D3.js', 'Leaflet', 'GeoJSON', 'JavaScript', 'Python'],
    summary: 'A single-screen geographic interface for exploring campus bus data: a Leaflet map linked to four coordinated D3 views.',
    cover: { src: '/projects/transit/overview-desktop.jpg', alt: 'The SBU Transit Analytics dashboard: a campus map with colored bus routes and GPS points on the left, a route delay comparison bar chart at top right, and a time-of-day delay line chart at bottom right.', caption: 'The full dashboard: the campus map beside linked delay charts.', width: 1440, height: 755 },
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
    linkNote: 'Archived project; the hosted demo is paused. The repository is private coursework. Screenshots preserve the interface.',
    gallery: [
      { src: '/projects/transit/brushed-desktop.jpg', alt: 'The same dashboard with an afternoon time range brushed on the time-of-day chart. The map now shows only the GPS points from that window, and the bar chart overlays that window’s delays on the faded full-day bars.', caption: 'Brushing a time range on the line chart highlights the matching GPS points on the map and updates the bar chart.', format: 'wide', width: 1440, height: 755 },
    ],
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
    context: 'Archived · Interactive decision game for CSE 312',
    period: 'Apr 2026',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase'],
    summary: 'A mobile-first game where left/right business choices shape four stats, with a class presentation dashboard.',
    cover: { src: '/projects/run-a-business/start-desktop.jpg', alt: 'The Run a Business start screen: a large title, Play and Presentation Mode buttons, and a card with a QR code for playing on a phone.', caption: 'The start screen, with a QR code so the audience can join from their phones.', width: 1440, height: 900 },
    coverMark: 'Left / Right',
    problem: 'A game for a class presentation: the audience plays on their phones while the presenter’s screen shows how the class played.',
    did: [
      'Built a mobile-first game in which left/right business choices apply formula-based effects to four stats that determine the ending.',
      'Stored each run in Firebase Realtime Database.',
      'Built a desktop host dashboard and a presentation mode that show class-wide averages, with a QR code so the audience could play.',
    ],
    decisions: [
      { title: 'Two choices at a time', body: 'Players pick between just two options at a time. Each choice applies formula-based effects to four stats, and those stats decide the ending.' },
      { title: 'A QR code on the presentation screen', body: 'Presentation mode shows a QR code so the audience could open the game on their own phones and play during the talk.' },
    ],
    result: 'Archived project. The game used Firebase to store completed runs and show class-wide averages during presentations. Screenshots and source code preserve the project; a public live demo is no longer offered.',
    links: [
      { label: 'Code', href: 'https://github.com/EricTLu/CSE-312-Project-Running-a-Business-' },
    ],
    gallery: [
      { src: '/projects/run-a-business/run-mobile.jpg', alt: 'A run in progress on a phone: a pixel-art runner on a two-lane road choosing between “Lower your prices” on the left and “Run targeted ads” on the right, with left and right arrow buttons and four stat bars below.', caption: 'A run on a phone: pick the left or right lane before each option.', format: 'mobile', width: 780, height: 1688 },
      { src: '/projects/run-a-business/presentation-desktop.jpg', alt: 'Presentation mode on slide 5 of 10, titled Data: total runs, average profit, visibility, dependence and strain, a live interpretation panel, and a QR code. All values are zero because no runs had come in when this was captured.', caption: 'Presentation mode’s live data slide, which fills with class-wide averages as runs come in (captured before any had).', format: 'wide', width: 1440, height: 900 },
    ],
  },
]

export const projectBySlug = (slug: string | undefined) => projects.find(project => project.slug === slug)
