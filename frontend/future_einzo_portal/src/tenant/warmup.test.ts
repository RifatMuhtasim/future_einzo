import { describe, expect, it } from 'vitest'

import { guessSlug } from './warmup'

describe('guessSlug', () => {
  it('uses the school this address resolved to last time', () => {
    expect(guessSlug('/', 'localhost:5100', 'localhost:5100 sunrise-kg')).toBe('sunrise-kg')
    expect(guessSlug('/login', 'www.ideal.example', 'www.ideal.example ideal')).toBe('ideal')
  })

  it('ignores a remembered school from another address', () => {
    expect(guessSlug('/', 'localhost:5101', 'localhost:5100 sunrise-kg')).toBeNull()
  })

  it('reads the slug from the path on the shared host, but never a route name', () => {
    expect(guessSlug('/camp-light/login', 'portal.example', null)).toBe('camp-light')
    for (const path of ['/', '/login', '/signup', '/app/students', '/bad%20slug']) expect(guessSlug(path, 'portal.example', null)).toBeNull()
  })
})
