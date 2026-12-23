// The bottom row of a tile is either a link somewhere on the page,
// or an "updated <date>" note. `kind` says which one it is, and
// TypeScript then knows which other fields exist (see WhatsNew.tsx).
export type TileFooter =
  | { kind: 'link'; href: string; text: string }
  | { kind: 'updated' } // shows LAST_UPDATED from site.ts

export type WhatsNewTile = {
  label: string         // small kicker, e.g. "Now" (CSS shows it in uppercase)
  title: string
  description?: string  // optional: the status tile has none
  tone: 'blue' | 'lime' // background color of the tile
  footer: TileFooter
}

export const WHATS_NEW: WhatsNewTile[] = [
  {
    label: 'Now',
    title: 'Co-tech lead, 826 Boston',
    description: 'Co-leading 5+ developers on a publishing platform for a youth writing nonprofit.',
    tone: 'blue',
    footer: { kind: 'link', href: '#experience', text: 'see experience' },
  },
  {
    label: 'Latest project',
    title: 'Hungry Husky',
    description: 'Dining hall menus and reviews, built with Flask and MySQL.',
    tone: 'blue',
    footer: { kind: 'link', href: '#projects', text: 'see projects' },
  },
  {
    label: 'Status',
    title: 'Enjoying playing crosswords and building component by component',
    tone: 'lime',
    footer: { kind: 'updated' },
  },
]
