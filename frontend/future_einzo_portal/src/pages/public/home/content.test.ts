import { describe, expect, it } from 'vitest'

import type { PublicPage } from '../../../api/types'
import { buildHomeView, safeUrl, sectionIds } from './content'

const base: PublicPage = { school: { name: 'Ideal', slug: 'ideal', mode: 'kindergarten', address: '' }, domain: null, logo: null, cover_photo: null, content: {} }

describe('buildHomeView', () => {
  it('uses the school name as the headline of an empty page and shows no optional sections', () => {
    const view = buildHomeView(base, 'bn')
    expect(view.headline).toBe('Ideal')
    expect(sectionIds(view).map((s) => s.key)).toEqual(['learning'])
  })

  it('does not mix languages inside one list', () => {
    const view = buildHomeView({ ...base, content: { bn: { faq: [{ question: 'প্রশ্ন', answer: 'উত্তর' }] }, en: { faq: [{ question: 'Q1', answer: 'A1' }, { question: 'Q2', answer: 'A2' }] } } }, 'bn')
    expect(view.faq).toEqual([{ question: 'প্রশ্ন', answer: 'উত্তর' }])
  })

  it('falls back to the other language when a list has only blank items', () => {
    const view = buildHomeView({ ...base, content: { bn: { stats: [{ value: '', label: '' }] }, en: { stats: [{ value: '240', label: 'Students' }] } } }, 'bn')
    expect(view.stats).toEqual([{ value: '240', label: 'Students' }])
  })

  it('never renders a non-http link', () => {
    expect(safeUrl('javascript:alert(1)')).toBeUndefined()
    expect(safeUrl(' https://ok.example ')).toBe('https://ok.example')
    const view = buildHomeView({ ...base, content: { contact: { map_url: 'javascript:alert(1)' }, social: [{ network: 'facebook', url: 'data:text/html,x' }] } }, 'en')
    expect(view.contact.mapUrl).toBeUndefined()
    expect(view.social).toEqual([])
  })

  it('ignores unknown class levels and sorts notices newest first', () => {
    const view = buildHomeView(
      { ...base, content: { grades: ['class_9', 'nursery'], en: { notices: [{ title: 'Old', date: '2026-01-01' }, { title: 'New', date: '2026-12-01' }] } } },
      'en',
    )
    expect(view.grades).toEqual(['nursery'])
    expect(view.notices.map((n) => n.title)).toEqual(['New', 'Old'])
  })

  it("uses the school's address when the page has none", () => {
    expect(buildHomeView({ ...base, school: { ...base.school, address: 'Sylhet' } }, 'en').contact.address).toBe('Sylhet')
  })
})
