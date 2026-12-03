# Competitor scan — 2026-12-03

This is a focused qualitative scan of public repository documentation, not a market-size or adoption study. GitHub star, fork, install, and growth figures were not exposed in the reviewed connector results and are intentionally omitted. No competitor code was copied or redistributed.

## Current Project 500 inventory

The owner account returned eight repositories total. The verified Project 500 inventory remains five products: four Skills and one Agent. The remaining repositories were not counted.

## Frontend motion opportunities reviewed

| Candidate area | Direct public comparator | Evidence reviewed | Decision |
|---|---|---|---|
| Reduced-motion CSS audit / motion accessibility | [MasterPlayspots/motionspec](https://github.com/MasterPlayspots/motionspec) | Public README describes an MIT-licensed MCP server and CLI that checks reduced-motion guards and pause paths in loaded CSS, and provides CI baseline guidance. | Do not publish a generic reduced-motion auditor; direct overlap is substantial. A distinct product would need a tested capability beyond the documented scope. |
| Scroll-driven animation and view-transition accessibility | [css-scroll-driven/scroll-a11y-audit](https://github.com/css-scroll-driven/scroll-a11y-audit) | Public README describes an MIT-licensed CLI and browser bookmarklet for scroll-driven animations and view transitions, with WCAG-mapped checks and documented limitations. | Do not create another general scroll-motion accessibility auditor. |
| GSAP in React guidance | [eli-ovops/skill-gsap-react](https://github.com/eli-ovops/skill-gsap-react) | Public README describes a Skill focused on useGSAP, refs, gsap.context(), and cleanup; repository license is MIT. | Do not publish a broad GSAP/React setup Skill without a concrete new integration or tested outcome. |

The competitor READMEs and license files were read through the GitHub connector. We did not clone or execute these competitors, so their advertised features and test badges were not independently validated. No stars or install counts are asserted.

## Publication status and blocker

A read-only browser check of [the public profile](https://github.com/ahmedalihussein23) showed the account signed out. [GitHub's new-repository route](https://github.com/new) redirected to sign-in. No credentials were entered, and no account changes were attempted. The available GitHub connector can edit files in existing repositories but exposes no repository-creation operation.

The previously prepared NASA POWER Daily JSON QC Skill remains local-ready and separately packaged, but has no independent public repository, no verified public installation command, and is not included in the verified count.

## Next action

Once authenticated repository creation is available, publish and verify the NASA POWER package first. Continue the frontend-motion queue only when a candidate has a documented differentiator over the comparators above and its own tests pass.
