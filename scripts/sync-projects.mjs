#!/usr/bin/env node
/**
 * Regenerates src/projects.generated.json from the owner's public GitHub repos.
 *
 * Rules (see projects.config.json):
 *   - a repo is shown ONLY if it has a live link (homepage, or GitHub Pages)
 *   - repos listed in `deny` are never shown (the portfolio repo itself included)
 *   - anything else with a live link is added automatically, newest first
 *   - `overrides` supplies nicer copy for the repos that have it
 *
 * Usage: node scripts/sync-projects.mjs   (set GITHUB_TOKEN to lift the rate limit)
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const cfg = JSON.parse(readFileSync(resolve(root, 'projects.config.json'), 'utf8'))
const OUT = resolve(root, 'src/projects.generated.json')

const deny = new Set(cfg.deny.map((n) => n.toLowerCase()))
const overrides = cfg.overrides || {}

// Fallback palette for repos that have no override yet.
const PALETTE = [
  ['#42d392', '#5cd9ff'],
  ['#8b6cff', '#f158d3'],
  ['#ffa15c', '#42d392'],
  ['#ff6b6b', '#ffa15c'],
  ['#1a9be6', '#0f5fb4'],
  ['#5cd9ff', '#8b6cff'],
]

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-project-sync',
}
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function fetchRepos(owner) {
  const out = []
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(
      `https://api.github.com/users/${owner}/repos?per_page=100&type=owner&sort=pushed&page=${page}`,
      { headers }
    )
    if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`)
    const batch = await res.json()
    out.push(...batch)
    if (batch.length < 100) break
  }
  return out
}

/** A live link means a real, visitable site — a github.com URL is not one. */
function liveUrl(repo, owner) {
  const home = (repo.homepage || '').trim()
  if (home) {
    try {
      const u = new URL(home)
      const host = u.hostname.toLowerCase()
      if (host !== 'github.com' && host !== 'www.github.com') return u.toString()
    } catch {
      /* malformed homepage — fall through to Pages */
    }
  }
  if (repo.has_pages) return `https://${owner}.github.io/${repo.name}/`
  return null
}

const titleCase = (name) =>
  name
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())

const initials = (title) => {
  const words = title.split(/\s+/).filter(Boolean)
  const letters =
    words.length > 1 ? words.slice(0, 2).map((w) => w[0]).join('') : title.slice(0, 2)
  return letters.toUpperCase()
}

function build(repo, owner, idx) {
  const o = overrides[repo.name] || {}
  const title = o.title || titleCase(repo.name)
  const tech =
    o.tech ||
    [...new Set([repo.language, ...(repo.topics || [])].filter(Boolean))].slice(0, 5)
  return {
    id: repo.name,
    repo: repo.name,
    title,
    mark: o.mark || initials(title),
    summary:
      o.summary ||
      repo.description ||
      `${title} — a side project built and shipped solo. Source and live build below.`,
    tone: o.tone || PALETTE[idx % PALETTE.length],
    tech,
    bullets: o.bullets || null,
    metric: o.metric || repo.language || 'Web',
    metricLabel: o.metricLabel || 'side project',
    feature: Boolean(o.feature),
    live: liveUrl(repo, owner),
    source: repo.html_url,
    stars: repo.stargazers_count,
    updated: repo.pushed_at,
    order: typeof o.order === 'number' ? o.order : null,
  }
}

const owner = cfg.owner
const repos = (await fetchRepos(owner))
  .filter((r) => !r.fork && !r.archived && !r.private && !r.disabled)
  .filter((r) => !deny.has(r.name.toLowerCase()))
  .filter((r) => liveUrl(r, owner))

// Pinned order first, then anything new by most-recently-pushed.
repos.sort((a, b) => {
  const oa = overrides[a.name]?.order ?? Infinity
  const ob = overrides[b.name]?.order ?? Infinity
  if (oa !== ob) return oa - ob
  return new Date(b.pushed_at) - new Date(a.pushed_at)
})

const projects = repos.map((r, i) => build(r, owner, i))

// Keep the layout honest: feature cards span the full row, so cap them at 2.
let featured = 0
for (const p of projects) {
  if (p.feature && ++featured > 2) p.feature = false
}

writeFileSync(OUT, JSON.stringify(projects, null, 2) + '\n')
console.log(`synced ${projects.length} project(s) -> src/projects.generated.json`)
for (const p of projects) console.log(`  · ${p.title.padEnd(16)} ${p.live}`)
