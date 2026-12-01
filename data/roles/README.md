# Role packs

A role pack is the detailed, sourced skill map for one target role: what the role is today, which skills it expects, how important each one is, and what to learn first. The skills themselves (outcomes, prerequisites, how to check them) are defined once in [`data/skills.md`](../skills.md) and shared by all packs, because different titles mostly ask for the same skills. `/respec plan` builds a learner's coverage map and curriculum from the pack for their target role; `/respec update-trends` keeps packs current.

`data/market/roles.md` answers "which role should I aim for?". A role pack answers "what exactly do I need to learn for it?".

| Pack | Status | Last researched |
|---|---|---|
| [ai-product-engineer](ai-product-engineer.md) | researched | 2026-11-25 |
| [ai-agent-engineer](ai-agent-engineer.md) | researched | 2026-12-01 |
| [ai-consultant](ai-consultant.md) | researched | 2026-12-01 |
| [ai-data-engineer](ai-data-engineer.md) | researched | 2026-12-01 |
| [ai-developer-advocate](ai-developer-advocate.md) | researched | 2026-12-01 |
| [ai-engineer](ai-engineer.md) | researched | 2026-11-24 |
| [ai-fluent-developer](ai-fluent-developer.md) | researched | 2026-11-24 |
| [ai-security-engineer](ai-security-engineer.md) | researched | 2026-11-24 |
| [ai-solutions-engineer](ai-solutions-engineer.md) | researched | 2026-12-01 |
| [ai-test-engineer](ai-test-engineer.md) | researched | 2026-12-01 |
| [forward-deployed-engineer](forward-deployed-engineer.md) | researched | 2026-11-24 |
| [llmops-engineer](llmops-engineer.md) | researched | 2026-12-01 |
| [ml-engineer](ml-engineer.md) | researched | 2026-11-24 |

Every role in `roles.md` gets a pack, customer-facing and advisory roles included (decided 2026-12-01; from 2026-11-24 packs covered only roles whose main work is writing software). Roles in `roles.md` without a pack yet (today `ai-consultant`) fall back to their "Typical skills" line and a search of current postings; the agent should say so when it plans.

## Format

Start from [`_template.md`](_template.md). A pack has:

- **Front matter:** `role` (the id from `roles.md`), `title`, `family` (an ID from the Families table in `roles.md`), `status` (`draft` or `researched`), `last_researched`, `postings_reviewed`.
- **The role today:** what the work is, other titles it's posted under, anything that contradicts the short definition in `roles.md`, and a **Neighbours** line: the two packs that share the most of its `core` skills, with the counts ("shares 13 of its 20 core skills with …"). A skill counts as shared when it is `core` in both packs; `test/skills.test.mjs` checks the numbers.
- **Postings reviewed:** every posting the skill counts come from, with link, date, and where it was read. At least 10 postings (8 if the role is rare, and say so), from more than one market when possible.
- **Skill tree:** one row per catalog skill the role asks for, grouped by catalog area or by the role's own areas: the catalog ID, a short name, its priority in this role, how many of the reviewed postings ask for it, its depth (`basic`, `working`, `deep`), and what this role adds to the catalog's outcomes ("In this role"). Packs keep a `Was` column with their old ID (`A1`, `B2`…) until the release after v0.3.0; an old ID on several rows was split.
- **Learning order:** a typical path through the prerequisites, with any reason to deviate.
- **Market notes:** how the role shows up in specific countries.
- **Sources** and a **Changelog**.

## Rules

- **A role must say what's different.** Titles may overlap heavily in skills, but "The role today" names at least one real difference from its nearest pack, from the postings: who the customer is, what is shipped, the seniority, the depth of a shared skill, or the day-to-day. If the postings show none, the title becomes an "other title" of that pack instead.
- **Priority** follows the evidence: `core` = in at least half of the reviewed postings, or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings. Say when a skill is expected but rarely written down.
- **Never invent postings or counts.** If a posting was only partly read, mark it and treat counts as a lower bound.
- **Name standards with their version** (e.g. "OWASP Top 10 for LLM Applications 2026, LLM10:2026 Improper Output Handling"). Numbering changes between versions.
- **Skills live in the catalog.** Don't define a skill in a pack. If a posting asks for something no catalog skill covers, add it to `data/skills.md`; if a role needs a catalog skill deeper, set its depth instead of adding a near-duplicate.
- **Keep skill IDs stable.** Learners' coverage maps refer to them. Catalog IDs are never renamed or reused; retired skills move to the catalog's "Retired" section.
- **Counts and priorities belong to the pack.** Never add "Seen in" counts across packs: each comes from a different set of postings.
- Sources follow the same rules as `roles.md`: prefer primary sources, mark blogs and aggregators `evidence: weak`, date everything.
