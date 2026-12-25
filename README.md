# Personal Portfolio ⚡️ 
site is live at https://shashi1562.github.io/portfolio/
> A clean, beautiful, responsive portfolio for Software Developers!


## Selected work — auto-synced from GitHub

The **Built With AI** section is generated from my public repos, not hand-written.

- `projects.config.json` — the rules: `deny` (repos never shown, including this one) and `overrides` (nicer copy + pinned order for specific repos).
- `scripts/sync-projects.mjs` — reads the GitHub API and writes `src/projects.generated.json`.
- `src/data.js` imports that JSON, so the section updates itself.

**A repo appears only if it has a live link** — either a `homepage` set on the repo (a `github.com` URL doesn't count) or GitHub Pages enabled. Anything new that goes live is picked up automatically and sorted newest-first after the pinned ones; nothing else needs editing.

Refresh locally:

```bash
npm run sync:projects
```

CI runs the same step on every push and once daily (`.github/workflows/deploy.yml`), commits the result if it changed, then builds and deploys to Pages.
