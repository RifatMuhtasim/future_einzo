import { describe, expect, it } from 'vitest'

import { fakeNetwork, path } from '../test/fakeNetwork'
import { findSchool, toSlug } from './schoolLookup'

const PAGE = {
  school: { name: 'Sunrise Kindergarten', slug: 'sunrise-kg', mode: 'kindergarten', address: 'Dhaka' },
  domain: 'localhost:5100',
}

describe('toSlug', () => {
  it('lowercases, trims and joins words with hyphens', () => {
    expect(toSlug('  Sunrise KG ')).toBe('sunrise-kg')
    expect(toSlug('sunrise   kg')).toBe('sunrise-kg')
  })
})

describe('findSchool', () => {
  it('uses the public school-page endpoint the portal uses, addressed by slug', async () => {
    const seen = fakeNetwork(() => ({ status: 200, data: PAGE }))
    const result = await findSchool('Sunrise KG')
    expect(path(seen[0])).toBe('/api/public/schools/sunrise-kg/page/')
    expect(seen[0].method).toBe('get')
    expect(result).toEqual({
      ok: true,
      school: { slug: 'sunrise-kg', name: 'Sunrise Kindergarten', domain: 'localhost:5100' },
      address: 'Dhaka',
    })
  })

  it('saves the slug the server reports, not the text that was typed', async () => {
    fakeNetwork(() => ({ status: 200, data: PAGE }))
    const result = await findSchool('SUNRISE-KG')
    expect(result.ok && result.school.slug).toBe('sunrise-kg')
  })

  it('does not search for an empty name', async () => {
    const seen = fakeNetwork(() => ({ status: 200, data: PAGE }))
    expect(await findSchool('   ')).toEqual({ ok: false, reason: 'notFound' })
    expect(seen).toHaveLength(0)
  })

  it('encodes the name so it cannot change the path', async () => {
    const seen = fakeNetwork(() => ({ status: 404 }))
    await findSchool('a/../b?x=1')
    expect(path(seen[0])).toBe('/api/public/schools/a%2F..%2Fb%3Fx%3D1/page/')
  })

  it('reports an unknown name', async () => {
    fakeNetwork(() => ({ status: 404, data: { detail: 'Not found.' } }))
    expect(await findSchool('nope')).toEqual({ ok: false, reason: 'notFound' })
  })

  it('reports no connection, never "not found"', async () => {
    fakeNetwork(() => 'network-error')
    expect(await findSchool('sunrise-kg')).toEqual({ ok: false, reason: 'offline' })
  })

  it('reports throttling and server trouble separately', async () => {
    fakeNetwork(() => ({ status: 429 }))
    expect(await findSchool('sunrise-kg')).toEqual({ ok: false, reason: 'throttled' })
    fakeNetwork(() => ({ status: 503 }))
    expect(await findSchool('sunrise-kg')).toEqual({ ok: false, reason: 'server' })
  })

  it('does not save a school from a payload it cannot read (e.g. an HTML error page)', async () => {
    fakeNetwork(() => ({ status: 200, data: '<html>proxy error</html>' }))
    expect(await findSchool('sunrise-kg')).toEqual({ ok: false, reason: 'server' })
  })
})
