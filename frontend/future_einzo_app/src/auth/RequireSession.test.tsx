import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'

import App from '../App'
import { setAuthToken } from '../api/client'
import { saveSchool } from './schoolStore'
import { refreshSession } from './session'

const SUNRISE = { slug: 'sunrise-kg', name: 'Sunrise Kindergarten', domain: null }

/** One marker per real screen, taken from the placeholder pages. */
const SCREENS = [
  ['/', 'Offline-first education app'],
  ['/students', 'roster UI goes here'],
  ['/sheets', 'sheet library goes here'],
  ['/scan', 'Scan Sheet'],
  ['/reports', 'progress reports go here'],
] as const

const visit = (url: string) =>
  renderToString(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={[url]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )

beforeEach(() => {
  localStorage.clear()
  refreshSession()
})

describe.each(SCREENS)('route %s', (url, marker) => {
  it('is blocked with no school chosen: the school-selection step shows instead', () => {
    const html = visit(url)
    expect(html).toContain('Select your school')
    expect(html).not.toContain(marker)
  })

  it('is blocked when a school is saved but nobody is signed in: the sign-in step shows', () => {
    saveSchool(SUNRISE)
    refreshSession()
    const html = visit(url)
    expect(html).toContain('Signing in to')
    expect(html).toContain('Sunrise Kindergarten')
    expect(html).not.toContain(marker)
  })

  it('opens when signed in', () => {
    saveSchool(SUNRISE)
    setAuthToken('tok')
    refreshSession()
    const html = visit(url)
    expect(html).toContain(marker)
    expect(html).not.toContain('Select your school')
    expect(html).not.toContain('Signing in to')
  })
})

describe('the app header', () => {
  it('shows no school name before one is chosen', () => {
    expect(visit('/')).not.toContain('Sunrise Kindergarten')
  })

  it('always shows the school name once chosen, with Sign out only while signed in', () => {
    saveSchool(SUNRISE)
    refreshSession()
    const signedOut = visit('/')
    expect(signedOut).toContain('Sunrise Kindergarten')
    expect(signedOut).not.toContain('Sign out')

    setAuthToken('tok')
    refreshSession()
    const signedIn = visit('/')
    expect(signedIn).toContain('Sunrise Kindergarten')
    expect(signedIn).toContain('Sign out')
  })
})

describe('unknown addresses', () => {
  it('are still behind the session guard', () => {
    const html = visit('/no/such/page')
    expect(html).toContain('Select your school')
  })
})
