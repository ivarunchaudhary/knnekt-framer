import { render, screen, fireEvent, within } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import Proof from './Proof.jsx'
import content from '../content.js'

// Reduced motion throughout: Reveal then renders plain elements, so the tiles
// and the overlay are in the tree without waiting on any animation.
beforeEach(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  })
})

const { studio, sprint } = content.proof

const openFirstCase = () => {
  render(<Proof />)
  fireEvent.click(screen.getByRole('button', { name: new RegExp(studio.cases[0].name, 'i') }))
  return screen.getByRole('dialog')
}

describe('Proof', () => {
  it('gives every Studio case a tile that opens it', () => {
    render(<Proof />)
    for (const item of studio.cases) {
      expect(screen.getByRole('button', { name: new RegExp(item.name, 'i') })).toBeInTheDocument()
    }
  })

  // The refusal is the point of the case reader — if it opens without that
  // line, the section is a portfolio like any other.
  it('opens a case on its refusal', () => {
    const dialog = openFirstCase()
    expect(within(dialog).getByText(/what we refused to do/i)).toBeInTheDocument()
    expect(within(dialog).getByText(studio.cases[0].refused)).toBeInTheDocument()
  })

  // The Sprint carousel shows its own "n / 4" counter on the page behind, so
  // every position assertion here is scoped to the dialog.
  it('steps within the Studio collection and wraps', () => {
    const dialog = openFirstCase()
    fireEvent.keyDown(document, { key: 'ArrowRight' })
    expect(within(dialog).getByText(`2 / ${studio.cases.length}`)).toBeInTheDocument()

    // Backwards off the first case wraps to the last, never into the Sprint
    // founders — the two collections cycle independently.
    fireEvent.keyDown(document, { key: 'ArrowLeft' })
    fireEvent.keyDown(document, { key: 'ArrowLeft' })
    expect(within(dialog).getByText(`${studio.cases.length} / ${studio.cases.length}`))
      .toBeInTheDocument()
    expect(dialog).toHaveAccessibleName(new RegExp(studio.label, 'i'))
  })

  it('resets to the first case on R', () => {
    const dialog = openFirstCase()
    fireEvent.keyDown(document, { key: 'ArrowRight' })
    fireEvent.keyDown(document, { key: 'r' })
    expect(within(dialog).getByText(`1 / ${studio.cases.length}`)).toBeInTheDocument()
  })

  it('closes on Escape and unlocks the page', () => {
    openFirstCase()
    expect(document.body).toHaveClass('body-lock')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.body).not.toHaveClass('body-lock')
  })

  it('opens the Sprint founder in its own collection', () => {
    render(<Proof />)
    fireEvent.click(screen.getByRole('button', { name: new RegExp(sprint.openLabel, 'i') }))
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName(new RegExp(sprint.founders[0].name, 'i'))
    expect(within(dialog).getByText(`1 / ${sprint.founders.length}`)).toBeInTheDocument()
  })
})
