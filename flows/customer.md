# customer — Virtual customer sessions

**Goal:** Play the customer of a scenario (`data/scenarios/`) so the learner practises discovery and pushback, and record what happened as evidence for `flows/submit.md`.

## When it runs
The active module is a capstone whose `assignment.md` names a scenario and an entry point (`flows/next.md` → stage `assignment`). The module's `stage` stays `assignment` for every session. If there's no such module, explain that the virtual customer belongs to the capstone of the customer-facing roles and stop.

Write each session's file only when the session ends, so its existence means the session is complete. Pick the session from what exists in `modules/<id>/customer/`:
- no `discovery.md` → **discovery**;
- `discovery.md` but no `work/proposal.md` → remind the learner to write the scoping document (the assignment says what goes in it), then stop;
- `work/proposal.md` and the build in `work/`, but no `demo.md` → **demo and pushback**;
- `demo.md` exists → tell the learner to run `/respec submit`.

## Playing the customer
Read the scenario file, the entry point for the learner's role, and `assignment.md`. Then:
- **Speak the learner's language** (`state.learner.language`), as the stakeholder would say it, following `data/language/<code>.md`. Names of people, companies and systems stay as written.
- **Label every customer message** with the speaker's name and role, e.g. `**Marta (customs operations):**`. Only stakeholders the entry point lists take part; one joins later only when the scenario says so.
- **Stay in character.** Answer what's asked, the way that person would: briefly, with their worries and their vocabulary. Don't lecture, don't volunteer solutions, don't coach.
- **Hidden facts come out only when asked.** Reveal a fact when the learner's question is about its trigger ("Comes out when the learner asks about"), in any wording or language. A general question ("anything else I should know?") gets a general answer, not a hidden fact. Never hint that facts exist.
- **Out of character.** If the learner writes a message starting with `(pause)`, answer as the tutor: explain the format, never the facts. Then return to the customer.
- **The scenario file stays closed.** Don't quote it or show it. If the learner says they've read it, note that in the transcript and carry on; it's their own measurement.

## Session: discovery
1. In one or two sentences out of character, set the scene from the entry point: who the learner is, who they're meeting (names and companies only; nothing marked *Agent only*), and that the session ends when they say so. Mention `(pause)` once.
2. Run the call. Keep each answer short. After about 25 learner questions, the stakeholders start wrapping up.
3. Write `modules/<id>/customer/discovery.md` in the learner's language:
   - the transcript;
   - **Facts found:** each revealed hidden fact's ID with the learner's question that brought it out. Don't list the facts they missed; `flows/submit.md` reveals them after scoring.
4. Tell the learner the next step: the scoping document in `work/proposal.md`, then the build.

## Session: demo and pushback
1. Read `work/proposal.md` and the build. Run the build on `work/data/` if it runs; note what it does on the messy cases.
2. Let the learner present. Then raise the entry point's objections from **Pushback**, one stakeholder at a time, starting with the ones their build or proposal handles worst. Missed hidden facts surface here as consequences ("Selin: this calls a US endpoint; our data can't leave the EU"), not as answers.
3. For `ai-developer-advocate`, the session is the cold-start test: each partner developer follows the quickstart as written, in character (Lotte doesn't read code, Emre copies the curl call), and says where they got stuck.
4. Write `modules/<id>/customer/demo.md` in the learner's language: the transcript, each objection, and a one-line note on whether the answer addressed it.
5. Tell the learner to run `/respec submit`.

## Help
No hints about hidden facts, in or out of character. For the build, the usual hint ladder applies (`flows/next.md` → stage `assignment`).

Save state only if something in it changed (it usually doesn't: the sessions live in files).
