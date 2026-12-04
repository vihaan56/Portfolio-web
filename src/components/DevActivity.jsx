import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Github, ArrowUpRight, Terminal, Cpu, Star, GitFork } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function DevActivity() {
  const [githubData, setGithubData] = useState({
    status: 'loading',
    profile: null,
    repos: [],
  })

  useEffect(() => {
    const controller = new AbortController()

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ])

        if (!userRes.ok) throw new Error('GitHub profile unavailable')
        const userJson = await userRes.json()
        const reposJson = reposRes.ok ? await reposRes.json() : []

        setGithubData({
          status: 'ready',
          profile: userJson,
          repos: Array.isArray(reposJson) ? reposJson.slice(0, 4) : [],
        })
      } catch (err) {
        if (err.name === 'AbortError') return
        setGithubData({
          status: 'fallback',
          profile: null,
          repos: [],
        })
      }
    }

    loadGitHub()
    return () => controller.abort()
  }, [])

  return (
    <section
      className="section-pad activity-section"
      id="activity"
      aria-labelledby="activity-heading"
    >
      <SectionHeading
        number="05"
        eyebrow="PROBLEM SOLVING & OPEN SOURCE"
        title={
          <span id="activity-heading">
            Developer <span className="gradient-text">Activity.</span>
          </span>
        }
        subtitle="Consistent algorithmic practice paired with hands-on software engineering on GitHub."
      />

      <div className="activity-grid">
        <motion.article
          className="glass-card activity-card leetcode-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="activity-card-header">
            <div className="activity-icon-box" aria-hidden="true">
              <Code2 size={22} />
            </div>
            <div>
              <span className="card-micro-label">DSA &amp; ALGORITHMS</span>
              <h3>LeetCode Practice</h3>
            </div>
          </div>

          <div className="leetcode-metric-box">
            <strong>{PROFILE.leetcodeSolved}</strong>
            <span>Problems Solved</span>
          </div>

          <p className="activity-desc">
            Focused on strengthening core data structures, algorithmic problem solving, and writing clean, time-efficient solutions in Java, C++, and Python.
          </p>

          <ul className="interests-list">
            <li className="interest-chip">Data Structures</li>
            <li className="interest-chip">Algorithms</li>
            <li className="interest-chip">Problem Solving</li>
            <li className="interest-chip">Java / C++ / Python</li>
          </ul>
        </motion.article>

        <motion.article
          className="glass-card activity-card github-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="activity-card-header">
            <div className="activity-icon-box" aria-hidden="true">
              <Github size={22} />
            </div>
            <div className="github-header-meta">
              <span className="card-micro-label">GITHUB PROFILE</span>
              <h3>@{PROFILE.githubUsername}</h3>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-card-action is-live github-visit-btn"
            >
              <span>Profile</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          {githubData.status === 'ready' && githubData.profile ? (
            <div className="github-live-body">
              <div className="github-live-stats">
                <div className="gh-stat">
                  <strong>{githubData.profile.public_repos}</strong>
                  <span>Public Repos</span>
                </div>
                <div className="gh-stat">
                  <strong>{githubData.profile.followers}</strong>
                  <span>Followers</span>
                </div>
                <div className="gh-stat">
                  <strong>{githubData.profile.following}</strong>
                  <span>Following</span>
                </div>
              </div>

              {githubData.repos.length > 0 && (
                <div className="gh-repos-wrap">
                  <span className="card-micro-label">RECENT PUBLIC REPOSITORIES</span>
                  <ul className="gh-repo-list">
                    {githubData.repos.map((repo) => (
                      <li key={repo.id}>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="gh-repo-item"
                        >
                          <div className="gh-repo-top">
                            <span className="gh-repo-name">
                              <Terminal size={13} aria-hidden="true" />
                              {repo.name}
                            </span>
                            <span className="gh-repo-meta">
                              {repo.language && <em>{repo.language}</em>}
                              <Star size={12} aria-hidden="true" /> {repo.stargazers_count}
                              <GitFork size={12} aria-hidden="true" /> {repo.forks_count}
                            </span>
                          </div>
                          {repo.description && <p>{repo.description}</p>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="github-static-body">
              <div className="static-focus-row">
                <Cpu size={18} aria-hidden="true" />
                <div>
                  <strong>Full-Stack &amp; AI/ML Repositories</strong>
                  <p>
                    Exploring web applications, Python machine learning experiments, and algorithmic implementations on GitHub.
                  </p>
                </div>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary github-full-btn"
              >
                <Github size={16} aria-hidden="true" />
                <span>Explore github.com/{PROFILE.githubUsername}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
        </motion.article>
      </div>
    </section>
  )
}
