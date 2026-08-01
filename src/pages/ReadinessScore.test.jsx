import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import ReadinessScore from './ReadinessScore.jsx'
import content from '../content.js'

beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  })
})

// The Readiness Score was a standalone app before it was merged in as a route.
// These guard the three things that merge had to change, each of which fails
// silently in a way a build would not catch.
describe('ReadinessScore page', () => {
  it('renders inside the .score CSS scope', () => {
    // Without this wrapper the page is unstyled, because every selector in
    // ReadinessScore.css is prefixed with `.score`.
    const { container } = render(<MemoryRouter><ReadinessScore /></MemoryRouter>)
    expect(container.querySelector('.score')).not.toBeNull()
  })

  it('opens on the identity screen with the display heading as its h1', () => {
    render(<MemoryRouter><ReadinessScore /></MemoryRouter>)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent).toMatch(/actually in your way/i)
    expect(screen.getByLabelText(/YOUR NAME/i)).toBeInTheDocument()
  })

  it('renders no nav or footer of its own', () => {
    // The site shell supplies both. The standalone app shipped its own, which
    // would double them up on this route.
    const { container } = render(<MemoryRouter><ReadinessScore /></MemoryRouter>)
    expect(container.querySelector('nav')).toBeNull()
    expect(container.querySelector('footer')).toBeNull()
  })
})

describe('Readiness Score entry points', () => {
  it('is reachable from the nav, the hero, [01] and the closing band', () => {
    const score = '/readiness-score'
    expect(content.nav.cta.href).toBe(score)
    expect(content.hero.ctaPrimary.href).toBe(score)
    expect(content.doors.footnote.cta.href).toBe(score)
    expect(content.finalCta.cta.href).toBe(score)
  })
})
