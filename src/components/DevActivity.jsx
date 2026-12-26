import { useEffect, useState } from 'react'
import Chapter from './Chapter'
import { PROFILE } from '../data/portfolio'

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

  return <Chapter id="activity" number="05" title="Developer activity">
    <h3>{PROFILE.leetcodeSolved} <br/>problems solved<span>.</span></h3>
    <p>I practice algorithms and data structures on LeetCode in Java, C++ and Python.</p>
    {githubData.profile && <div className="engraving">{githubData.profile.public_repos} public repositories · {githubData.profile.followers} followers · {githubData.profile.following} following</div>}
    <ul className="etched">
      {githubData.repos.map(repo=><li key={repo.id}><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name} ↗</a><span>{repo.language} · ☆ {repo.stargazers_count}</span></li>)}
    </ul>
    <a href={PROFILE.githubUrl} className="action-line" target="_blank" rel="noreferrer">GitHub / @{PROFILE.githubUsername} ↗</a>
  </Chapter>
}
