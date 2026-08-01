import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import Nav from './Nav.jsx'

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  })
})

const renderNav = () => render(<MemoryRouter><Nav /></MemoryRouter>)

describe('Nav', () => {
  it('renders the wordmark', () => {
    renderNav()
    expect(screen.getByText(/KNNEKT/i)).toBeInTheDocument()
  })

  it('links the CTA to the Readiness Score', () => {
    renderNav()
    const cta = screen.getByRole('link', { name: /take the score/i })
    expect(cta).toHaveAttribute('href', '/readiness-score')
  })

  // The CTA used to be an external cal.com booking link. It now points at a
  // route on this site, so it must NOT open in a new tab.
  it('keeps the CTA in the same tab', () => {
    renderNav()
    const cta = screen.getByRole('link', { name: /take the score/i })
    expect(cta).not.toHaveAttribute('target')
  })
})
