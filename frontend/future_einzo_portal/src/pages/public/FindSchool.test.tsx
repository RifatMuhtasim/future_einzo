import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError } from 'axios'
import { Route, Routes, useLocation } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { pageApi } from '../../api/endpoints'
import type { PublicPage } from '../../api/types'
import { renderInTenant } from '../../test/fixtures'
import FindSchool from './FindSchool'

vi.mock('../../api/endpoints', () => ({ pageApi: { getPublic: vi.fn() } }))

const page = (domain: string | null): PublicPage => ({
  school: { name: 'Ideal', slug: 'ideal', mode: 'kindergarten', address: '' },
  domain,
  logo: null,
  cover_photo: null,
  content: {},
})

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

const assign = vi.fn()
beforeEach(() => {
  assign.mockReset()
  vi.mocked(pageApi.getPublic).mockReset()
  vi.stubGlobal('location', { ...window.location, protocol: 'https:', assign })
})
afterEach(() => vi.unstubAllGlobals())

async function search(name: string) {
  renderInTenant(
    <Routes>
      <Route path="/" element={<FindSchool />} />
      <Route path="*" element={<Where />} />
    </Routes>,
  )
  await userEvent.type(screen.getByLabelText('School address name'), name)
  await userEvent.click(screen.getByRole('button', { name: 'Go to school' }))
}

describe('school search on the shared host', () => {
  it("sends the visitor to the school's own domain, on the current protocol", async () => {
    vi.mocked(pageApi.getPublic).mockResolvedValue(page('www.idealschool.com'))
    await search('ideal')
    expect(pageApi.getPublic).toHaveBeenCalledWith('ideal')
    expect(assign).toHaveBeenCalledWith('https://www.idealschool.com/')
  })

  it('uses http for a development port when the page itself is on http', async () => {
    vi.stubGlobal('location', { ...window.location, protocol: 'http:', assign })
    vi.mocked(pageApi.getPublic).mockResolvedValue(page('localhost:5100'))
    await search('sunrise-kg')
    expect(assign).toHaveBeenCalledWith('http://localhost:5100/')
  })

  it('normalises what was typed (case and spaces) before looking the school up', async () => {
    vi.mocked(pageApi.getPublic).mockResolvedValue(page('www.idealschool.com'))
    await search('  IDEAL ')
    expect(pageApi.getPublic).toHaveBeenCalledWith('ideal')
  })

  it('opens the school at /<slug> on this host when it has no domain', async () => {
    vi.mocked(pageApi.getPublic).mockResolvedValue(page(null))
    await search('camp-light')
    expect(await screen.findByTestId('where')).toHaveTextContent('/camp-light')
    expect(assign).not.toHaveBeenCalled()
  })

  it('says so, and stays on the search, when no such school exists', async () => {
    vi.mocked(pageApi.getPublic).mockRejectedValue(new AxiosError('x', 'ERR_BAD_REQUEST', undefined, undefined, { status: 404 } as never))
    await search('nope')
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not find a school/i)
    expect(screen.queryByTestId('where')).not.toBeInTheDocument()
    expect(assign).not.toHaveBeenCalled()
  })

  it("falls back to the school's page here when the lookup fails for another reason (e.g. a network blip)", async () => {
    vi.mocked(pageApi.getPublic).mockRejectedValue(new AxiosError('x', 'ERR_NETWORK'))
    await search('ideal')
    expect(await screen.findByTestId('where')).toHaveTextContent('/ideal')
    expect(assign).not.toHaveBeenCalled()
  })
})
