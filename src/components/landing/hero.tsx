import Link from 'next/link'
import { ArrowRight, ShieldCheck, BookOpen } from 'lucide-react'
import { InboxMock } from './mock/inbox-mock'
import { TrustRow } from './trust-row'
import type { GithubStats } from '@/lib/github/stats'

const REPO_URL = 'https://github.com/ArnasDon/wacrm'

interface HeroProps {
  stats: GithubStats
}

export function Hero({ stats }: HeroProps) {
  return (
    <section className="hero flat">
      <span className="orb-1" aria-hidden />
      <span className="orb-2" aria-hidden />
      <div className="wrap grid">
        <div className="copy">
          <span className="hero-pill">
            <ShieldCheck className="icon" />
            Built on the official WhatsApp® Business API
          </span>
          <h1>
            Run your WhatsApp business <span className="light">from</span>{' '}
            <span className="vio">one inbox.</span>
          </h1>
          <p className="sub">
            Open-source CRM template for WhatsApp — shared inbox, contact hub, sales
            pipelines, broadcasts, and no-code automations. Fork it, brand it, host it on
            your own infrastructure.
          </p>
          <div className="ctas">
            <a
              href={REPO_URL}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get started
              <ArrowRight className="icon" />
            </a>
            <Link href="/docs" className="btn btn-ghost">
              <BookOpen className="icon" />
              Read the docs
            </Link>
          </div>
          <TrustRow
            stars={stats.stars}
            latestVersion={stats.latestVersion}
            latestReleasedAt={stats.latestReleasedAt}
            variant="hero"
          />
        </div>

        <div className="hero-mock-wrap">
          <InboxMock animated />
        </div>
      </div>
    </section>
  )
}
