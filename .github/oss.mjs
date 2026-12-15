// Rewrites the Open Source table in README.md between the oss markers from the PR list the portfolio syncs daily
// (prathameshfuke/resume, scripts/sync-prs.mjs): merged and open upstream PRs, closed-unmerged left out.
import { readFileSync, writeFileSync } from 'node:fs'

const SRC = 'https://raw.githubusercontent.com/prathameshfuke/resume/main/src/data/openSourcePRs.json'
const ME = 'prathameshfuke'
const res = await fetch(SRC)
if (!res.ok) throw new Error(`${res.status} ${SRC}`)
const { repos, prs } = await res.json()
if (!prs.length) throw new Error('Empty PR list; leaving README unchanged.')

const byRepo = {}
for (const p of prs) (byRepo[p.repo] ??= []).push(p)
const search = (repo, state) => `https://github.com/${repo}/pulls?q=${encodeURIComponent(`is:pr author:${ME} is:${state}`)}`
const cell = (repo, list, state) => (list.length ? `[${list.length}](${search(repo, state)})` : '·')
const rows = Object.entries(byRepo)
    .map(([repo, list]) => ({ repo, merged: list.filter((p) => p.status === 'merged'), open: list.filter((p) => p.status === 'open') }))
    .sort((a, b) => b.merged.length - a.merged.length || b.open.length - a.open.length || a.repo.localeCompare(b.repo))
    .map(({ repo, merged, open }) =>
        `| [${repo}](https://github.com/${repo}) | ${short(repos[repo])} | ${cell(repo, merged, 'merged')} | ${cell(repo, open, 'open')} |`)

// One line per row: first sentence, at most ~70 characters.
function short(d = '') {
    d = d.replace(/\|/g, '/').replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s/)[0]
    return d.length > 70 ? d.slice(0, d.lastIndexOf(' ', 68)) + '…' : d
}

const total = (s) => prs.filter((p) => p.status === s).length
const table = [
    `**${total('merged')} merged** and **${total('open')} in review** across ${Object.keys(byRepo).length} upstream repositories. Updated daily from GitHub.`,
    '',
    '| Repository | What it is | Merged | In review |',
    '|---|---|:-:|:-:|',
    ...rows,
].join('\n')

const readme = readFileSync('README.md', 'utf8')
const RE = /(<!-- oss:start -->)[\s\S]*?(<!-- oss:end -->)/
if (!RE.test(readme)) throw new Error('oss markers not found in README.md')
writeFileSync('README.md', readme.replace(RE, `$1\n${table}\n$2`))
console.log(`${total('merged')} merged, ${total('open')} open`)
