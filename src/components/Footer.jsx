import content from '../content.js'

const MARK = '®'

export default function Footer() {
  const { ctaLabel, email, wordmark, tagline, columns, copyright } = content.footer

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__talk">
          <span className="footer__cta-label">{ctaLabel}</span>
          <a className="footer__email" href={`mailto:${email}`}>{email}</a>
        </div>

        <nav className="footer__columns" aria-label="Footer">
          {columns.map((column, i) => (
            <ul className="footer__column" key={i}>
              {column.map(link => {
                const external = link.href.startsWith('http')
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          ))}
        </nav>
      </div>

      {/* The live site sets the registered mark as its own 28px node beside
          the 116px wordmark, so it is split out rather than scaled with the
          rest of the string. */}
      <h2 className="footer__wordmark">
        {wordmark.endsWith(MARK) ? wordmark.slice(0, -MARK.length) : wordmark}
        {wordmark.endsWith(MARK) && <span className="footer__wordmark-mark">{MARK}</span>}
      </h2>

      {/* The HTML footer carries the tagline under the wordmark in place of
          the Framer template's "created by" credit, which is gone with it. */}
      <div className="footer__row">
        <span className="footer__tagline">{tagline}</span>
        <span className="footer__copyright">{copyright}</span>
      </div>
    </footer>
  )
}
