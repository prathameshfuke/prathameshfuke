// Regenerates README.md between its <!-- name:start --> / <!-- name:end --> markers from the live portfolio, so the
// profile follows the site without hand edits: experience, projects, stack and honors from profile.json (built from
// resumeData.js), and open source from the PR list the portfolio syncs daily (merged and open, closed left out).
import { readFileSync, writeFileSync } from 'node:fs'

const SITE = 'https://prathameshfukeresume.netlify.app'
const PRS = 'https://raw.githubusercontent.com/prathameshfuke/resume/main/src/data/openSourcePRs.json'
const ME = 'prathameshfuke'
async function json(url) {
    const res = await fetch(url, { cache: 'no-store' })
    if (!res.ok) throw new Error(`${res.status} ${url}`)
    return res.json()
}
const [{ repos, prs }, profile] = await Promise.all([json(PRS), json(`${SITE}/profile.json`)])
if (!prs.length || !profile.experience?.length) throw new Error('Empty data; leaving README unchanged.')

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

const oss = [
    `**${total('merged')} pull requests merged** into ${landed.length} upstream libraries, **${total('open')} more in review**. Synced from GitHub every day.`,
    '',
    ...landed.map(block),
    ...(pending.length ? ['', '**In review**', '', ...pending.map((p) => `- [${esc(p.title)}](${p.url}) <sub>${p.repo}</sub>`)] : []),
].join('\n')

const cellText = (t = '') => esc(t).replace(/\|/g, '/').replace(/\s+/g, ' ').trim()
const when = (d = '') => d.replace(/\s*-\s*Present/i, ' – now').replace(/\s+-\s+/, ' – ')

const experience = [
    '| Role | Where | When |',
    '|---|---|---|',
    ...profile.experience.map((e) =>
        `| **${cellText(e.role)}.** ${cellText(e.description)} | ${cellText(e.company.replace(/\s*\(.*\)/, ''))} | ${when(e.duration)} |`),
].join('\n')

const projects = [
    '| Project | What it is | Links |',
    '|---|---|---|',
    ...profile.projects.map((p) => {
        const links = [p.demo && `[${/youtu/.test(p.demo) ? 'demo' : 'live'}](${p.demo})`, p.github && `[code](${p.github})`].filter(Boolean).join(' · ')
        return `| **${cellText(p.title)}** | ${cellText(p.description)} | ${links} |`
    }),
].join('\n')

const LABELS = {
    languages: 'Languages', ai_ml: 'Machine learning', agentic_tools: 'Agentic coding',
    agent_orchestration: 'Agent orchestration', llms_agents: 'LLMs and agents', backend_db: 'Backend and data',
    frontend: 'Frontend', cloud_devops: 'Cloud and DevOps', embedded: 'Embedded',
}
const label = (k) => LABELS[k] ?? k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())
const stack = [
    '| | |',
    '|---|---|',
    ...Object.entries(profile.skills).map(([k, v]) => `| **${label(k)}** | ${v.map(cellText).join(' · ')} |`),
].join('\n')

const linked = (a) => (a.verifyLink ? `[${esc(a.title)}](${a.verifyLink})` : esc(a.title))
const awards = profile.achievements.filter((a) => a.kind !== 'certification')
const certs = profile.achievements.filter((a) => a.kind === 'certification')
const honors = [
    ...awards.map((a) => `- **${linked(a)}**${a.description ? `. ${esc(a.description.replace(/\.$/, ''))}` : ''}`),
    ...(certs.length ? ['', `**Certifications:** ${certs.map(linked).join(' · ')}`] : []),
].join('\n')

let readme = readFileSync('README.md', 'utf8')
for (const [name, body] of Object.entries({ experience, projects, stack, honors, oss })) {
    const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`)
    if (!re.test(readme)) throw new Error(`${name} markers not found in README.md`)
    readme = readme.replace(re, (_, a, b) => `${a}\n${body}\n${b}`)
}
writeFileSync('README.md', readme)
console.log(`${profile.experience.length} roles, ${profile.projects.length} projects, ${total('merged')} merged, ${total('open')} open`)
