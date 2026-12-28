import { profile } from '../data/profile'
import { copyText } from '../lib/dom'
import { useUi } from '../state/ui'

const SHARE = `${profile.site}#recruiter`

export function RecruiterSummary() {
  const { recruiter, setRecruiter, toast } = useUi()
  if (!recruiter) return null
  return (
    <section className="panel tldr" aria-labelledby="tldr-title">
      <div className="panel__head">
        <h2 id="tldr-title" className="label">Recruiter summary · 30 seconds</h2>
        <span className="pill pill--ok"><span className="dot dot--ok" aria-hidden="true" />Open to work</span>
      </div>
      <div className="tldr__grid">
        <div>
          <h3 className="tldr__title">{profile.name}, {profile.role}</h3>
          <p className="muted">Java · Spring Boot · PostgreSQL · Redis · AWS</p>
          <ul className="tldr__list">
            <li><b>U.S. Permanent Resident</b>: no sponsorship needed. NYC metro, open to relocation.</li>
            <li><b>2 years in production</b> at Al Shini, a retail platform (part-time, remote): 10+ microservices handling ~50K orders a day.</li>
            <li><b>Measurable impact:</b> p95 latency from ~500 ms to under 150 ms, manual releases replaced by automated ones, incident detection from hours to minutes, 85% test coverage.</li>
            <li><b>B.S. Computer Science</b>, Birzeit University, July 2026. Evaluated by WES as equivalent to a U.S. bachelor’s degree.</li>
            <li><b>Projects:</b> a security audit of an adaptive learning API (SATs) and the workflow engine of a land registration system (LRMIS).</li>
          </ul>
        </div>
        <div className="tldr__side">
          <a className="btn btn--accent" href={profile.resume} target="_blank" rel="noopener">Open resume (PDF)</a>
          <button type="button" className="btn" onClick={async () => toast((await copyText(profile.email)) ? 'Email copied' : profile.email)}>Copy email</button>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
          <div className="share">
            <span>Share this view:</span>
            <code>{SHARE.replace('https://', '')}</code>
            <button type="button" className="btn btn--sm" onClick={async () => toast((await copyText(SHARE)) ? 'Link copied' : SHARE)}>Copy link</button>
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRecruiter(false)}>Show the full site</button>
        </div>
      </div>
    </section>
  )
}
