import useReducedMotion from '../hooks/useReducedMotion.js'

// The visible track holds two copies of `items` so the loop can tile
// seamlessly, and the whole track is aria-hidden — announcing each mantra
// twice would be worse than not announcing it at all. The accessible copy is
// therefore a separate visually-hidden list, rendered once.
//
// An earlier version put `aria-label` on this wrapper `<div>`. That does
// nothing: a plain div has an implicit generic role, which does not support
// naming, so every mantra was missing from the accessibility tree entirely.
export default function Marquee({ items, speed = 40 }) {
  const reduced = useReducedMotion()
  const track = [...items, ...items]

  return (
    <div className="marquee">
      <ul className="visually-hidden">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>

      <div
        className="marquee__track"
        style={reduced ? undefined : { animationDuration: `${speed}s` }}
        aria-hidden="true"
      >
        {track.map((item, i) => (
          <span className="marquee__item" key={i}>{item}</span>
        ))}
      </div>
    </div>
  )
}
