import './Proof.css'

// One stat cell — the pair layout the bento uses in four different cards.
function Stat({ value, label, accent = false }) {
  return (
    <div className={`sec-proof__stat${accent ? ' sec-proof__stat--accent' : ''}`}>
      <b className="sec-proof__stat-value">{value}</b>
      <span className="sec-proof__stat-label">{label}</span>
    </div>
  )
}

// A Sprint founder's twelve weeks as the HTML's bento. Lives in its own file
// because it is rendered twice: inline under the carousel in [08], and again
// inside the overlay a founder's card opens.
export default function SprintBento({ founder, avatars, portraitNote, commitsLabel }) {
  return (
    <div className="sec-proof__bento">
      <div className="sec-proof__portrait">
        <img
          className="sec-proof__portrait-img"
          src={founder.portrait}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="sec-proof__portrait-flag">{founder.flag}</span>
        <span className="sec-proof__portrait-note">{portraitNote}</span>
      </div>

      <div className="sec-proof__bcol">
        <div className="sec-proof__bcard sec-proof__bcard--impact">
          <span className="sec-proof__avatars" aria-hidden="true">
            {avatars.map(src => (
              <img className="sec-proof__avatar" src={src} alt="" key={src} loading="lazy" decoding="async" />
            ))}
          </span>
          <h4 className="sec-proof__bcard-title">{founder.headline}</h4>
          <p className="sec-proof__bcard-body">{founder.desc}</p>
          <div className="sec-proof__stats sec-proof__stats--foot">
            <Stat value={founder.ei} label="Execution integrity" accent />
            <Stat value={founder.delta} label="Readiness points gained" />
          </div>
        </div>

        <div className="sec-proof__bcard">
          <div className="sec-proof__stats">
            <Stat value={founder.ideaToLive} label={founder.ideaLabel} />
            <Stat value={founder.readiness} label="Readiness score" />
          </div>
        </div>
      </div>

      <div className="sec-proof__bcol">
        <div className="sec-proof__bcard">
          <div className="sec-proof__stats">
            <Stat value={founder.topLeft.value} label={founder.topLeft.label} />
            <Stat value={founder.topRight.value} label={founder.topRight.label} accent />
          </div>
        </div>

        <figure className="sec-proof__bcard sec-proof__bcard--quote">
          <span className="sec-proof__qmark" aria-hidden="true">“</span>
          <blockquote className="sec-proof__quote">{founder.quote}</blockquote>
          <div className="sec-proof__commits">
            <span className="sec-proof__commits-cap">{commitsLabel}</span>
            <span className="sec-proof__commits-row">
              {founder.commits.map((kept, i) => (
                <span
                  className={`sec-proof__week${kept ? ' sec-proof__week--kept' : ' sec-proof__week--missed'}`}
                  key={i}
                  title={`Week ${i + 1}: ${kept ? 'kept' : 'missed'}`}
                />
              ))}
            </span>
          </div>
          <figcaption className="sec-proof__who">
            <span className="sec-proof__who-avatar" aria-hidden="true">{founder.initials}</span>
            <span className="sec-proof__who-meta">
              <span className="sec-proof__who-name">
                {founder.name} <span className="sec-proof__who-flag">· {founder.flag}</span>
              </span>
              <span className="sec-proof__who-role">{founder.role}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
