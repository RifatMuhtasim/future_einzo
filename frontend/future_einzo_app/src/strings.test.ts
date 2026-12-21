import { describe, expect, it } from 'vitest'

import { fill } from './i18n'
import { bn, en } from './strings'

/** Every leaf of a dictionary as "path.to.key" -> text. */
function flatten(value: unknown, prefix = ''): Record<string, string> {
  if (typeof value === 'string') return { [prefix]: value }
  return Object.entries(value as Record<string, unknown>).reduce(
    (all, [key, child]) => ({ ...all, ...flatten(child, prefix ? `${prefix}.${key}` : key) }),
    {},
  )
}

const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()

describe('strings', () => {
  const english = flatten(en)
  const bangla = flatten(bn)

  it('has Bangla for every English string, and nothing extra', () => {
    expect(Object.keys(bangla).sort()).toEqual(Object.keys(english).sort())
  })

  it('has no blank text in either language', () => {
    for (const [key, text] of [...Object.entries(english), ...Object.entries(bangla)]) {
      expect(text.trim(), key).not.toBe('')
    }
  })

  it('uses the same {placeholders} in both languages', () => {
    for (const key of Object.keys(english)) {
      expect(placeholders(bangla[key]), key).toEqual(placeholders(english[key]))
    }
  })

  it('actually translates: no Bangla string is a copy of its English text (except names)', () => {
    const sameAllowed = new Set(['brand', 'language.en', 'language.bn'])
    for (const key of Object.keys(english)) {
      if (!sameAllowed.has(key)) expect(bangla[key], key).not.toBe(english[key])
    }
  })
})

describe('fill', () => {
  it('replaces named placeholders and leaves unknown ones alone', () => {
    expect(fill('{count} left, {missing}', { count: 3 })).toBe('3 left, {missing}')
  })
})
