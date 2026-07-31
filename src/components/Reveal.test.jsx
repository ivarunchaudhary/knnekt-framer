import { render, screen } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import Reveal from './Reveal.jsx'

describe('Reveal (reduced motion)', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
    })
  })

  it('renders children', () => {
    render(<Reveal><p>hello</p></Reveal>)
    expect(screen.getByText('hello')).toBeInTheDocument()
  })

  it('renders the requested element type', () => {
    const { container } = render(<Reveal as="section"><p>x</p></Reveal>)
    expect(container.querySelector('section')).toBeTruthy()
  })

  it('children are visible when motion is reduced', () => {
    render(<Reveal variant="rise"><p>visible</p></Reveal>)
    expect(screen.getByText('visible')).toBeVisible()
  })
})

describe('Reveal (animated)', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
    })
    window.IntersectionObserver = vi.fn(() => ({
      observe: vi.fn(),
      disconnect: vi.fn(),
      unobserve: vi.fn(),
    }))
  })

  afterEach(() => {
    vi.clearAllMocks()
    delete window.IntersectionObserver
  })

  it('renders the requested element type with animation enabled', () => {
    const { container } = render(<Reveal as="section"><p>x</p></Reveal>)
    expect(container.querySelector('section')).toBeTruthy()
  })

  it('children are present with animation enabled', () => {
    render(<Reveal variant="rise"><p>content</p></Reveal>)
    expect(screen.getByText('content')).toBeInTheDocument()
  })

  it('renders with fade variant and children', () => {
    render(<Reveal variant="fade"><p>fade-in</p></Reveal>)
    expect(screen.getByText('fade-in')).toBeInTheDocument()
  })
})
