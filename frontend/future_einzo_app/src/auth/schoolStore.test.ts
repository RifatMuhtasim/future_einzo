import { beforeEach, describe, expect, it } from 'vitest'

import { clearSchool, loadSchool, portalUrl, saveSchool, SCHOOL_STORAGE_KEY } from './schoolStore'

const SUNRISE = { slug: 'sunrise-kg', name: 'Sunrise Kindergarten', domain: 'localhost:5100' }

beforeEach(() => localStorage.clear())

describe('remembered school', () => {
  it('is empty until a school is chosen', () => {
    expect(loadSchool()).toBeNull()
  })

  it('saves under a clearly named key and loads it back', () => {
    saveSchool(SUNRISE)
    expect(localStorage.getItem('einzo_app_school')).not.toBeNull()
    expect(SCHOOL_STORAGE_KEY).toBe('einzo_app_school')
    expect(loadSchool()).toEqual(SUNRISE)
  })

  it('keeps a school that has no portal address', () => {
    saveSchool({ ...SUNRISE, domain: null })
    expect(loadSchool()).toEqual({ ...SUNRISE, domain: null })
  })

  it('removes the school', () => {
    saveSchool(SUNRISE)
    clearSchool()
    expect(loadSchool()).toBeNull()
  })

  it.each([
    ['not JSON', '{oops'],
    ['not an object', '"sunrise-kg"'],
    ['no slug', JSON.stringify({ name: 'Sunrise' })],
    ['blank name', JSON.stringify({ slug: 'a', name: '' })],
  ])('treats unreadable storage (%s) as "no school chosen" instead of crashing', (_label, raw) => {
    localStorage.setItem(SCHOOL_STORAGE_KEY, raw)
    expect(loadSchool()).toBeNull()
  })
})

describe('portalUrl', () => {
  it('uses https for a real domain and http for a local development address', () => {
    expect(portalUrl('www.idealschool.com')).toBe('https://www.idealschool.com/')
    expect(portalUrl('localhost:5100')).toBe('http://localhost:5100/')
  })

  it.each([null, '', 'javascript:alert(1)', 'evil.com/path', 'a b', 'x.com@evil.com'])(
    'gives no link for %j',
    (domain) => expect(portalUrl(domain)).toBeNull(),
  )
})
