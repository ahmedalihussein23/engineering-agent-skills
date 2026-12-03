const products = [
  {
    "name": "repository-map",
    "type": "skill",
    "category": "engineering",
    "description": "Bounded, privacy-conscious file inventory for coding agents.",
    "repo": "https://github.com/ahmedalihussein23/repository-map-skill",
    "install": "npx skills add ahmedalihussein23/repository-map-skill --skill repository-map --agent codex --copy --yes",
    "tags": [
      "agent-skills",
      "developer-tools",
      "repository-analysis",
      "python"
    ],
    "status": "Tests + public CLI install verified"
  },
  {
    "name": "dataset-quality",
    "type": "skill",
    "category": "engineering",
    "description": "Local CSV integrity profiling for reproducible ML and research workflows.",
    "repo": "https://github.com/ahmedalihussein23/dataset-quality-skill",
    "install": "npx skills add ahmedalihussein23/dataset-quality-skill --skill dataset-quality --agent codex --copy --yes",
    "tags": [
      "agent-skills",
      "data-quality",
      "csv",
      "machine-learning",
      "python"
    ],
    "status": "Tests + public CLI install verified"
  },
  {
    "name": "release-preflight",
    "type": "skill",
    "category": "engineering",
    "description": "Release evidence checklist and limited obvious-secret scan for software repositories.",
    "repo": "https://github.com/ahmedalihussein23/release-preflight-skill",
    "install": "npx skills add ahmedalihussein23/release-preflight-skill --skill release-preflight --agent codex --copy --yes",
    "tags": [
      "agent-skills",
      "release-readiness",
      "developer-tools",
      "python"
    ],
    "status": "Tests + public CLI install verified"
  },
  {
    "name": "web-motion-source-audit",
    "type": "skill",
    "category": "web",
    "description": "Static CSS scan for a few web-motion patterns that merit human review.",
    "repo": "https://github.com/ahmedalihussein23/web-motion-source-audit-skill",
    "demo": "https://ahmedalihussein23.github.io/engineering-agent-skills/demos/web-motion-source-audit/",
    "install": "npx skills add ahmedalihussein23/web-motion-source-audit-skill --skill web-motion-source-audit --agent codex --copy --yes",
    "tags": [
      "agent-skills",
      "web-animation",
      "css",
      "accessibility",
      "frontend",
      "python"
    ],
    "status": "Tests + public CLI install verified"
  },
  {
    "name": "web-motion-reviewer",
    "type": "agent",
    "category": "web",
    "description": "Read-only reviewer for frontend motion and interaction code: accessibility, performance, responsiveness, and lifecycle risks. Agent definitions are provided for Claude Code, Codex, and GitHub Copilot; target runtimes remain untested.",
    "repo": "https://github.com/ahmedalihussein23/web-motion-reviewer-agent",
    "install": null,
    "tags": [
      "web-animation",
      "accessibility",
      "frontend",
      "agent"
    ],
    "status": "Definition formats checked; runtimes untested"
  },
  {
    "name": "design-rescue",
    "type": "skill",
    "category": "web",
    "description": "Evidence-led UI redesign with a read-only CSS report and behavior-preserving repair workflow.",
    "repo": "https://github.com/ahmedalihussein23/design-rescue-skill",
    "demo": "https://ahmedalihussein23.github.io/design-rescue-skill/",
    "install": "npx skills add ahmedalihussein23/design-rescue-skill",
    "tags": ["agent-skills", "frontend-design", "ui-ux", "accessibility", "python"],
    "status": "4 tests + public Codex install + GitHub Actions + Pages demo verified"
  },
  {
    "name": "svg-motion-preflight",
    "type": "skill",
    "category": "web",
    "description": "Offline SVG source preflight for XML, unsafe references, accessible naming, and motion cues.",
    "repo": "https://github.com/ahmedalihussein23/svg-motion-preflight-skill",
    "install": "npx skills add ahmedalihussein23/svg-motion-preflight-skill --skill svg-motion-preflight -a codex --copy -y",
    "tags": [
      "agent-skills",
      "svg",
      "web-animation",
      "frontend",
      "accessibility",
      "python"
    ],
    "status": "24 tests + public CLI installation verified"
  }
];
const grid=document.querySelector('#projects'), search=document.querySelector('#search'), count=document.querySelector('#count');let filter='all';
function render(){const q=search.value.trim().toLowerCase();const list=products.filter(p=>(filter==='all'||p.type===filter||(filter==='web'&&p.category==='web'))&&(`${p.name} ${p.type} ${p.description} ${p.tags.join(' ')}`).toLowerCase().includes(q));count.textContent=`${list.length} of ${products.length} public projects`;grid.innerHTML=list.map(p=>`<article class="card"><div class="topline"><span class="tag">${p.type} · ${p.category}</span><span class="status">${p.status}</span></div><h3>${p.name}</h3><p>${p.description}</p><div class="chips">${p.tags.slice(0,5).map(t=>`<span>${t}</span>`).join('')}</div><div class="actions"><a href="${p.repo}" target="_blank" rel="noreferrer">Repository ↗</a>${p.demo?`<a href="${p.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>`:''}${p.install?`<button class="install" data-copy="${p.install}">Copy install command</button>`:''}</div></article>`).join('')||'<p>No projects match this search.</p>';document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied';setTimeout(()=>b.textContent='Copy install command',1400)}))}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()}));search.addEventListener('input',render);render();
