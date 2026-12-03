export type Project = {
  slug: string
  title: string
  status: 'Live website' | 'Details pending' | 'Concept stage'
  summary: string
  subtitle?: string
  gallery?: readonly { src: string; alt: string; caption: string; format: 'wide' | 'mobile'; width: number; height: number }[]
  technologies: readonly string[]
  sections: readonly { title: string; content: string | null }[]
  media: { kind: 'placeholder'; caption: string } | { kind: 'image'; src: string; alt: string }
  links: readonly { label: string; href: string }[]
}

export const projects: readonly Project[] = [
  {
    slug: 'drawing-by-drew', title: 'The Drew Gallery', subtitle: 'DrawingByDrew · Art & photography', status: 'Live website',
    summary: 'A digital home for drawings, paintings, portraits, and photography. An artwork-first portfolio built with the fundamentals of the web.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'JSON', 'GitHub Pages'],
    media: { kind: 'image', src: '/projects/drew/home-desktop.jpg', alt: 'The Drew Gallery homepage with a warm paper background, large serif title, pencil portrait and photographs.' },
    links: [
      { label: 'Visit live website', href: 'https://drewdrawsofficial.github.io/The-Drew-Gallery/index.html' },
      { label: 'View source on GitHub', href: 'https://github.com/drewdrawsofficial/The-Drew-Gallery' },
    ],
    sections: [
      { title: 'An artist’s work, in one place.', content: 'The Drew Gallery brings several creative practices into a single browsable collection. Visitors move from a curated homepage into dedicated categories for drawings, paintings, portraits, photography, and styled shoots. Bio and contact pages complete the experience.' },
      { title: 'Static pages. Direct paths.', content: 'Each collection has its own HTML page and URL. A shared stylesheet defines the visual system, while browser JavaScript adds interaction. The inspected public site uses no frontend framework or package build pipeline. This keeps delivery simple on GitHub Pages; the tradeoff is repeated markup and lightbox logic across gallery pages.' },
      { title: 'From collection to close-up.', content: 'Gallery images use native lazy loading. Selecting an image opens a lightbox whose active index wraps at either end of the collection. Previous and next controls, arrow-key navigation, and Escape dismissal provide multiple ways to explore. On narrow screens, gallery images switch to their natural proportions instead of maintaining a cropped desktop layout.' },
      { title: 'One palette, two atmospheres.', content: 'CSS custom properties define paper, ink, and accent colors. A root-level dark-mode class changes those roles throughout the site. The selected theme is saved in localStorage and applied by an inline head script before the deferred toggle script initializes the control.' },
      { title: 'Content with a fallback.', content: 'The contact page starts with usable HTML content, then fetches a JSON file and updates marked elements. If that request fails, the original content remains. A Git Gateway CMS configuration is also present, but a functioning editor or publishing workflow has not been verified and is not claimed here.' },
      { title: 'My role & lessons learned', content: 'Eric’s responsibilities, implementation ownership, timeline, and personal lessons are awaiting confirmation. This case study describes the verified website and source code; it does not attribute all of that work to Eric. No traffic, performance improvement, or business outcome is claimed.' },
    ],
    gallery: [
      { src: '/projects/drew/categories-desktop.jpg', alt: 'Desktop portfolio category page showing artwork and photography collections.', caption: 'A visual index connects each medium to its own gallery.', format: 'wide', width: 1440, height: 1000 },
      { src: '/projects/drew/categories-mobile.jpg', alt: 'The same category page on a 390-pixel-wide mobile viewport.', caption: 'On mobile, the category index becomes a compact two-column composition.', format: 'mobile', width: 390, height: 844 },
      { src: '/projects/drew/lightbox-desktop.jpg', alt: 'A pencil portrait opened in the live website’s image lightbox.', caption: 'A closer look: the live lightbox with previous, next, and close controls.', format: 'wide', width: 1440, height: 1000 },
    ],
  },
  {
    slug: 'monster-catching-rpg', title: 'Pokémon Platinum — C Programming Study', status: 'Concept stage',
    summary: 'A planned, unofficial, noncommercial fan programming study inspired by Pokémon Platinum, using C. Concept stage; no playable build is available.',
    technologies: ['C (planned)'], media: { kind: 'placeholder', caption: 'Concept only · no gameplay imagery' }, links: [],
    sections: [
      { title: 'Overview & purpose', content: 'An unofficial, noncommercial fan programming study inspired by Pokémon Platinum, planned in C. Pokémon belongs to its respective owners. Scope and implementation have not yet been defined.' },
      { title: 'My contributions', content: null },
      { title: 'Engineering decisions & challenges', content: null },
      { title: 'Results & lessons learned', content: null },
    ],
  },
]
