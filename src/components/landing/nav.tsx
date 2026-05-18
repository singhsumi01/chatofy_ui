'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MessageSquare, Menu, X, Star, ArrowRight } from 'lucide-react'
import { GithubIcon } from './github-icon'

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#self-host', label: 'Self-host' },
  { href: '/docs', label: 'Docs' },
  { href: '#faq', label: 'FAQ' },
]

const REPO_URL = 'https://github.com/ArnasDon/wacrm'

interface LandingNavProps {
  stars: number
}

export function LandingNav({ stars }: LandingNavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap row">
        <Link href="/" className="brand" aria-label="CRM for WhatsApp Business home">
          <span className="mark">
            <MessageSquare className="icon" />
          </span>
          <span className="name">CRM for WhatsApp Business</span>
        </Link>

        <nav className="links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="actions">
          <a
            href={REPO_URL}
            className="stars"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${stars} stars on GitHub`}
          >
            <GithubIcon className="gh" />
            <span className="sep" />
            <Star className="star-icon" />
            <b className="tab-num">{formatStars(stars)}</b>
          </a>
          <a href={REPO_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Get started
            <ArrowRight className="icon" />
          </a>
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X width={18} height={18} /> : <Menu width={18} height={18} />}
        </button>
      </div>

      <div className={`nav-mobile${mobileOpen ? ' open' : ''}`}>
        <div className="wrap">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="actions">
            <a href={REPO_URL} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">
              <GithubIcon className="icon" /> View on GitHub
            </a>
            <a href={REPO_URL} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              Get started <ArrowRight className="icon" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function formatStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return n.toLocaleString('en-US')
}
