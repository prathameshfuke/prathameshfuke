// Rewrites the Open Source list in README.md between the oss markers from the PR list the portfolio syncs daily
// (prathameshfuke/resume, scripts/sync-prs.mjs): merged and open upstream PRs, closed-unmerged left out.
import { readFileSync, writeFileSync } from 'node:fs'

const SRC = 'https://raw.githubusercontent.com/prathameshfuke/resume/main/src/data/openSourcePRs.json'
const ME = 'prathameshfuke'
const res = await fetch(SRC)
if (!res.ok) throw new Error(`${res.status} ${SRC}`)
const { repos, prs } = await res.json()
if (!prs.length) throw new Error('Empty PR list; leaving README unchanged.')

// One group per organisation (mesa/mesa and mesa/mesa-examples are one library), named after the repo with most merges.
const byOrg = {}
for (const p of prs) (byOrg[p.repo.split('/')[0].toLowerCase()] ??= []).push(p)
// One line per row: first sentence, at most ~70 characters.
function short(d = '') {
    d = d.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s/)[0].replace(/\.$/, '')
    return d.length > 70 ? d.slice(0, d.lastIndexOf(' ', 68)) + '…' : d
}
const esc = (t) => t.replace(/[<>]/g, (c) => ({ '<': '&lt;', '>': '&gt;' })[c])
const total = (s) => prs.filter((p) => p.status === s).length

function busiest(list) {
    const score = {}
    for (const p of list) score[p.repo] = (score[p.repo] ?? 0) + (p.status === 'merged' ? 1000 : 1)
    return Object.keys(score).sort((a, b) => score[b] - score[a] || a.length - b.length)[0]
}
const groups = Object.values(byOrg).map((list) => ({
    repo: busiest(list),
    merged: list.filter((p) => p.status === 'merged'),
    open: list.filter((p) => p.status === 'open'),
}))
const landed = groups.filter((g) => g.merged.length)
    .sort((a, b) => b.merged.length - a.merged.length || a.repo.localeCompare(b.repo))
const pending = groups.filter((g) => !g.merged.length).flatMap((g) => g.open)

// A library with merged work: one summary line that expands to its PRs (merged first, open ones marked).
const block = ({ repo, merged, open }) => {
    const count = `${merged.length} merged${open.length ? ` · ${open.length} in review` : ''}`
    const items = [...merged, ...open].map((p) =>
        `- [${esc(p.title)}](${p.url})${p.repo !== repo ? ` <sub>${p.repo.split('/')[1]}</sub>` : ''}${p.status === 'open' ? ' <sub><code>in review</code></sub>' : ''}`)
    return [
        `<details><summary><b><a href="https://github.com/${repo}">${repo.split('/')[1]}</a></b> &nbsp;${count}&nbsp; <sub>${esc(short(repos[repo]))}</sub></summary>`,
        '',
        ...items,
        '',
        '</details>',
    ].join('\n')
}

const table = [
    `**${total('merged')} pull requests merged** into ${landed.length} upstream libraries, **${total('open')} more in review**. Synced from GitHub every day.`,
    '',
    ...landed.map(block),
    ...(pending.length ? ['', '**In review**', '', ...pending.map((p) => `- [${esc(p.title)}](${p.url}) <sub>${p.repo}</sub>`)] : []),
].join('\n')

const readme = readFileSync('README.md', 'utf8')
const RE = /(<!-- oss:start -->)[\s\S]*?(<!-- oss:end -->)/
if (!RE.test(readme)) throw new Error('oss markers not found in README.md')
writeFileSync('README.md', readme.replace(RE, `$1\n${table}\n$2`))
console.log(`${total('merged')} merged, ${total('open')} open`)
