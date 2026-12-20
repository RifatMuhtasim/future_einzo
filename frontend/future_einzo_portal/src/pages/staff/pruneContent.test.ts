import { describe, expect, it } from 'vitest'

import { pruneContent } from './pruneContent'

describe('pruneContent', () => {
  it('drops blank rows, blank fields and empty sections before saving', () => {
    expect(
      pruneContent({
        theme: { accent: '' },
        grades: [],
        contact: { phone: ' ', email: 'a@b.example' },
        social: [{ network: 'facebook', url: '' }],
        en: {
          headline: '  Hello ',
          tagline: '',
          faq: [{ question: '', answer: '' }, { question: 'Q', answer: 'A' }],
          admission: { intro: '', steps: ['', 'Apply'], documents: [] },
          welcome: { name: '', role: '', message: '' },
        },
      }),
    ).toEqual({
      contact: { email: 'a@b.example' },
      en: { headline: 'Hello', faq: [{ question: 'Q', answer: 'A' }], admission: { steps: ['Apply'] } },
    })
  })
})
