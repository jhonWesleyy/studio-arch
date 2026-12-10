# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is

Planning and governance workspace for **Arch Studio**: a premium landing page for a high-end architecture firm, built through a staged, multi-agent process. Write project docs and stage deliverables in Brazilian Portuguese (pt-BR). Respond to the user in the language they use.

**There is no application code yet**, so there are no build, lint or test commands. Code is only written in ETAPA 07 (Frontend Implementation). Until then, the work is producing Markdown deliverables for the current stage.

## Sources of truth (read in this order)

1. `docs/PROJECT MASTER CONTEXT.md`: the source of truth for vision, brand, stack, `src/` structure and non-negotiable rules (not for approval status; see `APPROVED_DECISIONS`).
2. `docs/adr/` (one file per ADR, index and template in `docs/adr/README.md`): technical baseline ADR-001…015, formally validated by the user on 2026-11-13. A validated ADR is not rewritten; a changed decision gets a new ADR that supersedes it.
3. `docs/PROJECT ROADMAP.md`: the 10 stages (ETAPAs), their gates, Definition of Done and rejection criteria.
4. `docs/agents/*.md`: the single source for what each specialist agent may and may not do. `docs/AGENT OPERATING SYSTEM.md` holds only the shared mission, universal rules and hierarchy.
5. `docs/agents/00-project-orchestrator.md`: Project Orchestrator persona, the continuity process and the governance-file hierarchy (`APPROVED_DECISIONS` > `CONSTRAINTS` > `ACCEPTANCE_CRITERIA` > `CURRENT_STATUS` > `NEXT_ACTIONS`).

The approved deliverables for Etapas 01–06 are in `docs/deliverables/stage-NN-*/`, one stage folder per deliverable. The current stage and gate status is in `claude/context/CURRENT_STATUS.md`.

## Current state

The live state of stages and gates is recorded **only** in `claude/context/CURRENT_STATUS.md`; read it at the start of every session. Do not restate the status in other documents: point to that file instead. On approval status, `claude/governance/APPROVED_DECISIONS.md` takes precedence over every other document.

Standing rules, whatever the current stage:

- Only the user approves gates. Validating a specification is not accepting a gate.
- A stage never starts before the previous stage's gate acceptance is recorded. The visual baseline was approved in G2; later token additions require a TC proposal and the user's approval.
- Do not infer gate approval from roadmap or ADR text. ADR-001…015 are formally validated; gate approval is recorded in `claude/governance/APPROVED_DECISIONS.md`.
- Files under `claude/` provide continuity and governance; maintain them as decisions and project state change.

## Layout

The root holds only `CLAUDE.md`, `README.md`, `claude/` and `docs/`. It is kept clear because the application (`src/`, `public/`, `tests/`, `package.json`, configs) is created at the root in ETAPA 07. Do not add other root folders without an explicit decision.

- `docs/`: project documentation.
  - `PROJECT MASTER CONTEXT.md`, `PROJECT ROADMAP.md`, `AGENT OPERATING SYSTEM.md`.
  - `adr/`: one file per ADR.
  - `agents/`: prompt definitions for the 8 agents (00 Orchestrator → 07 Technical Review). The Orchestrator coordinates and recommends approvals, and never implements; only the user approves gates.
  - `deliverables/stage-NN-*/`: deliverables by stage, including working drafts for that stage. ETAPA 01 has the architecture deliverable, which also holds the technical review and gate acceptance records.
  - `templates/`: reusable templates for other projects (orchestrator persona, four-round prompt flow, governance kit). Not instructions for this project.
  - `archive/`: material already executed, kept for reference only. Do not follow it as current instruction.
- `claude/`: state, governance, change history and next actions (`context/`, `governance/`, `handoff/`, `memory/`). Project content (agents, deliverables) does not go here.

## Governance workflow

When starting a session: read `CURRENT_STATUS`, `APPROVED_DECISIONS`, `CONSTRAINTS` and `NEXT_ACTIONS` under `claude/`, then continue from the last validated point. Never redo analysis that is already approved.

After work:
- Approved decision → `claude/governance/APPROVED_DECISIONS.md`
- Relevant change → `claude/memory/CHANGE_HISTORY.md`
- Current state → `claude/context/CURRENT_STATUS.md`
- Next step → `claude/handoff/NEXT_ACTIONS.md`

Always keep approved facts, hypotheses, pending items, dependencies, risks and recommendations separate. Never present a suggestion as a decision, and never mark something approved without the user's approval. A stage is done only when its deliverables are produced, the docs are updated, its criteria are met and its approval is recorded.

## Architecture baseline (ADRs validated on 2026-11-13)

- Next.js (App Router; latest stable major, pinned in ETAPA 07 — 16 as of 2026-11-13), React 19, TypeScript strict (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitOverride`), Tailwind CSS v4, GSAP + ScrollTrigger, Three.js + React Three Fiber + Drei. Quality tooling: ESLint, Prettier, Husky, lint-staged. Runtime: Node LTS line with pnpm (exact versions pinned in ETAPA 07). The folder is not a Git repository; Git and hooks are created in ETAPA 07.
- `src/` = `app/ features/ components/ lib/ motion/ three/ types/ styles/ content/`. Code is organized by feature: `features/{hero,manifesto,projects,method,studio,contact}/`, each owning its own components, hooks, data, motion and types.
- **Server First:** everything starts as a Server Component. Use client components only when necessary, and keep motion and 3D isolated and lazy-loaded.
- **Hard isolation rules:** Three.js code only in `three/` (never inside features); features mount scenes only through a lazy, client-only entry exported by `three/`. `motion/` owns GSAP setup, shared primitives, global providers and how animations behave under reduced motion; `features/*/motion/` may hold feature-specific timelines built on it. Detection of the reduced-motion preference lives in `lib/accessibility/`, consumed by both `motion/` and `three/`.
- **Composition root:** `app/` may import features, shared components, `lib/`, `content/`, `types/`, plus only the public providers of `motion/` (`motion/providers/`) and the lazy entry of `three/`. No layer imports `app/`; no feature imports another feature; `components/`, `motion/` and `three/` never import each other. The full dependency graph is in the ETAPA 01 deliverable, section 5.4.
- **Design System structure (values belong to ETAPA 02):** tokens live in `src/styles/tokens/` in three tiers (component → semantic → primitive); CSS is the single source of values. Components and features use only semantic or component tokens, never primitives or arbitrary values. `components/` is layered `shared` → `layout` → `primitives`, and shared components are presentational: no GSAP, no narrative animation (CSS state transitions are allowed), no data fetching, no knowledge of features. `motion/` and `three/` read durations, easings and colors only through the typed bridge `lib/design-tokens/`. See deliverable section 4.5 and ADR-015.
- The validated ADRs record Vite/Gatsby/Astro (ADR-001) and Framer Motion/Anime.js/Motion One (ADR-006) as rejected alternatives.
- Requirements: SEO (Metadata API, OpenGraph, Twitter Cards, JSON-LD, sitemap, robots, canonical) and WCAG 2.2 (reduced motion, keyboard navigation, visible focus, semantic HTML). Lighthouse targets: Performance 95+, SEO/Accessibility/Best Practices 100.

## Design direction

Minimal, editorial, cinematic: "Apple × Aesop × Studio MK27". Lots of negative space, a rigid grid, a restrained palette. Motion and 3D exist to serve the narrative and are never decorative. Avoid SaaS or corporate aesthetics, gratuitous effects, unnecessary cards and generic carousels.
