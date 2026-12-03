# Opportunity review — 2026-12-02

This is a focused qualitative scan, not a statistical demand study. It records why the next candidate was not published. No adoption, install, or growth claims are made.

## Candidate: design-token drift audit Skill

**Decision: do not publish a duplicate.** Public projects already cover hard-coded colors, spacing drift, near-duplicate values, and token usage across CSS and component code:

- [humbleteam/audit-design-tokens](https://github.com/humbleteam/audit-design-tokens) — existing skill and CLI-oriented audit for design-token drift.
- [AILiteracyLab/Claude-Style-Audit](https://github.com/AILiteracyLab/Claude-Style-Audit) — CSS audit against a project's design system.
- [Viger1/dsh-design](https://github.com/Viger1/dsh-design) — design-system and rendered-page audit, including token and visual consistency.
- [stylelint-design-token-guard](https://github.com/pslowikowski-t/stylelint-design-token-guard) — existing Stylelint plugin for guarding against hard-coded values.

The overlap is direct. A second generic token audit would need a demonstrable, tested differentiator before release.

## Candidate: Three.js asset/performance Skill

**Decision: do not publish a generic analyzer or another broad Three.js Skill.** Public offerings already cover the main candidate functions:

- [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) — scene authoring, R3F and asset pipeline guidance.
- [threeforged/threeforged](https://github.com/threeforged/threeforged) — GLB/GLTF/OBJ performance analysis and optimization workflow.
- [glbforge/glbforge](https://github.com/glbforge/glbforge) — glTF analysis, budgets, optimization, and agent interfaces.
- [threejs-converters](https://github.com/velkymx/threejs-converters) — conversion and asset-report tooling.
- [three-kit](https://zkmake.github.io/three-kit/) — scene profiling and asset/runtime checks.

These are direct overlaps with a generic asset-budget or performance-audit product. This scan did not establish a narrower unmet need or run comparative tests, so no superiority claim or new product was made.

## Work completed instead

- Added and published a real static example for the existing `web-motion-source-audit` Skill. Its report matches a local run of the bundled CLI against a synthetic fixture.
- Verified the page at 1440×900 and 390×844; no horizontal overflow was observed. The Findings/JSON controls worked. The copy handler was stub-tested without touching the real clipboard.
- Confirmed current central quality and Pages workflows passed.
- Kept the example's scope explicit: it does not run Python in the browser, inspect arbitrary websites, or establish accessibility or performance.

## Next selection rule

Do not expand into either candidate area unless a later scan finds a bounded use case not already served, along with an executable test that demonstrates the difference.


## Candidate: browser-executed web-motion QA Skill

**Decision: do not publish a second motion-audit product.** A current direct competitor already combines a CLI, library, and Claude Code Skill and measures a running page in Chromium. Its documented checks include interaction feedback, transitions and frame timing, interrupted animations, and broken `prefers-reduced-motion`; its README warns that real pointer/scroll events can trigger application handlers and recommends throwaway or staging environments. That scope substantially overlaps the proposed Playwright runtime-audit idea.

- [NahuelMosse/motion-audit](https://github.com/NahuelMosse/motion-audit) — MIT-licensed CLI/library; README requires Node 22.12+ and Playwright 1.59+ with Chromium.
- [NahuelMosse Agent Skill listing](https://skillsmp.com/creators/nahuelmosse/nahuelmosse/claude-skills-motion-audit) — describes the companion Skill and its reduced-motion/runtime use cases. Its displayed repository-star count is not an install count.
- [Playwright reducedMotion option](https://github.com/microsoft/playwright/blob/main/docs/src/test-use-options-js.md) — official test configuration can emulate `reduce` and `no-preference`.
- [Google Chrome scrollytelling guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-behaviors/scrollytelling.md) — covers feature detection/fallbacks and motion preferences for scroll-driven animation.

The potential differentiator—an isolated, non-interactive reduced-motion regression harness—was not demonstrated to be missing from the competitor's wider runtime checks. No demand evidence or controlled comparison established an unmet use case. The current static CSS source-audit Skill remains deliberately narrower and explicitly does not claim browser execution. This candidate is therefore rejected until a reproducible gap and test demonstrate a distinct benefit.


## Additional candidates screened — 2026-12-03

These are focused discovery checks, not evidence of install volume or market size. No demand figures were inferred from search ranking.

### React View Transitions

**Decision: do not publish a general implementation Skill.** [vercel-labs/agent-skills: react-view-transitions](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) already documents browser support, implementation patterns, reduced-motion CSS, and framework integration. A new general Skill would duplicate its stated scope. Browser support details are time-sensitive and should be taken from current official docs when implementing.

### Rive web animation

**Decision: do not publish a generic Rive web Skill.** [rive-app/skills](https://github.com/rive-app/skills) is the first-party skill collection for the Rive runtime, and [stevysmith/rive-skills](https://github.com/stevysmith/rive-skills) has a Rive web Skill covering browser embedding and state-machine integration. No missing use case was demonstrated in this scan.

### Arabic RTL motion and typography

**Decision: do not publish a broad Arabic RTL animation Skill.** Search found [sudadom/arabic-motion-graphics-skill](https://github.com/sudadom/arabic-motion-graphics-skill), which explicitly targets Arabic-first motion graphics and RTL text animation, and [samuadda/rtl-skill](https://github.com/samuadda/rtl-skill), which includes RTL layout, typography, directional UI, and animation. These are direct overlaps. Search results alone do not establish adoption or comparative quality; no such claims are made.

### Selection outcome

No independent product passed the differentiation gate in this scan. Keep the current inventory at five verified public products, continue searching other frontend subdomains, and require an executable, non-overlapping test before publishing a new product.


### Lenis / GSAP cinematic scroll systems

**Decision: do not publish another general smooth-scroll or cinematic scroll Skill.** Search found [MengTo/Skills: cinematic-scroll-storytelling](https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/cinematic-scroll-storytelling/SKILL.md) with GSAP, ScrollTrigger, Lenis, and reduced-motion handling, and [deepakkapse/DesignSkills: cinematic-gsap-lenis-motion-system](https://github.com/deepakkapse/DesignSkills/blob/main/agent-skills/web-design/cinematic-gsap-lenis-motion-system/SKILL.md) focused on the same integration. These are direct overlaps with a Lenis/GSAP implementation candidate. The search did not provide reliable adoption metrics or establish a distinct unmet need.


## Additional candidate screens — 2026-12-03 (continued)

### Figma motion-to-code

**Decision: no general Figma motion implementation Skill.** Figma's own [figma-implement-motion](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-implement-motion) explicitly handles translating Figma motion into runnable CSS or framework code; the same repository includes a video interaction mapper. A new general converter would overlap first-party tooling.

### WebXR and spatial UI

**Decision: no generic WebXR authoring Skill.** Meta's [agentic-tools WebXR Skill](https://github.com/meta-quest/agentic-tools/tree/main/skills/hz-iwsdk-webxr) covers IWSDK setup, Three.js, spatial UI, XR inputs, and a development loop. Google's [three-live LLM guide](https://github.com/google/three-live/blob/main/docs/llm-guide.md) also documents authoring 3D/XR scenes. A new broad WebXR agent Skill would need a narrower unserved target.

### Solar layout and solar-data analysis

**Decision: do not publish a generic solar-layout optimizer or NASA POWER analysis Skill from this scan.** Search surfaced existing implementations including [funkybooboo/sunfarm](https://github.com/funkybooboo/sunfarm), [AppGambitStudio/solar-panel-sim](https://github.com/AppGambitStudio/solar-panel-sim), and [juliagsch/SunPlace](https://github.com/juliagsch/SunPlace), plus NASA POWER and solar-potential Skills in public skill repositories. These establish functional overlap, but this brief search did not assess their accuracy, licenses, or adoption. It also did not identify a specific gap that could be tested, so no replacement was started.

These screens are qualitative discovery only. No star, install, or user-demand statistics were used to rank them.


## Ecosystem index check — 2026-12-03

Checked the official public skills.sh search and same-name detail routes for the four published Skills:

| Requested repository | Exact search | Detail route | Result |
|---|---|---|---|
| `ahmedalihussein23/repository-map-skill` | [Search](https://www.skills.sh/search?q=ahmedalihussein23%2Frepository-map-skill) | [Detail](https://www.skills.sh/ahmedalihussein23/repository-map-skill/repository-map-skill) | No search result; detail route 404 |
| `ahmedalihussein23/dataset-quality-skill` | [Search](https://www.skills.sh/search?q=ahmedalihussein23%2Fdataset-quality-skill) | [Detail](https://www.skills.sh/ahmedalihussein23/dataset-quality-skill/dataset-quality-skill) | No search result; detail route 404 |
| `ahmedalihussein23/release-preflight-skill` | [Search](https://www.skills.sh/search?q=ahmedalihussein23%2Frelease-preflight-skill) | [Detail](https://www.skills.sh/ahmedalihussein23/release-preflight-skill/release-preflight-skill) | No result under this owner; detail route 404 |
| `ahmedalihussein23/web-motion-source-audit-skill` | [Search](https://www.skills.sh/search?q=ahmedalihussein23%2Fweb-motion-source-audit-skill) | [Detail](https://www.skills.sh/ahmedalihussein23/web-motion-source-audit-skill/web-motion-source-audit-skill) | No search result; detail route 404 |

The name `release-preflight-skill` does appear under other owners' repositories ([windowswidget](https://www.skills.sh/fabioc-aloha/windowswidget/release-preflight-skill), [lithium](https://www.skills.sh/fabioc-aloha/lithium/release-preflight-skill)); those are not Ahmed's repository. “No result” is only the status of these public directory queries at the checked time, not a claim that the GitHub projects are unavailable.

A first-party [GreenSock React Skill](https://github.com/greensock/gsap-skills/tree/main/skills/gsap-react) is separately visible on [skills.sh](https://www.skills.sh/greensock/gsap-skills/gsap-react) and covers `useGSAP`, React integration, and animation cleanup. This further rules out a generic GSAP-React Skill as a distinct next product. No install was repeated to avoid generating directory telemetry.


Official [skills.sh CLI documentation](https://www.skills.sh/docs/cli) says `npx skills add <owner/repo>` is the installation path and that opt-out-able install telemetry is used for leaderboard ranking. The prior installation checks deliberately set `DISABLE_TELEMETRY=1`; no extra installs were generated for ranking, and the docs checked did not describe a manual repository-submission endpoint. This explains why install compatibility can be verified while directory visibility remains absent. It is not a reason to simulate installs.

## Candidate prepared — NASA POWER Daily JSON QC Skill (2026-12-03)

**Candidate name:** nasa-power-json-qc-skill  
**Publication status:** READY LOCALLY, NOT PUBLISHED, NOT COUNTED  
**Direct differentiator:** audit an already-saved NASA POWER Daily Point JSON response locally before analysis. Check the API-shaped envelope, date keys and bounds, parameter-unit metadata, required variables, declared fill values, missing parameter-day records, and finite coordinates/values. The report omits raw readings and coordinates; the utility performs no network request.

### Competitor and source review

- [NASA POWER Daily API](https://power.larc.nasa.gov/docs/services/api/temporal/daily/) provides daily solar/meteorological time-series responses, including JSON.
- [NASA POWER Validate API](https://power.larc.nasa.gov/docs/services/api/validate/) compares POWER data with supported ground-based observations. This candidate does not do that physical validation; it audits local file structure/metadata.
- [pvlib NASA POWER I/O](https://github.com/pvlib/pvlib-python/blob/main/pvlib/iotools/nasa_power.py) supports retrieving POWER data and mapping variables/units. This candidate does not retrieve or transform values; it checks a saved JSON file.
- [ruiduobao/geoskill-nasa-power-download](https://github.com/ruiduobao/geoskill-nasa-power-download) documents NASA POWER data download and parameter metadata. [ruiduobao/geoskill-solar-energy-potential](https://github.com/ruiduobao/geoskill-solar-energy-potential) estimates PV potential. These overlap in data source but not in the proposed offline intake-QA output. No source code was copied.

One read-only live Daily Point API response confirmed the observed JSON envelope, nested date keys, parameter unit metadata, LST time-standard field, and declared -999.0 fill value. The live response was not bundled; only a clearly labeled synthetic fixture is included.

### Quality gate performed locally

- 11 unit tests passed using synthetic API-shaped fixtures (valid response, fill values, date gaps, missing parameter, expected-unit mismatch, malformed/out-of-range dates, invalid coordinates/fill value/geometry, duplicate JSON keys, non-finite values, and API messages).
- Python compilation and CLI smoke test passed; the synthetic fixture returned PASS.
- Metadata/layout and secret-pattern checks passed for 14 files.
- Runtime script contains no network, process-launch, or eval/exec APIs.
- **Not tested:** public npx skills add installation or agent runtime compatibility.

### Blocker and count treatment

GitHub's browser session was signed out. The available GitHub integration exposes file/commit operations for existing repositories but no repository-create operation. No credentials or challenge were requested or bypassed. The product is not publicly reachable and is not added to the verified total. A tested source bundle is preserved separately for publication after the account session is available.
