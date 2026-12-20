import { describe, expect, it } from 'vitest'

import { DEFAULT_ACCENT, contrast, safeAccent } from './accent'

describe('safeAccent', () => {
  it('keeps a dark enough colour as it is', () => {
    expect(safeAccent('#1d4ed8')).toBe('#1d4ed8')
  })

  it('darkens a light colour until white text on it passes WCAG AA', () => {
    for (const light of ['#ffd700', '#e8590c', '#ffffff', '#7dd3fc']) {
      const used = safeAccent(light)
      expect(contrast(used, '#ffffff')).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('falls back to the platform colour for missing or invalid values', () => {
    for (const bad of [undefined, '', 'red', '#123', 'javascript:x']) expect(safeAccent(bad)).toBe(DEFAULT_ACCENT)
  })

  it('the default itself passes AA', () => {
    expect(contrast(DEFAULT_ACCENT, '#ffffff')).toBeGreaterThanOrEqual(4.5)
  })
})
