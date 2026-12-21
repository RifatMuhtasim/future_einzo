import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes, useLocation } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { pageApi } from '../../api/endpoints'
import type { PublicPage } from '../../api/types'
import { useAuth } from '../../auth/AuthContext'
import { I18nProvider } from '../../i18n/I18nContext'
import { DOMAIN_TENANT, PATH_TENANT, renderInTenant } from '../../test/fixtures'
import type { Tenant } from '../../tenant/useTenant'
import SchoolHome from './SchoolHome'

vi.mock('../../api/endpoints', () => ({ pageApi: { getPublic: vi.fn() } }))
vi.mock('../../auth/AuthContext', () => ({ useAuth: vi.fn() }))

const school = { name: 'Ideal School', slug: 'ideal', mode: 'kindergarten', address: 'Dhaka' }

/** A page saved before the new sections existed: only headline/about/activities. */
const OLD_PAGE: PublicPage = {
  school,
  domain: null,
  logo: null,
  cover_photo: null,
  content: {
    en: { headline: 'Welcome to Ideal', about: 'We teach.', activities: [{ title: 'Drawing', description: 'Weekly art' }] },
    bn: { headline: 'আইডিয়ালে স্বাগতম' },
  },
}

const FULL_PAGE: PublicPage = {
  ...OLD_PAGE,
  content: {
    theme: { accent: '#1d4ed8' },
    grades: ['class_1', 'play'],
    contact: { phone: '+880 1711-000000', email: 'hi@ideal.example', map_url: 'https://maps.example/ideal' },
    en: {
      ...OLD_PAGE.content.en,
      faq: [{ question: 'Do children need a tablet?', answer: 'No.' }],
      notices: [{ title: 'Admissions open', date: '2027-01-10' }],
      admission: { steps: ['Create an account'], documents: ['Birth certificate'] },
    },
    bn: { headline: 'আইডিয়ালে স্বাগতম', faq: [{ question: 'ট্যাবলেট লাগবে?', answer: 'না।' }] },
  },
  gallery: [{ id: 'p1', url: 'http://api.test/a.jpg', thumbnail: 'http://api.test/a.webp', width: 1200, height: 800, caption: { bn: '', en: 'Art day' } }],
}

function Where() {
  return <p data-testid="where">{useLocation().pathname}</p>
}

async function show(page: PublicPage, tenant: Tenant = DOMAIN_TENANT, locale: 'en' | 'bn' = 'en') {
  vi.mocked(pageApi.getPublic).mockResolvedValue(page)
  renderInTenant(
    <I18nProvider initial={locale}>
      <Routes>
        <Route path={tenant.base || '/'} element={<SchoolHome />} />
        <Route path="*" element={<Where />} />
      </Routes>
    </I18nProvider>,
    { tenant, path: tenant.base || '/' },
  )
  await screen.findByRole('heading', { level: 1 })
}

const footer = () => screen.getByRole('contentinfo')
const main = () => within(screen.getByRole('main'))

beforeEach(() => {
  vi.mocked(pageApi.getPublic).mockReset()
  vi.mocked(useAuth).mockReturnValue({ account: null } as ReturnType<typeof useAuth>)
})

describe('footer sign-in links', () => {
  it('point at /login on a school-owned domain', async () => {
    await show(OLD_PAGE, DOMAIN_TENANT)
    expect(within(footer()).getByRole('link', { name: /teacher login/i })).toHaveAttribute('href', '/login?as=staff')
    expect(within(footer()).getByRole('link', { name: /parent login/i })).toHaveAttribute('href', '/login?as=parent')
  })

  it('keep the school slug on the shared host', async () => {
    await show(OLD_PAGE, PATH_TENANT)
    expect(within(footer()).getByRole('link', { name: /teacher login/i })).toHaveAttribute('href', '/ideal/login?as=staff')
    expect(within(footer()).getByRole('link', { name: /parent login/i })).toHaveAttribute('href', '/ideal/login?as=parent')
  })

  it("land on this school's login page when clicked", async () => {
    await show(OLD_PAGE, PATH_TENANT)
    await userEvent.click(within(footer()).getByRole('link', { name: /teacher login/i }))
    expect(await screen.findByTestId('where')).toHaveTextContent('/ideal/login')
  })
})

describe('optional sections', () => {
  it('renders a page saved before the new sections, hiding everything it does not have', async () => {
    await show(OLD_PAGE)
    expect(screen.getByRole('heading', { level: 1, name: 'Welcome to Ideal' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About us' })).toBeInTheDocument()
    expect(screen.getByText('Drawing')).toBeInTheDocument()
    for (const name of ['Gallery', 'Notices and news', 'Frequently asked questions', 'Admission', 'Our mission']) {
      expect(main().queryByRole('heading', { name })).not.toBeInTheDocument()
    }
    expect(screen.queryByRole('region', { name: 'At a glance' })).not.toBeInTheDocument()
    // The school's address is still a contact detail.
    expect(main().getByRole('heading', { name: 'Contact' })).toBeInTheDocument()
  })

  it('shows each section once it has content', async () => {
    await show(FULL_PAGE)
    for (const name of ['Gallery', 'Notices and news', 'Frequently asked questions', 'Admission', 'Contact']) {
      expect(main().getByRole('heading', { name, level: 2 })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Art day' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /open in maps/i })).toHaveAttribute('href', 'https://maps.example/ideal')
    // Classes are listed youngest first, whatever order they were saved in.
    const classes = within(screen.getByRole('region', { name: 'Programs and classes' })).getAllByRole('listitem').map((li) => li.textContent)
    expect(classes.slice(0, 2)).toEqual(['Play', 'Class 1'])
  })

  it('applies the school accent to the page', async () => {
    await show(FULL_PAGE)
    expect(document.getElementById('top')?.style.getPropertyValue('--color-accent')).toBe('#1d4ed8')
  })
})

describe('languages', () => {
  it('falls back field by field to the other language', async () => {
    await show(OLD_PAGE, DOMAIN_TENANT, 'bn')
    // Bangla headline exists; "about" only exists in English, so English shows.
    expect(screen.getByRole('heading', { level: 1, name: 'আইডিয়ালে স্বাগতম' })).toBeInTheDocument()
    expect(screen.getByText('We teach.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'আমাদের সম্পর্কে' })).toBeInTheDocument()
  })

  it('switches language from the header and remembers it', async () => {
    await show(FULL_PAGE, DOMAIN_TENANT, 'en')
    expect(screen.getByText('Do children need a tablet?')).toBeInTheDocument()
    await userEvent.click(screen.getAllByRole('button', { name: 'বাংলা' })[0])
    expect(await screen.findByText('ট্যাবলেট লাগবে?')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('bn')
    expect(localStorage.getItem('future_einzo_portal_locale')).toBe('bn')
  })
})

it('shows a clear message when the school does not exist', async () => {
  vi.mocked(pageApi.getPublic).mockRejectedValue(new Error('404'))
  renderInTenant(<SchoolHome />)
  expect(await screen.findByRole('heading', { name: 'School not found' })).toBeInTheDocument()
})
