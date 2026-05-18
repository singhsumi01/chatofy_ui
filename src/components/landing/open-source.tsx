import Link from 'next/link'
import { ArrowRight, BookOpen, Server, CheckCircle2 } from 'lucide-react'
import { GithubIcon } from './github-icon'
import { TrustRow } from './trust-row'
import type { GithubStats } from '@/lib/github/stats'

const REPO_URL = 'https://github.com/ArnasDon/wacrm'
const HOSTINGER_URL = 'https://www.hostinger.com/web-apps-hosting'

interface OpenSourceProps {
  stats: GithubStats
}

export function OpenSource({ stats }: OpenSourceProps) {
  return (
    <section id="self-host" className="raised section-pad">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Open source</span>
          <h2 className="section-title">Fork it, brand it, host it</h2>
          <p className="lede">
            wacrm is a template you take and make your own. Grab the source on GitHub and
            self-host — we recommend Hostinger Managed Node.js Hosting for a zero-ops
            deploy.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', margin: '-24px auto 36px' }}>
          <TrustRow
            stars={stats.stars}
            latestVersion={stats.latestVersion}
            latestReleasedAt={stats.latestReleasedAt}
            variant="reprise"
          />
        </div>

        <div className="os-grid">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="os-card">
            <span className="ftile">
              <GithubIcon className="icon" />
            </span>
            <h3>Source on GitHub</h3>
            <p>
              Clone or fork the repository, tweak the code, ship your own build. MIT-style
              freedom with the full CRM underneath.
            </p>
            <div className="code-block">
              <div className="line">
                <span className="prompt">$</span>
                <span>
                  <span className="kw">git</span> clone{' '}
                  <span className="str">https://github.com/ArnasDon/wacrm.git</span>
                </span>
              </div>
              <div className="line">
                <span className="prompt">$</span>
                <span>
                  cd wacrm &amp;&amp; <span className="kw">npm</span> install
                </span>
              </div>
              <div className="line">
                <span className="prompt">$</span>
                <span>
                  <span className="kw">npm</span> run dev
                </span>
              </div>
            </div>
            <span className="cta">
              ArnasDon/wacrm <ArrowRight className="icon" />
            </span>
          </a>

          <a
            href={HOSTINGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="os-card recommended"
          >
            <span className="ftile">
              <Server className="icon" />
            </span>
            <h3>
              Deploy on Hostinger <span className="badge">Recommended</span>
            </h3>
            <p>
              Best fit for this template — connect your forked repo to Managed Node.js
              Hosting and your CRM is live in a few minutes. No servers to patch.
            </p>
            <div className="code-block deploy">
              <div className="line">
                <CheckCircle2 className="icon" />
                &nbsp;Connect repo
              </div>
              <div className="line">
                <CheckCircle2 className="icon" />
                &nbsp;Auto-deploy on push
              </div>
              <div className="line">
                <CheckCircle2 className="icon" />
                &nbsp;Live in <b>~30s</b>
              </div>
            </div>
            <span className="cta">
              Managed Node.js Hosting <ArrowRight className="icon" />
            </span>
          </a>
        </div>

        <div className="os-link-row">
          <Link href="/docs" className="btn">
            <BookOpen className="icon ic-l" />
            Read the full documentation
            <ArrowRight className="icon ic-r" />
          </Link>
        </div>
      </div>
    </section>
  )
}
