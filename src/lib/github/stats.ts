const REPO = 'ArnasDon/wacrm'

/**
 * Cache window for the GitHub-stats fetch. Tunable but bounded by
 * GitHub's rate limits:
 *   - Unauthenticated: 60 requests/hour per IP. We make 2 calls per
 *     refresh (repo + latest release), so a 5-min window = 24 calls/hr,
 *     comfortably under the limit.
 *   - With GITHUB_TOKEN: 5000/hr — go shorter if you want.
 *
 * Set NEXT_PUBLIC_GITHUB_STATS_REVALIDATE in env to override at deploy
 * time without a code change. Floor of 60s.
 */
const REVALIDATE_SECONDS = (() => {
  const env = Number(process.env.NEXT_PUBLIC_GITHUB_STATS_REVALIDATE)
  if (Number.isFinite(env) && env >= 60) return env
  return 300 // 5 minutes
})()

export interface GithubStats {
  stars: number
  latestVersion: string | null
  latestReleasedAt: string | null
}

const FALLBACK: GithubStats = {
  stars: 0,
  latestVersion: null,
  latestReleasedAt: null,
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    }
    const token = process.env.GITHUB_TOKEN
    if (token) headers.Authorization = `Bearer ${token}`

    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_SECONDS },
      headers,
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function getGithubStats(): Promise<GithubStats> {
  const [repo, release] = await Promise.all([
    fetchJson<{ stargazers_count: number }>(`https://api.github.com/repos/${REPO}`),
    fetchJson<{ tag_name: string; published_at: string }>(`https://api.github.com/repos/${REPO}/releases/latest`),
  ])

  if (!repo) return FALLBACK

  return {
    stars: repo.stargazers_count ?? 0,
    latestVersion: release?.tag_name ?? null,
    latestReleasedAt: release?.published_at ?? null,
  }
}

export function formatReleasedAgo(iso: string | null): string | null {
  if (!iso) return null
  const then = new Date(iso).getTime()
  const now = Date.now()
  const diffMs = Math.max(0, now - then)
  const day = 24 * 60 * 60 * 1000
  const days = Math.floor(diffMs / day)
  if (days === 0) return 'released today'
  if (days === 1) return 'released yesterday'
  if (days < 7) return `released ${days} days ago`
  const weeks = Math.floor(days / 7)
  if (weeks === 1) return 'released last week'
  if (weeks < 5) return `released ${weeks} weeks ago`
  const months = Math.floor(days / 30)
  if (months === 1) return 'released last month'
  return `released ${months} months ago`
}

export function stripVPrefix(tag: string | null): string | null {
  if (!tag) return null
  return tag.replace(/^v/i, '')
}
