import React, { useEffect, useRef, useState } from 'react'
import { CONFIG, PILLARS, Q, SEC_LABEL, ARCH, NECK, POINTS, VERDICT, GATE_COPY } from '../score/data.js'
import { compute, postIdentity, postResult, downloadReport, validEmail } from '../score/scoring.js'
import './ReadinessScore.css'

/* ---------- live raw totals from answers ---------- */
function liveRaw(ans) {
  const raw = [0, 0, 0, 0, 0, 0]
  Q.forEach((q, i) => { if (typeof q.p === 'number' && ans[i] !== null) raw[q.p] += q.o[ans[i]][1] })
  return raw
}

/* ---------- scroll reveal ---------- */
function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect() }
    }, { threshold: 0.14 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={'reveal ' + className + (inView ? ' in' : '')} style={{ transitionDelay: delay + 'ms' }}>{children}</Tag>
}

/* ---------- chrome ---------- */
function SectionHead() {
  return (
    <Reveal className="sec-head mono">
      <span>[02]</span>
      <span className="sh-mid">// THE INSTRUMENT</span>
      <span className="sh-right">SIX PILLARS, ONE VERDICT</span>
    </Reveal>
  )
}

/* ---------- section ticker (8 segments) ---------- */
function Ticker({ sec }) {
  return (
    <div className="ticker-row">
      <div className="ticker">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className={'tick' + (i < sec ? ' done' : i === sec ? ' here' : '')} />
        ))}
      </div>
      <div className="mono ticker-cap">{SEC_LABEL[Math.min(sec, 7)].toUpperCase()}</div>
    </div>
  )
}

/* ---------- identity ---------- */
function Identity({ onNext }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [err, setErr] = useState(false)
  const ok = name.trim().length > 1 && validEmail(email)
  return (
    <div className="pad">
      <div className="eyebrow mono st" style={{ '--i': 0 }}>// BEFORE YOU BEGIN</div>
      <h2 className="screen-h st" style={{ '--i': 1 }}>First, who are we scoring?</h2>
      <p className="subhint st" style={{ '--i': 2 }}>Your report comes back to this address.</p>
      <div className="fields st" style={{ '--i': 3 }}>
        <div className="field">
          <label className="mono" htmlFor="f-name">YOUR NAME</label>
          <input id="f-name" type="text" autoComplete="name" spellCheck="false" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="field">
          <label className="mono" htmlFor="f-email">EMAIL</label>
          <input id="f-email" type="email" autoComplete="email" spellCheck="false" className={err ? 'err' : ''} value={email}
            onChange={e => { setErr(false); setEmail(e.target.value) }} />
        </div>
      </div>
      <div className="st" style={{ '--i': 4 }}>
        <button className="btn-dark" disabled={!ok} onClick={() => {
          if (!validEmail(email)) { setErr(true); return }
          onNext({ name: name.trim(), email: email.trim().toLowerCase() })
        }}>Continue <span className="arw">→</span></button>
      </div>
      <p className="micro st" style={{ '--i': 5 }}>We'll send your report here. One email, and only if you ask for it.<br />
        Answer honestly rather than optimistically — the score is only ever as precise as you are.</p>
    </div>
  )
}

/* ---------- live mini pillars readout ---------- */
function MiniPillars({ raw }) {
  const total = Math.round(raw.reduce((a, b) => a + b, 0) / 120 * 100)
  return (
    <aside className="readout-side">
      <div className="eyebrow mono">// YOUR READOUT</div>
      <p className="readout-lede">Six pillars, building as you answer. Empty columns stay empty — that's the point.</p>
      <div className="mini-pillars">
        {PILLARS.map((p, i) => (
          <div className="mp" key={p.key}>
            <span className="mnum mono">{raw[i]}</span>
            <div className="mtrack"><div className="mfill" style={{ height: (raw[i] / 20 * 100) + '%' }} /></div>
            <span className="mlab mono">{p.name.split(' ')[1].slice(0, 4).toUpperCase()}</span>
          </div>
        ))}
      </div>
      <div className="run-total mono">RUNNING TOTAL: <b>{total}</b> / 100</div>
    </aside>
  )
}

/* ---------- question screen ---------- */
function Question({ cur, ans, onPick, onBack }) {
  const q = Q[cur]
  const eyebrow = q.eyebrow
    ? q.eyebrow.toUpperCase()
    : `${SEC_LABEL[q.sec].toUpperCase()}  ·  ${PILLARS[q.p].name.toUpperCase()}${q.sub ? '  ·  ' + q.sub.toUpperCase() : ''}`
  return (
    <div className="q-grid">
      <div className="q-left" key={cur}>
        <div className="q-progress mono">
          <span>QUESTION {String(cur + 1).padStart(2, '0')} / {Q.length}</span>
          <span className="qbar"><i style={{ width: (cur / Q.length * 100) + '%' }} /></span>
        </div>
        <div className="eyebrow mono st" style={{ '--i': 0 }}>// {eyebrow}</div>
        <div className="q-text st" style={{ '--i': 1 }}>{q.q}</div>
        {q.h ? <p className="subhint st" style={{ '--i': 2 }}>{q.h}</p> : null}
        <div className="q-opts">
          {q.o.map((o, i) => (
            <button key={i} className={'q-opt st' + (ans[cur] === i ? ' sel' : '')} style={{ '--i': i + 2 }} onClick={() => onPick(i)}>
              <span className="oi mono">{String.fromCharCode(65 + i)}</span>
              <span>{o[0]}</span>
            </button>
          ))}
        </div>
        <div className="q-nav st" style={{ '--i': 6 }}>
          {cur > 0 ? <button className="q-back" onClick={onBack}>← Back</button> : <span />}
          <span className="mono q-hint-r">PICK THE HONEST ANSWER</span>
        </div>
      </div>
      <MiniPillars raw={liveRaw(ans)} />
    </div>
  )
}

/* ---------- opt-in ---------- */
function OptIn({ onBack, onNext }) {
  const [checked, setChecked] = useState(false)
  return (
    <div className="pad">
      <div className="eyebrow mono st" style={{ '--i': 0 }}>// BEFORE YOUR RESULT</div>
      <h2 className="screen-h st" style={{ '--i': 1 }}>One last thing.</h2>
      <p className="subhint st" style={{ '--i': 2 }}>Nothing is sold in here. Ever.</p>
      <label className="optin st" style={{ '--i': 3 }}>
        <input type="checkbox" checked={checked} onChange={e => setChecked(e.target.checked)} />
        <span className="box" aria-hidden="true" />
        <span>Add me to the Konnekt founder community. Insights, what other founders are working through, and what's changing in the market. Nothing to buy.</span>
      </label>
      <div className="optin-acts st" style={{ '--i': 4 }}>
        <button className="btn-dark" onClick={() => onNext(checked)}>See my result <span className="arw">→</span></button>
        <button className="q-back" onClick={onBack}>← Back</button>
      </div>
    </div>
  )
}

/* ---------- calculating ---------- */
function Calculating() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setN(v => (v + 1) % 4), 260)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="calc">
      <p className="mono calc-line">SCORING{'.'.repeat(n)}</p>
    </div>
  )
}

/* ---------- result ---------- */
function useCountUp(target) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let v = 0
    const tick = setInterval(() => {
      v += Math.max(1, Math.ceil((target - v) / 8))
      if (v >= target) { v = target; clearInterval(tick) }
      setN(v)
    }, 28)
    return () => clearInterval(tick)
  }, [target])
  return n
}

function Result({ R, identity, optin }) {
  const num = useCountUp(R.overall)
  const [barsIn, setBarsIn] = useState(false)
  useEffect(() => { const t = setTimeout(() => setBarsIn(true), 350); return () => clearTimeout(t) }, [])

  const scaler = R.arch === 'Scaler'
  const spread = Math.max(...R.pct) - Math.min(...R.pct)
  const flat = scaler && spread < 8
  const weak = PILLARS.map((p, i) => i).filter(i => R.pct[i] < 65)
  const pointsList = weak.length ? weak : (flat ? [] : [R.primary])
  const D = VERDICT[R.route].door
  const band = VERDICT[R.route].band
  const gatesToShow = R.gates.filter(x => GATE_COPY[x])
  const unlockStr = R.unlock.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="result">
      <div className="r-glow" aria-hidden="true" />
      <div className="pad r-pad">
        <div className="eyebrow mono lime st" style={{ '--i': 0 }}>// YOUR ARCHETYPE</div>
        <h2 className="r-arch st" style={{ '--i': 1 }}>{ARCH[R.arch].name}</h2>
        <p className="r-archsub st" style={{ '--i': 2 }}>{ARCH[R.arch].sub}</p>

        {(!flat) && (
          <div className="neck st" style={{ '--i': 3 }}>
            <div className="neck-eye mono lime">{scaler ? '✓ RELATIVE WEAKEST' : '✓ PRIMARY CONSTRAINT'}</div>
            <div className="neck-name">{PILLARS[R.primary].name}</div>
            <p>{scaler
              ? 'Nothing here is holding you back. This is simply the pillar with the least room left, and it is where capacity would go first.'
              : NECK[PILLARS[R.primary].key] + ' Everything else currently depends on improving this.'}</p>
          </div>
        )}
        {R.secondary !== null && (
          <div className="neck sec st" style={{ '--i': 4 }}>
            <div className="neck-eye mono">✓ SECONDARY CONSTRAINT</div>
            <div className="neck-name">{PILLARS[R.secondary].name}</div>
          </div>
        )}

        <div className="r-readout st" style={{ '--i': 4 }}>
          {R.pct.map((v, k) => {
            const strong = R.raw[k] >= 13
            return (
              <div className="col" key={k}>
                <div className={'val mono' + (strong ? ' filled' : '') + (barsIn ? ' vin' : '')} style={{ transitionDelay: (k * 55 + 400) + 'ms' }}>{v}%</div>
                <div className={'bar' + (strong ? ' filled' : '')}
                  style={{ height: barsIn ? Math.max(3, (R.raw[k] / 20) * 88) + '%' : '0%', transitionDelay: (k * 55) + 'ms' }} />
              </div>
            )
          })}
        </div>
        <div className="r-labels">
          {PILLARS.map(p => <div className="lab mono" key={p.key}>{p.label[0].toUpperCase()}<br />{p.label[1].toUpperCase()}</div>)}
        </div>

        <div className="r-total st" style={{ '--i': 5 }}>
          <span className="num">{num}</span>
          <span className="den mono">/ 100</span>
          <span className="band"><b>{band[0].toUpperCase()}</b><small className="mono">{band[1].toUpperCase()}</small></span>
        </div>

        {gatesToShow.length > 0 && (
          <div className="gates st" style={{ '--i': 6 }}>
            {gatesToShow.map(x => (
              <div className="gate" key={x}>
                <div className="gh mono">✕ {GATE_COPY[x][0].toUpperCase()} — THIS OVERRIDES YOUR SCORE</div>
                <p>{GATE_COPY[x][1]}</p>
              </div>
            ))}
          </div>
        )}

        {(pointsList.length > 0 || !flat) && (
          <div className="r-points st" style={{ '--i': 7 }}>
            <h3 className="mono">{weak.length ? '// WHAT THIS POINTS AT' : '// WHERE CAPACITY WOULD GO FIRST'}</h3>
            <ul>
              {pointsList.map(i => (
                <li key={i}><em>{PILLARS[i].name}</em>{POINTS[PILLARS[i].key]}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="door st" style={{ '--i': 8 }}>
          <div className="de mono">{D.eye.toUpperCase()}</div>
          <h3>{D.title}</h3>
          <div className="price mono">{D.price}</div>
          <p>{D.body}</p>
        </div>

        <div className="acts st" style={{ '--i': 9 }}>
          <button className="btn-lime" onClick={() => downloadReport(R, identity, optin)}>Download your report</button>
          {R.route !== 'STOP' && (
            <button className="btn-ghost-w" onClick={() => {
              const u = CONFIG.BOOKING_URL
              if (u) window.location.href = u + (u.includes('?') ? '&' : '?') + 'email=' + encodeURIComponent(identity.email) + '&name=' + encodeURIComponent(identity.name)
            }}>Book the Diagnostic →</button>
          )}
        </div>

        <p className="honest st" style={{ '--i': 10 }}>
          {R.route === 'STOP' ? (
            <>There is no call to book here, and nothing to buy. That is the honest answer.<br />
              You can take this again from <b>{unlockStr}</b> — about the time it takes to change any of the above.</>
          ) : (
            <>This report tells you where the gaps are. The call is where we work out why they are there, and what it would take.</>
          )}
          {optin && CONFIG.ANNOUNCEMENTS_URL ? (
            <><br /><a href={CONFIG.ANNOUNCEMENTS_URL} target="_blank" rel="noopener noreferrer" className="lime-link">Join the founder community →</a></>
          ) : null}
        </p>
      </div>
    </div>
  )
}

/* ---------- app ---------- */
// `embedded` renders the instrument as section [02] of the homepage, which is
// where the HTML puts it. The only differences are that the page chrome
// (min-height, its own section header) steps aside and the display line drops
// from h1 to h2, because the homepage's hero already owns the h1.
export default function ReadinessScore({ embedded = false }) {
  const [screen, setScreen] = useState('identity') // identity | q | optin | calc | result
  const [ans, setAns] = useState(() => new Array(Q.length).fill(null))
  const [cur, setCur] = useState(0)
  const [identity, setIdentity] = useState({ name: '', email: '' })
  const [optin, setOptin] = useState(false)
  const [computed, setComputed] = useState(null)

  const sec = screen === 'optin' || screen === 'calc' || screen === 'result' ? 7 : (screen === 'q' ? Q[cur].sec : 0)

  // keep latest state accessible inside the timeout
  const ansRef = useRef(ans); ansRef.current = ans
  const identityRef = useRef(identity); identityRef.current = identity

  function startCalc(checked) {
    setOptin(checked)
    setScreen('calc')
    setTimeout(() => {
      const R = compute(ansRef.current)
      setComputed(R)
      postResult(R, identityRef.current, checked)
      setScreen('result')
    }, 2000)
  }

  function pick(i) {
    const nextAns = ans.slice(); nextAns[cur] = i
    setAns(nextAns)
    if (cur < Q.length - 1) setCur(cur + 1)
    else setScreen('optin')
  }

  return (
    // `.score` is the CSS scope — ReadinessScore.css prefixes every selector
    // with it, so this page's reset and its own `.nav`/`.sec-head` rules
    // cannot reach the rest of the site.
    <div className={embedded ? 'score score--embedded' : 'score'}>
      <div className="page">
        <div className="glow glow-blue" aria-hidden="true" />
        <div className="glow glow-lime" aria-hidden="true" />
        <main className="wrap" id="score">
          {!embedded && <SectionHead />}
          <header className="hero-block">
            {/* h1, not the h2 it was as a standalone app: on its own route
                this is the page's top-level heading, and the site's a11y
                check asserts exactly one h1 per page. `.disp` is a class, so
                the type is unchanged. */}
            {embedded ? (
              <h2 className="disp">
                <span className="line"><span className="line-in">Find out what's</span></span>
                <span className="line"><span className="line-in d2">actually in your way.</span></span>
              </h2>
            ) : (
              <h1 className="disp">
                <span className="line"><span className="line-in">Find out what's</span></span>
                <span className="line"><span className="line-in d2">actually in your way.</span></span>
              </h1>
            )}
            <Reveal as="p" className="hero-sub" delay={350}>
              Six pillars. Twenty-one questions. One honest answer — including, sometimes, that you're not ready for us yet.
            </Reveal>
          </header>
          <div className="terms">
            <Reveal delay={0}><span className="mono t-lab">SCORED ON</span><p>Clarity · Evidence · Product · Traction · Operations · Investment</p></Reveal>
            <Reveal delay={90}><span className="mono t-lab">YOU GET</span><p>An archetype, your constraint, a number, and one recommendation</p></Reveal>
            <Reveal delay={180}><span className="mono t-lab">WE WON'T</span><p>Sell you something you don't need</p></Reveal>
          </div>

          <Reveal className={'shell' + (screen === 'calc' || screen === 'result' ? ' inverted' : '')} delay={120}>
            <div className="ruler" aria-hidden="true" />
            {screen !== 'result' && <Ticker sec={sec} />}
            <div className="screen-anim" key={screen}>
              {screen === 'identity' && <Identity onNext={(id) => { setIdentity(id); postIdentity(id); setCur(0); setScreen('q') }} />}
              {screen === 'q' && <Question cur={cur} ans={ans} onPick={pick} onBack={() => setCur(Math.max(0, cur - 1))} />}
              {screen === 'optin' && <OptIn onBack={() => { setCur(Q.length - 1); setScreen('q') }} onNext={startCalc} />}
              {screen === 'calc' && <Calculating />}
              {screen === 'result' && <Result R={computed} identity={identity} optin={optin} />}
            </div>
          </Reveal>
        </main>
      </div>
    </div>
  )
}
