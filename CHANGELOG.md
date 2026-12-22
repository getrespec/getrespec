# Changelog

What changed in each Respec release. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/): a new minor version adds features, a patch fixes things. While Respec is 0.x, a minor version may also change file formats; those releases say so under **Migration**.

To update an existing copy, run `/respec update` in your agent. Your `learner/` folder is never touched by an update.

## [Unreleased]

### Added
- `learner.resume_on` in `learner/state.json`: tell your agent you're taking a break until a date, and it records your first day back. The field is optional; `check-state` accepts it and checks that it's a date.

### Changed
- The module page is easier to scan. Above the title: the module's id and type; below it: how it went (status and scores, or the stage you're at for the active module). The objectives, why it matters and further reading sit in a rail next to the lesson instead of a fold-out above the tabs, with the lesson's contents on top; the section you're reading is marked as you scroll. Review notes have their own tab. Quizzes and evaluations read on the page instead of in cards.
- Concepts read top to bottom: the definition leads, and each other part ("Bridge", "In a real call" …) has a small heading above its text. A part that is only code shows as a code block. The glossary is a definition list.

### Fixed
- On a 320px-wide phone the header no longer pushes the theme button off the screen, and long inline code wraps instead of widening the page.
- Code blocks that scroll sideways can be scrolled with the keyboard, the active module's id in the curriculum has enough contrast, and links in secondary text are underlined.

## [0.5.0] - 2026-12-01

### Changed
- Lesson pages read more evenly. The lesson sits on the page instead of in a card, in larger text, with every box (scenario, reminders, tables, code) ending at the same right edge. Each part of a concept ("What it is", "Bridge" …) has its label in a narrow left column. Wide tables use the full width, so their cells no longer wrap word by word. The contents rail lists the subsections of the section you're reading. The assignment tab uses the same column and text size.
- One type, spacing and corner scale for the whole dashboard, and the site's fonts (Schibsted Grotesk, Instrument Sans, JetBrains Mono), bundled so they work offline.
- New colors, matching the redesigned getrespec.dev: cream paper, deep-teal ink, an indigo accent and olive gold. The dashboard (light and dark), the interview dossier, the favicon and the README badges use them; text contrast is the same or better than before.

### Fixed
- In a concept, bold text in the middle of a paragraph ("…, **not** this") no longer breaks the paragraph apart as if it were a label.

### Added
- Virtual customer for the customer-facing roles: one fictional company (`data/scenarios/larkspur-freight.md`) that AI Solutions Engineer, AI Consultant, Forward Deployed Engineer and AI Developer Advocate enter at different points. Your agent plays the customer in your language (`/respec customer`): a discovery call where some facts come out only if you ask the right question, then a demo where the customer pushes back. The capstone rubric scores discovery, scoping, the build, the demo and your reasoning.
- New role: AI Developer Advocate, in the customers family: developer relations for AI APIs and tools (demos, content, community, feedback to product). Built from 13 postings; new catalog skills for developer content, community, and SDKs and developer experience.
- New role pack: AI Consultant, in the customers family. In 2026 the role advises and builds: use cases ranked with the client, the first agent or integration, and adoption until people use it. Built from 13 postings; new catalog skills for AI strategy and for adoption.
- New role: AI Data Engineer, in the platform and data family: data engineering for LLM and agent consumers (unstructured-data pipelines, embeddings and indexes, governed data for agents). Built from 9 postings and marked as thin evidence; re-checked at the next market update.
- New role: LLMOps Engineer, in the platform and data family. It runs the platform other teams' LLM features stand on: a gateway over providers and self-hosted models, cost, reliability, observability and eval gates. Built from 15 postings; the shortest AI path for DevOps, SRE and platform engineers. New catalog skill: the LLM gateway.
- New role: AI Solutions Engineer, in the working with customers family. The technical half of selling an AI product: discovery, demos and proofs of value, architecture and security questions, handover to delivery. Built from 18 postings. New catalog skill: technical pre-sales.
- New role: AI Agent Engineer, in the building LLM applications family. It builds agents that do work: tools, MCP, multi-step workflows, agent evals and permissions. Built from 13 postings; the next step after the AI Engineer pack, with which it shares 16 of its 18 core skills.
- New role: AI Test Engineer, in the quality and security family. It owns the quality of AI features: evals, agent and RAG testing, hallucination checks and regression gates, next to UI and API test automation. Built from 15 postings; the shortest path for QA engineers and SDETs. Two new catalog skills: test automation and test strategy.
- Roles come in families: building LLM applications, working with customers, platform and data, quality and security, and the AI-fluent version of your current role. `/respec role` now helps you pick a direction first, then compares only the roles in that family. Each role pack names its nearest roles and how many core skills they share, so you can see what a later switch keeps. `target_role` in your state records the family.
- Dashboard: a light/dark button in the top-right corner. Your pick is kept in the browser; until you pick, the dashboard follows your system theme.
- Terminal dashboard: `node scripts/tui.mjs` is the dashboard as a terminal app, for a second terminal or a split pane next to your agent. It updates live; tabs for the overview, curriculum, reviews and activity; open a module to read its lesson, quiz, assignment, evaluation and files; search and filter the curriculum, copy your next command, or open a page in the web dashboard. Needs Node 22 or later.

## [0.4.0] - 2026-11-27

### Added
- Feedback: after your first module and at the end of each phase, the agent offers a link to a GitHub feedback form with only your Respec version and target role filled in. You write the rest and send it yourself. New issue forms for something that broke, a missing role or market, and general feedback.
- `scripts/check-state.mjs` checks `learner/state.json` after every change the agent makes: statuses and stages, one active module, dates, catalog skill IDs, coverage that points to real modules, and modules ordered after the skills they need. The agent fixes errors before going on, so a slip in the state is caught before it breaks the dashboard or loses progress.
- `test/e2e/plan.mjs`: an end-to-end check that runs `/respec plan` with a real Claude Code agent on the sample learner (a fresh plan, and a role change that should carry over finished skills) and checks the state it writes. Run by hand before releases that change the agent's instructions.

### Changed
- Sample learner: locked modules reordered to follow the skill catalog's prerequisites (evals before agents, RAG design before vector search, observability before cost).

## [0.3.0] - 2026-11-26

### Added
- A shared skill catalog, `data/skills.md`: each skill is defined once (outcomes, prerequisites, how to check it) with a stable ID such as `agent.tool-use`. Different job titles mostly ask for the same skills, so progress will carry over between roles. All six role packs now point to it, with their own priority, posting counts and depth (`basic`, `working`, `deep`) per skill. `/respec plan` records skills by catalog ID, counts what you already learned for an earlier role as known, and tells you how much of neighbouring roles your plan covers; `/respec role` uses the same overlap when you change role.

### Changed
- AI Product Engineer role pack: all nine postings re-read in full and every count checked again. RAG shows up in 3 of 9 postings (was 2), deploying and running in production in all 9, evals in 6; a new "Re-check" table shows which posting asks for what.

### Migration
- `learner/state.json` moves to schema v3: skills in your coverage map and modules are recorded by catalog ID (`agent.tool-use`) instead of the role pack's own IDs (`B1`). `/respec update` runs `node scripts/migrate-state.mjs` for you; it keeps a backup (`learner/state.v2.backup.json`), changes no module, status or score, and copies a coverage item when its old skill was split into several catalog skills. Copies carry the skill's English name until the next `/respec plan`.

## [0.2.0] - 2026-11-25

### Added
- The dashboard's menus, buttons, and labels now appear in your language, not only in English and Turkish: your agent writes them to `learner/ui-strings.json` when you start, and `/respec update` keeps them current. Dates and numbers follow your language too.

## [0.1.0] - 2026-11-25

The first public release.

### Added
- `/respec start`: profile from your CV or a few questions, plus a short placement assessment.
- `/respec role`: 2–3 recommended AI-era roles based on sourced job-market data (`data/market/roles.md`).
- `/respec plan`: a preference interview (goal, scope, the project or domain lesson examples come from), a skill map of the whole role, and a personal curriculum that starts with a role map (`m00`).
- `/respec next` and `/respec submit`: lesson → quiz → review → assignment → evaluation, with spaced repetition of weak points.
- `/respec dossier`: turns a passed assignment into an interview dossier (HTML, plus a PDF printed with your Chrome or Edge). The first page explains it in plain words for recruiters; the technical part has your decisions, evaluation and code excerpts. Offered after each passed assignment.
- Lessons that open with a real scenario from your chosen context, explain every term before using it, and walk through runnable examples line by line.
- Writing guides per language (`data/language/`) so lessons read like they were written in your language, not translated.
- A local, read-only dashboard (`/respec dashboard`): progress, skill map, lessons with a table of contents, quiz history, assignments, your code, and evaluations.
- A local LLM proxy that logs tokens and latency (never prompts or keys) as evidence for evaluations.
- Version info and update checks: `/respec update`, and a notice in the dashboard when a new release is out.
- Documentation in English and Turkish (`README.md`, `README.tr.md`).
- Licensed under the Functional Source License 1.1, Apache 2.0 Future License (`LICENSE.md`).
- Role packs (`data/roles/`): a sourced skill tree per role with priorities, prerequisites, outcomes, and how to check each skill, built from current job postings. Six roles: AI Product Engineer, AI Engineer, Forward-Deployed Engineer, AI-fluent developer, ML Engineer, and AI Security Engineer.
- `/respec update-trends` refreshes market data and role packs from primary sources, checks the providers' docs for new and deprecated features, and tells you which of your lessons may be out of date.
- Lessons follow the official docs of the model providers (Anthropic, OpenAI, Google, Ollama) and leave out theory you won't meet when building on their APIs.
- Quiz and review questions are asked plainly, one thing per question, and the role-map quiz (`m00`) grades only what its lesson covers.
- A release process for maintainers (`RELEASING.md`): every pull request adds a changelog entry, and merging a release pull request publishes the GitHub release.
- `/respec plan` asks for the job postings you're targeting, reads them, and makes sure the plan covers what they ask for.
- Lessons verify fast-changing facts (SDK details, model names, standard versions) against official sources and say when they did.
- The curriculum is checked for gaps at the end of each phase, before the capstone, and when the same question comes up twice.
- The README explains that local progress is a learning record, not a certificate, and how certification will work.
