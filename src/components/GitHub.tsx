import { useEffect, useState } from 'react'
import { ArrowUpRight, GitBranch, Star } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

interface GitHubUser {
  public_repos: number
  followers: number
  html_url: string
}

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
}

export default function GitHub() {
  const [user, setUser] = useState<GitHubUser | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading')
  const ctaRef = useMagnetic<HTMLAnchorElement>(0.25)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/ravi390ar-oss', { signal: controller.signal }),
          fetch('https://api.github.com/users/ravi390ar-oss/repos?sort=updated&per_page=4', {
            signal: controller.signal,
          }),
        ])

        if (!userRes.ok) throw new Error('GitHub user request failed')
        const userData: GitHubUser = await userRes.json()
        setUser(userData)

        if (reposRes.ok) {
          const reposData: GitHubRepo[] = await reposRes.json()
          setRepos(Array.isArray(reposData) ? reposData : [])
        }
        setStatus('loaded')
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setStatus('fallback')
        }
      }
    }

    fetchGitHub()
    return () => controller.abort()
  }, [])

  return (
    <section id="github" className="github-section" aria-label="GitHub Profile">
      <div className="github-cta-wrapper" style={{ maxWidth: '1000px' }}>
        <div className="reveal">
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Open Source &amp; Code
          </div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            My Work on <span style={{ color: 'var(--accent-gold)' }}>GitHub</span>
          </h2>
        </div>

        <p className="reveal" style={{ transitionDelay: '0.1s', maxWidth: '620px', margin: '1.25rem auto 2.5rem' }}>
          Follow my Python, data analytics, and software development repositories on GitHub at{' '}
          <span style={{ color: 'var(--text-primary)', fontFamily: "'DM Mono', monospace" }}>
            @ravi390ar-oss
          </span>
          .
        </p>

        {status === 'loaded' && user && (
          <div className="github-stats-row reveal visible" aria-label="Verified GitHub stats">
            <div className="github-stat-box">
              <div className="github-stat-num">
                {user.public_repos}
              </div>
              <div className="github-stat-lbl">Public Repos</div>
            </div>
            <div className="github-stat-box">
              <div className="github-stat-num">{user.followers}</div>
              <div className="github-stat-lbl">Followers</div>
            </div>
            <div className="github-stat-box">
              <div className="github-stat-num">Python</div>
              <div className="github-stat-lbl">Core Stack</div>
            </div>
          </div>
        )}

        {status === 'loaded' && repos.length > 0 && (
          <div className="github-repos-grid" aria-label="Public GitHub repositories">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-repo-card"
              >
                <div className="github-repo-top">
                  <span className="github-repo-name">
                    <GitBranch size={14} color="var(--accent-gold)" aria-hidden="true" />
                    {repo.name}
                  </span>
                  <ArrowUpRight size={14} color="var(--text-muted)" aria-hidden="true" />
                </div>
                {repo.description && <p className="github-repo-desc">{repo.description}</p>}
                <div className="github-repo-meta">
                  <span>{repo.language ?? 'Repository'}</span>
                  {repo.stargazers_count > 0 && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Star size={12} aria-hidden="true" /> {repo.stargazers_count}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}

        <div className="reveal" style={{ transitionDelay: '0.2s', marginTop: '2rem' }}>
          <a
            ref={ctaRef}
            href="https://github.com/ravi390ar-oss"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ display: 'inline-flex', margin: '0 auto', opacity: 1 }}
            aria-label="Explore my GitHub profile"
          >
            Explore My GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
