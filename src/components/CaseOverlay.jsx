import { useCallback, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './CaseOverlay.css'

// The full-screen case reader from the HTML's overlay system. It is a shell
// only: the caller owns which collection is open and where in it we are, which
// is what keeps Studio and Sprint cycling within themselves and never across —
// the arrow keys step the list that was opened, nothing else.
export default function CaseOverlay({
  label, modeLabel, index, total, onClose, onStep, onReset, children,
}) {
  const reduced = useReducedMotion()
  const closeRef = useRef(null)

  useEffect(() => {
    // Whatever opened the overlay gets focus back when it closes — otherwise
    // focus falls to the top of the document and the reader loses their place
    // in a page this long.
    const opener = document.activeElement
    closeRef.current?.focus()
    document.body.classList.add('body-lock')
    return () => {
      document.body.classList.remove('body-lock')
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') onStep(-1)
      else if (e.key === 'ArrowRight') onStep(1)
      else if (e.key === 'r' || e.key === 'R') onReset()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onStep, onReset])

  // Clicking the gutter either side of the content closes, as it does in the
  // HTML. The guard keeps clicks inside the case from bubbling into a close.
  const onBackdropClick = useCallback(e => {
    if (e.target === e.currentTarget) onClose()
  }, [onClose])

  const motionProps = reduced
    ? {}
    : {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 16 },
      transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
    }

  return (
    <motion.div
      className="case-ov"
      role="dialog"
      aria-modal="true"
      aria-label={label}
      {...motionProps}
    >
      {/* Lenis reads this attribute and leaves the overlay's own scrolling
          alone; without it the smooth-scroll wheel handler keeps driving the
          page underneath and the case never moves. */}
      <div className="case-ov__scroll" data-lenis-prevent onClick={onBackdropClick}>
        <div className="case-ov__inner">{children}</div>
      </div>

      <button
        type="button"
        ref={closeRef}
        className="case-ov__close"
        onClick={onClose}
        aria-label="Close case"
      >
        ✕
      </button>

      <div className="case-ov__nav">
        <span className="case-ov__mode">{modeLabel}</span>
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous case">‹</button>
        <span className="case-ov__pos" aria-live="polite">{index + 1} / {total}</span>
        <button type="button" onClick={() => onStep(1)} aria-label="Next case">›</button>
        <span className="case-ov__reset">Reset <b>R</b></span>
      </div>
    </motion.div>
  )
}
