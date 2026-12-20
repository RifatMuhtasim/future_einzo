import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError } from 'axios'
import { beforeEach, expect, it, vi } from 'vitest'

import { pageApi } from '../../api/endpoints'
import { useAuth } from '../../auth/AuthContext'
import { renderInTenant } from '../../test/fixtures'
import LoginPage from './LoginPage'

vi.mock('../../api/endpoints', () => ({ pageApi: { getPublic: vi.fn() } }))
vi.mock('../../auth/AuthContext', () => ({ useAuth: vi.fn() }))

const login = vi.fn()
beforeEach(() => {
  login.mockReset()
  vi.mocked(useAuth).mockReturnValue({ account: null, login } as unknown as ReturnType<typeof useAuth>)
  vi.mocked(pageApi.getPublic).mockResolvedValue({
    school: { name: 'Ideal School', slug: 'ideal', mode: 'kindergarten', address: '' },
    domain: null,
    logo: null,
    cover_photo: null,
    content: {},
  })
})

async function signIn() {
  renderInTenant(<LoginPage />, { path: '/login' })
  await userEvent.type(await screen.findByLabelText('Email or phone number'), 'parent@ideal.example')
  await userEvent.type(screen.getByLabelText('Password'), 'wrong-password')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
}

it('shows one generic message whatever the server says, never which field was wrong', async () => {
  login.mockRejectedValue(new AxiosError('x', 'ERR_BAD_REQUEST', undefined, undefined, { status: 400, data: { detail: 'Password is wrong' } } as never))
  await signIn()
  expect(login).toHaveBeenCalledWith('ideal', 'parent@ideal.example', 'wrong-password')
  const alert = await screen.findByRole('alert')
  expect(alert).toHaveTextContent(/could not sign you in with those details/i)
  expect(alert).not.toHaveTextContent(/password is wrong/i)
})

it('says the connection failed (not "wrong details") when the network is down', async () => {
  login.mockRejectedValue(new AxiosError('x', 'ERR_NETWORK'))
  await signIn()
  expect(await screen.findByRole('alert')).toHaveTextContent(/could not reach the server/i)
})

it('names the school the visitor is signing in to', async () => {
  renderInTenant(<LoginPage />, { path: '/login' })
  expect((await screen.findAllByText('Ideal School')).length).toBeGreaterThan(0)
})
