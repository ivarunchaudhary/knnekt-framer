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

  it('links Book a Call to cal.com', () => {
    renderNav()
    const cta = screen.getByRole('link', { name: /book a call/i })
    expect(cta).toHaveAttribute('href', 'https://cal.com/knnekt-studio-c2igyl/30min')
  })

  it('opens the booking link in a new tab safely', () => {
    renderNav()
    const cta = screen.getByRole('link', { name: /book a call/i })
    expect(cta).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })
})
