import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { DOMAIN_TENANT, PATH_TENANT, makeAccount, renderInTenant } from '../test/fixtures'
import type { Tenant } from '../tenant/useTenant'
import { useAuth } from './AuthContext'
import { RequireRole, RequireSession } from './guards'

vi.mock('./AuthContext', () => ({ useAuth: vi.fn() }))

type AuthShape = Partial<ReturnType<typeof useAuth>>
const signedIn = (state: AuthShape) =>
  vi.mocked(useAuth).mockReturnValue({ account: null, loading: false, loadError: false, ...state } as ReturnType<typeof useAuth>)

/** A school's routes wired like App.tsx: staff screens and parent screens sit
 * under separate role guards, inside one session guard. */
function Routing({ base }: { base: string }) {
  return (
    <Routes>
      <Route path={`${base}/login`} element={<p>LOGIN PAGE</p>} />
      <Route path={`${base}/app`} element={<RequireSession />}>
        <Route element={<RequireRole roles={['owner', 'admin', 'teacher']} />}>
          <Route path="dashboard" element={<p>STAFF DASHBOARD</p>} />
          <Route path="students" element={<p>STUDENTS SCREEN</p>} />
        </Route>
        <Route element={<RequireRole roles={['owner', 'admin']} />}>
          <Route path="admissions" element={<p>ADMISSIONS SCREEN</p>} />
        </Route>
        <Route element={<RequireRole roles={['parent']} />}>
          <Route path="children" element={<p>CHILDREN SCREEN</p>} />
        </Route>
        <Route path="open" element={<p>ANY SIGNED-IN SCREEN</p>} />
      </Route>
    </Routes>
  )
}

const visit = (tenant: Tenant, path: string) =>
  renderInTenant(<Routing base={tenant.base} />, { tenant, path: `${tenant.base}${path}` })

beforeEach(() => vi.mocked(useAuth).mockReset())

describe('RequireSession', () => {
  it('shows a loading state while the stored token is being checked, not the login page', () => {
    signedIn({ loading: true })
    visit(DOMAIN_TENANT, '/app/open')
    expect(screen.getByText('Checking your session…')).toBeInTheDocument()
    expect(screen.queryByText('LOGIN PAGE')).not.toBeInTheDocument()
  })

  it('sends a signed-out visitor to the login page of this school', () => {
    signedIn({ account: null })
    visit(DOMAIN_TENANT, '/app/open')
    expect(screen.getByText('LOGIN PAGE')).toBeInTheDocument()
  })

  it('keeps the slug in the login redirect on the shared host', () => {
    signedIn({ account: null })
    visit(PATH_TENANT, '/app/open')
    expect(screen.getByText('LOGIN PAGE')).toBeInTheDocument() // matched /ideal/login
  })

  it("treats a session at a different school as signed out (login is per school)", () => {
    signedIn({ account: makeAccount('teacher', 'other-school') })
    visit(DOMAIN_TENANT, '/app/open')
    expect(screen.getByText('LOGIN PAGE')).toBeInTheDocument()
    expect(screen.queryByText('ANY SIGNED-IN SCREEN')).not.toBeInTheDocument()
  })

  it('lets a session for this school through', () => {
    signedIn({ account: makeAccount('teacher', 'ideal') })
    visit(DOMAIN_TENANT, '/app/open')
    expect(screen.getByText('ANY SIGNED-IN SCREEN')).toBeInTheDocument()
  })

  it('does NOT sign the user out when the server could not be reached: it explains and offers a retry', () => {
    signedIn({ account: null, loadError: true })
    visit(DOMAIN_TENANT, '/app/open')
    expect(screen.getByRole('alert')).toHaveTextContent(/could not reach the server/i)
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
    expect(screen.queryByText('LOGIN PAGE')).not.toBeInTheDocument()
  })
})

describe('RequireRole', () => {
  it('lets an allowed role in', () => {
    signedIn({ account: makeAccount('teacher') })
    visit(DOMAIN_TENANT, '/app/students')
    expect(screen.getByText('STUDENTS SCREEN')).toBeInTheDocument()
  })

  it('keeps a teacher out of a manager-only URL even when typed by hand (sent to their home)', () => {
    signedIn({ account: makeAccount('teacher') })
    visit(DOMAIN_TENANT, '/app/admissions')
    expect(screen.queryByText('ADMISSIONS SCREEN')).not.toBeInTheDocument()
    expect(screen.getByText('STAFF DASHBOARD')).toBeInTheDocument()
  })

  it.each(['owner', 'admin'] as const)('lets a %s open the manager-only screen', (role) => {
    signedIn({ account: makeAccount(role) })
    visit(DOMAIN_TENANT, '/app/admissions')
    expect(screen.getByText('ADMISSIONS SCREEN')).toBeInTheDocument()
  })

  it.each(['owner', 'admin', 'teacher'] as const)('sends a %s who opens a parent-only URL to the staff home', (role) => {
    signedIn({ account: makeAccount(role) })
    visit(DOMAIN_TENANT, '/app/children')
    expect(screen.queryByText('CHILDREN SCREEN')).not.toBeInTheDocument()
    expect(screen.getByText('STAFF DASHBOARD')).toBeInTheDocument()
  })

  it('sends a parent who opens a staff or manager URL to their children', () => {
    for (const path of ['/app/students', '/app/admissions']) {
      signedIn({ account: makeAccount('parent') })
      const { unmount } = visit(DOMAIN_TENANT, path)
      expect(screen.queryByText('STUDENTS SCREEN')).not.toBeInTheDocument()
      expect(screen.queryByText('ADMISSIONS SCREEN')).not.toBeInTheDocument()
      expect(screen.getByText('CHILDREN SCREEN')).toBeInTheDocument()
      unmount()
    }
  })

  it('keeps the slug prefix when redirecting on the shared host', () => {
    signedIn({ account: makeAccount('parent') })
    visit(PATH_TENANT, '/app/students')
    expect(screen.getByText('CHILDREN SCREEN')).toBeInTheDocument() // landed on /ideal/app/children
  })

  it('renders nothing for a missing account (RequireSession handles the redirect)', () => {
    signedIn({ account: null })
    const { container } = renderInTenant(
      <Routes><Route element={<RequireRole roles={['owner']} />}><Route path="/" element={<p>SECRET</p>} /></Route></Routes>,
    )
    expect(container).toBeEmptyDOMElement()
  })
})
