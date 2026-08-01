import '@testing-library/jest-dom/vitest'

// jsdom has no IntersectionObserver. The Readiness Score page's own reveal
// helper constructs one on mount, so without this it throws during render.
// The stub never fires, which is the right default: elements stay in their
// pre-reveal state, and nothing under test depends on them animating in.
if (typeof globalThis.IntersectionObserver === 'undefined') {
  globalThis.IntersectionObserver = class {
    constructor(callback) { this.callback = callback }
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
  }
}
