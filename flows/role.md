# role — Role discovery

**Goal:** Help the learner pick a direction first (a family of roles), then a role inside it, based on their profile and current job-market data.

## 1. Inputs
- `learner/profile.md` (if missing, suggest `/respec start` first)
- `data/market/roles.md`: the **Families** table and the role entries. If `last_updated` is older than 60 days, suggest `/respec update-trends` first; if the learner declines, continue with the existing data but say so.
- The role packs in `data/roles/` (their **Neighbours** lines say which roles overlap)

## 2. Assessment
For each family, and for each role in it, consider:
- **Transferable skills:** what in their experience applies directly
- **Skills already learned in Respec** (when changing role): the role packs share catalog skills (`data/skills.md`), so count how many of each role's `core` skills the learner already has (`known` coverage items or completed modules). Say it as "you already have 9 of its 14 core skills"; never add up posting counts from different packs.
- **Missing skills:** compare with the "doesn't know" list from placement
- **Demand:** based on their target market (use the "Market notes" section for their country when available)
- **Constraints:** English load, need for Python, customer-facing work, weekly hours
- **Enjoyment:** the kind of work they enjoy most. This decides the family more than anything else: building products, talking to customers, running models and data, or testing and breaking systems.

## 3. Family
Recommend one or two families, each with the reason in the learner's own terms ("you enjoy explaining things to users more than tuning models"). Show every family in one short list so they see the whole map, with the recommended ones marked.

- Always mention **"Your role, AI-fluent"** (`ai-fluent`); for most learners it's the shortest path.
- Leave the decision to the learner. Torn between two families: offer the trial module (§5).

## 4. Role inside the family
Give a table in chat for the chosen family's roles only: role | why it fits you | why it might not | rough transition time (as a range, based on weekly hours) | demand signal (with source and date).

- Under the table, give each role's **Neighbours** line from its pack, so the learner sees which roles share most of the work and that a later switch keeps their progress.
- Highlight one role and say why, but leave the decision to the learner. Say that the time estimates are rough.
- A family with one role: confirm it instead of a table, and still give its Neighbours line.
- A role without a pack yet: say so; `/respec plan` will fall back to its "Typical skills" line and a search of current postings.

## 5. Undecided: trial module
If the learner is torn between two families or two roles, offer a 1–2 week trial module. Example (for deciding between the interface layer and the model layer):
1. Build a streaming chat UI with a stop button, retry, and keyboard and screen-reader checks
2. Add one tool; show its calls and results in the UI
3. Write 20–50 eval cases before tuning the prompt; run each more than once
4. Log latency and token usage per request
5. Try prompt injection and HTML in the output

Afterwards ask: Did debugging non-deterministic output interest you or wear you out? Did you enjoy the interface layer or the model layer more? Would you spend days writing evals?

Add the trial to the state: `{ "id": "trial", "title": "<'Trial module' in the learner's language>" }` in `curriculum.phases`, and a single `active` module with `phase: "trial"` in `curriculum.modules`. It runs through `/respec next`. Keep this phase and module when the real curriculum is built.

## 6. Choice
- Write the roles.md `id`, the family ID, role title, date, and the learner's own reason (in their words) to `state.target_role`: `{ "id", "family", "title", "chosen_at", "reason" }`.
- Log it in `history` and suggest `/respec plan`.
