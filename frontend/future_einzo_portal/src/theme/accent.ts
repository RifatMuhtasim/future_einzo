/** Per-school accent colour, made safe to use for white text and for links on
 * white: a school may pick any colour, but a very light one would make its
 * buttons unreadable, so it is darkened until it passes WCAG AA (4.5:1). */

export const DEFAULT_ACCENT = '#135f58'
const MIN_CONTRAST = 4.5

type Rgb = [number, number, number]

function parse(hex: string): Rgb | null {
  const match = /^#([0-9a-f]{6})$/i.exec(hex.trim())
  if (!match) return null
  const n = parseInt(match[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const toHex = (rgb: Rgb) => `#${rgb.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`

function luminance([r, g, b]: Rgb): number {
  const channel = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
}

/** Contrast ratio between two colours (1..21). */
export function contrast(a: string, b: string): number {
  const ca = parse(a)
  const cb = parse(b)
  if (!ca || !cb) return 1
  const [hi, lo] = [luminance(ca), luminance(cb)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** The colour to use for this school: its own accent, darkened in small steps
 * until white text on it (and it on white) reaches 4.5:1. Invalid or missing
 * values fall back to the platform teal. */
export function safeAccent(accent?: string | null): string {
  const rgb = accent ? parse(accent) : null
  if (!rgb) return DEFAULT_ACCENT
  let current: Rgb = rgb
  for (let step = 0; step < 40 && contrast(toHex(current), '#ffffff') < MIN_CONTRAST; step++) {
    current = current.map((c) => c * 0.94) as Rgb
  }
  return toHex(current)
}

/** Inline style that re-themes everything inside it (see --color-accent in index.css). */
export function accentStyle(accent?: string | null): React.CSSProperties {
  return { '--color-accent': safeAccent(accent) } as React.CSSProperties
}
