import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import Counter from './Counter.jsx'

describe('Counter (reduced motion)', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({
      matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
    })
  })

  it('renders the final value immediately when motion is reduced', () => {
    render(<Counter value={92} suffix="%" />)
    expect(screen.getByText('92%')).toBeInTheDocument()
  })

  it('renders the suffix', () => {
    render(<Counter value={34} suffix="x" />)
    expect(screen.getByText('34x')).toBeInTheDocument()
  })
})

describe('Counter (animated)', () => {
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
    delete window.IntersectionObserver
  })

  it('renders 0 initially when motion is not reduced', () => {
    render(<Counter value={92} suffix="%" />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('cancels the pending animation frame when unmounted mid-flight', () => {
    let ioCallback
    window.IntersectionObserver = class {
      constructor(cb) { ioCallback = cb }
      observe() {}
      unobserve() {}
      disconnect() {}
    }

    const FRAME_ID = 4242
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(FRAME_ID)
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame')

    const { unmount } = render(<Counter value={92} suffix="%" />)

    // drive the observer so the component enters its animated branch
    act(() => { ioCallback([{ isIntersecting: true }]) })
    expect(rafSpy).toHaveBeenCalled()

    unmount()
    expect(cancelSpy).toHaveBeenCalledWith(FRAME_ID)

    rafSpy.mockRestore()
    cancelSpy.mockRestore()
  })

  it('renders the requested element type with animation enabled', () => {
    const { container } = render(<Counter value={50} suffix="px" />)
    expect(container.querySelector('span')).toBeTruthy()
  })
})
