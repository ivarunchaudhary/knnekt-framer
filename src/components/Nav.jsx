import { Link } from 'react-router-dom'
import content from '../content.js'
import Pill from './Pill.jsx'

// The wordmark's logo mark: a filled disc with a white circle tangent to its
// upper right, measured ~25px across at x32 with the lettering starting at x61.
function LogoMark() {
  return (
    <svg className="nav__mark" viewBox="0 0 25 25" width="25" height="25" aria-hidden="true" focusable="false">
      <circle cx="12.5" cy="12.5" r="12.5" fill="currentColor" />
      <circle cx="19.3" cy="9.8" r="5.6" fill="var(--paper)" />
    </svg>
  )
}

export default function Nav() {
  const { wordmark, links, avatar, cta } = content.nav

  return (
    <nav className="nav">
      <Link to="/" className="nav__wordmark">
        <LogoMark />
        {wordmark}
      </Link>

      <ul className="nav__links">
        {links.map(link => (
          <li key={link.href}>
            {link.href.startsWith('#') ? (
              <a href={link.href} className="nav__link">
                {link.label}
                <sup className="nav__num">{link.num}</sup>
              </a>
            ) : (
              <Link to={link.href} className="nav__link">
                {link.label}
                <sup className="nav__num">{link.num}</sup>
              </Link>
            )}
          </li>
        ))}
      </ul>

      {/* Measured live (scripts/probe-range.mjs 40 140): a 42x42 avatar in a
          46px white ring at x1244 overlapping the CTA pill, which starts at
          x1260 and carries 48px of left padding to clear it; and a 20px white
          disc holding a small plus at x1280, straddling the seam between the
          two. The live DOM also carries a dark "NOW" chip below the avatar,
          but it renders clipped and is not visible on the page — so it is not
          reproduced here. Grouped so the nav's space-between still resolves to
          three parts. Both marks are decorative; the pill names the action. */}
      <div className="nav__actions">
        <span className="nav__avatar-wrap">
          <img className="nav__avatar" src={avatar} alt="" width="42" height="42" decoding="async" />
          <span className="nav__badge" aria-hidden="true">
            <svg viewBox="0 0 11 11" width="11" height="11" focusable="false">
              <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </span>
        <Pill href={cta.href} label={cta.label} variant="dark" />
      </div>
    </nav>
  )
}
