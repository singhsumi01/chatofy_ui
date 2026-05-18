import { Star, ShieldCheck } from 'lucide-react'
import { formatReleasedAgo, stripVPrefix } from '@/lib/github/stats'

interface TrustRowProps {
  stars: number
  latestVersion: string | null
  latestReleasedAt: string | null
  variant?: 'hero' | 'reprise'
}

function formatStars(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return n.toLocaleString('en-US')
}

export function TrustRow({ stars, latestVersion, latestReleasedAt, variant = 'hero' }: TrustRowProps) {
  const releasedAgo = formatReleasedAgo(latestReleasedAt)
  const version = stripVPrefix(latestVersion)

  if (variant === 'reprise') {
    return (
      <div className="trust-row" style={{ justifyContent: 'center' }}>
        <span className="trust-chip">
          <Star className="star-icon" />
          <b className="tab-num">{formatStars(stars)}</b>
          <span className="muted">stars on GitHub</span>
        </span>
        {version ? (
          <span className="trust-chip">
            <span className="live-dot" />
            Latest <b>v{version}</b>
          </span>
        ) : (
          <span className="trust-chip">
            <span className="live-dot" />
            <b>Live</b>
            <span className="muted">on Hostinger</span>
          </span>
        )}
        <span className="trust-chip">
          <ShieldCheck className="icon" style={{ color: 'var(--v-2)' }} />
          Official WhatsApp® Business API
        </span>
      </div>
    )
  }

  return (
    <div className="trust-row">
      <span className="trust-chip">
        <Star className="star-icon" />
        <b className="tab-num">{formatStars(stars)}</b>
        <span className="muted">stars</span>
      </span>
      <span className="trust-chip">
        <span className="live-dot" />
        Live in <b>30s</b> on Hostinger
      </span>
      {version ? (
        <span className="trust-chip">
          <span className="muted">v</span>
          <b className="tab-num">{version}</b>
          {releasedAgo && <span className="muted">{releasedAgo}</span>}
        </span>
      ) : (
        <span className="trust-chip">
          <span className="muted">Your data</span>
          <b>your Supabase</b>
        </span>
      )}
    </div>
  )
}
