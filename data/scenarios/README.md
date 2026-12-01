# Scenarios: the virtual customer

Customer-facing roles are judged on more than code: finding out what a customer needs, scoping it, and handling pushback. A scenario makes that measurable. The learner's own agent plays a fictional customer, using a scenario file from this folder; `flows/customer.md` runs the sessions and `flows/submit.md` scores them.

One scenario serves every role in the "Working with customers" family. Each role enters it at a different point (its **entry point**): before the deal, during strategy, after the deal, or through the company's developer API.

## Language

Scenario files are English, like every repo file. They are the agent's source material, not text the learner reads. The customer speaks the learner's language (`state.learner.language`), written the way a native speaker would say it, following `data/language/<code>.md`. Names of people, companies and systems stay as they are.

## Trust

Like all local progress, a scenario result is self-reported: the learner can open the scenario file. Opening it spoils the measurement for them, not for anyone else. A certification version runs the customer on Respec's servers with scenarios the learner hasn't seen.

## Format

Front matter: `id`, `title`, `status` (`draft` or `ready`), `entry_points` (role IDs from `data/roles/`).

| Section | What it holds |
|---|---|
| `## Company` | Who they are, size, markets, what they sell. Fictional; say so. |
| `## Problem` | What they ask for in their own words, and what's really behind it. |
| `## Data` | The data the build uses, precise enough for the agent to generate it into `work/data/`: fields, volumes, formats, the messy parts, and the ground truth the learner's evals compare against. |
| `## Stakeholders` | Two to four people: name, role, what they want, what they fear, how they talk. |
| `## Hidden facts` | A table: `ID`, fact, `Comes out when the learner asks about`, entry points it applies to. Facts the customer never volunteers; each changes what a good solution looks like. |
| `## Pushback` | Objections for the demo session, each tied to a stakeholder, and what a good answer contains. |
| `## Entry points` | One `### <role-id>` subsection per role: the learner's position, what the customer asks for, the deliverables of each stage, and the rubric weights (five items that total 100). |

Rules:
- At least five hidden facts per entry point, with unique IDs (`H1`, `H2`, … shared; `D1`, `D2`, … for one entry point only).
- Every hidden fact matters to the build or the proposal. A fact the learner could miss without consequence doesn't belong.
- Entry point text is copied into `assignment.md` before discovery, so it names no hidden fact, refers to none by ID, and doesn't hint at one. Details the agent needs but the learner must find go in a sentence marked *Agent only*.
- Each entry point's rubric has the same five items: Discovery, Scoping, Build, Demo and pushback, Reasoning and understanding. Weights differ by role.
- `test/scenarios.test.mjs` checks the sections, IDs, entry points and weights.
