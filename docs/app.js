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
    "tags": [
      "agent-skills",
      "frontend-design",
      "ui-ux",
      "accessibility",
      "python"
    ],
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
  },
  {
    "name": "cinematic-web",
    "type": "skill",
    "category": "web",
    "description": "Generate story-led responsive pages with semantic HTML, motion manifests, and reduced-motion fallbacks.",
    "repo": "https://github.com/ahmedalihussein23/cinematic-web-skill",
    "demo": "https://ahmedalihussein23.github.io/cinematic-web-skill/",
    "install": "npx skills add ahmedalihussein23/cinematic-web-skill -a codex -y",
    "tags": [
      "agent-skills",
      "frontend-design",
      "web-design",
      "accessibility",
      "motion-design"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; live runtime untested"
  },
  {
    "name": "motion-dna",
    "type": "skill",
    "category": "web",
    "description": "Compile reviewable motion manifests into accessible CSS keyframes and reduced-motion variants.",
    "repo": "https://github.com/ahmedalihussein23/motion-dna-skill",
    "demo": "https://ahmedalihussein23.github.io/motion-dna-skill/",
    "install": "npx skills add ahmedalihussein23/motion-dna-skill -a codex -y",
    "tags": [
      "agent-skills",
      "web-animation",
      "css-animation",
      "accessibility",
      "frontend"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; live runtime untested"
  },
  {
    "name": "design-intelligence",
    "type": "skill",
    "category": "web",
    "description": "Generate design tokens from structured briefs with computed contrast checks and RTL-ready CSS variables.",
    "repo": "https://github.com/ahmedalihussein23/design-intelligence-skill",
    "demo": "https://ahmedalihussein23.github.io/design-intelligence-skill/",
    "install": "npx skills add ahmedalihussein23/design-intelligence-skill -a codex -y",
    "tags": [
      "agent-skills",
      "design-systems",
      "ui-ux",
      "accessibility",
      "rtl"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; live runtime untested"
  },
  {
    "name": "agentflow",
    "type": "skill",
    "category": "engineering",
    "description": "Validate dependency-aware agent workflows with explicit evidence, approval gates, and stopping conditions.",
    "repo": "https://github.com/ahmedalihussein23/agentflow-skill",
    "install": "npx skills add ahmedalihussein23/agentflow-skill -a codex -y",
    "tags": [
      "agent-skills",
      "ai-agents",
      "workflow",
      "developer-tools"
    ],
    "status": "Tests + public Codex CLI install verified; agent runtime untested"
  },
  {
    "name": "token-brain",
    "type": "skill",
    "category": "engineering",
    "description": "Select task-relevant repository files under a bounded approximate character budget with conservative exclusions.",
    "repo": "https://github.com/ahmedalihussein23/token-brain-skill",
    "install": "npx skills add ahmedalihussein23/token-brain-skill -a codex -y",
    "tags": [
      "agent-skills",
      "context-engineering",
      "token-efficiency",
      "developer-tools"
    ],
    "status": "Tests + public Codex CLI install verified; savings not benchmarked"
  },
  {
    "name": "code-intelligence",
    "type": "skill",
    "category": "engineering",
    "description": "Run bounded, read-only Python AST checks for selected correctness and security patterns.",
    "repo": "https://github.com/ahmedalihussein23/code-intelligence-skill",
    "install": "npx skills add ahmedalihussein23/code-intelligence-skill -a codex -y",
    "tags": [
      "agent-skills",
      "python",
      "static-analysis",
      "code-review",
      "security"
    ],
    "status": "Tests + public Codex CLI install verified; analysis scope is limited"
  },
  {
    "name": "productverse",
    "type": "skill",
    "category": "web",
    "description": "Plan accessible, performance-conscious 3D product viewers and explore a procedural interactive model demo.",
    "repo": "https://github.com/ahmedalihussein23/productverse-skill",
    "demo": "https://ahmedalihussein23.github.io/productverse-skill/",
    "install": "npx skills add ahmedalihussein23/productverse-skill -a codex -y",
    "tags": [
      "agent-skills",
      "threejs",
      "webgl",
      "frontend",
      "accessibility"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; demo uses procedural placeholder models"
  },
  {
    "name": "launch-motion",
    "type": "skill",
    "category": "web",
    "description": "Turn a product brief into a reviewable shot list and render a local motion-graphics preview.",
    "repo": "https://github.com/ahmedalihussein23/launch-motion-skill",
    "demo": "https://ahmedalihussein23.github.io/launch-motion-skill/",
    "install": "npx skills add ahmedalihussein23/launch-motion-skill -a codex -y",
    "tags": [
      "agent-skills",
      "motion-design",
      "video",
      "python",
      "creative-tools"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; browser preview is not the local MP4 renderer"
  },
  {
    "name": "frontend-doctor",
    "type": "skill",
    "category": "web",
    "description": "Run reproducible frontend checks against local fixtures for responsive layout, accessibility, console errors, and performance signals.",
    "repo": "https://github.com/ahmedalihussein23/frontend-doctor-skill",
    "demo": "https://ahmedalihussein23.github.io/frontend-doctor-skill/",
    "install": "npx skills add ahmedalihussein23/frontend-doctor-skill -a codex -y",
    "tags": [
      "agent-skills",
      "frontend",
      "accessibility",
      "playwright",
      "performance"
    ],
    "status": "Tests + public Codex CLI install + Pages demo verified; authored fixtures only"
  }
];
const grid=document.querySelector('#projects'), search=document.querySelector('#search'), count=document.querySelector('#count');let filter='all';
function render(){const q=search.value.trim().toLowerCase();const list=products.filter(p=>(filter==='all'||p.type===filter||(filter==='web'&&p.category==='web'))&&(`${p.name} ${p.type} ${p.description} ${p.tags.join(' ')}`).toLowerCase().includes(q));count.textContent=`${list.length} of ${products.length} public projects`;grid.innerHTML=list.map(p=>`<article class="card"><div class="topline"><span class="tag">${p.type} · ${p.category}</span><span class="status">${p.status}</span></div><h3>${p.name}</h3><p>${p.description}</p><div class="chips">${p.tags.slice(0,5).map(t=>`<span>${t}</span>`).join('')}</div><div class="actions"><a href="${p.repo}" target="_blank" rel="noreferrer">Repository ↗</a>${p.demo?`<a href="${p.demo}" target="_blank" rel="noreferrer">Live demo ↗</a>`:''}${p.install?`<button class="install" data-copy="${p.install}">Copy install command</button>`:''}</div></article>`).join('')||'<p>No projects match this search.</p>';document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied';setTimeout(()=>b.textContent='Copy install command',1400)}))}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()}));search.addEventListener('input',render);render();
