---
role: ai-test-engineer
title: AI Test Engineer
family: quality-security
status: researched
last_researched: 2026-12-01
postings_reviewed: 15
---

# Role pack: AI Test Engineer

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** an "AI Test Engineer" owns the **quality of AI features**: builds eval sets and graders for output that is never exactly the same twice, tests agents, tool calls and RAG answers, checks for hallucination and unsafe output, and turns all of it into regression suites that gate releases, next to ordinary UI and API test automation. 12 of the 12 test-titled postings ask for prior QA, test or SDET experience.

The title covers three jobs. In the 15 postings reviewed:

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **Testing AI systems** | 10: P1, P4–P12 | Eval datasets, LLM-as-judge, agent and RAG testing, hallucination and safety checks, regression gates in CI, plus classic UI/API automation | **Yes, the target of this pack.** A QA engineer or SDET has the shortest path; a developer needs test strategy and automation habits too |
| **Using AI to test** | 2: P2, P3 (P1 and P4 do both) | Generating tests from requirements with Copilot or Claude Code, self-healing tests, agent-driven exploratory testing, reviewing generated tests | Yes, and short for anyone who already uses a coding agent; Respec's `dev` skills cover most of it |
| **Evaluation engineering** | 3: P13–P15 | Benchmarks and eval infrastructure at AI labs (Anthropic, OpenAI, Mistral); closer to research, no QA background asked | Harder: data pipelines, statistics, and often research or consulting experience. Posted as "Evaluation Engineer" or "Evals Engineer" |

**What makes it its own role:** next to [AI Engineer](ai-engineer.md), which builds the feature and writes its evals, this role owns quality across features: the test strategy, the release sign-off, and automation that is not about the model at all. It hires from QA and SDET backgrounds, a group the other packs don't serve.

Other titles for the same work: AI QA Engineer, Senior QA Engineer (AI Agents), AI Quality Engineer, QA Engineer (AI Systems), GenAI Test Engineer, SDET (AI Systems), AI Evaluation & QA Engineer; Evaluation Engineer and Product Evals Engineer (evaluation variant).

**Neighbours:** shares 9 of its 13 core skills with [AI Agent Engineer](ai-agent-engineer.md) and 8 with [AI Engineer](ai-engineer.md).

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby, GoHire public pages and APIs); "index" = a job index that copies the posting (freehire.me, Simplify), `evidence: weak` for anything the copy may have cut. P12 and P14 are older than 60 days but were still open on 2026-12-01. Not counted: Fidelity International "AI Test Engineer – Test Lead" (closed), Luxoft "QA Automation Engineer – GenAI/LLM Testing" (the readable text was a UAT role), Lingaro "Lead QA Engineer (AI Voice)" (too little text), and Apex Systems, Nexxa.ai and BIO (not readable).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | [HARMAN](https://jobsearch.harman.com/en_US/careers/JobDetail/AI-Test-Engineer-m-f-d/32321) | AI Test Engineer (m/f/d) | Garching (DE), hybrid | not shown | board | Both jobs. Structured evals of LLM and agent behaviour (instruction following, tool use, grounding, safety boundaries), multi-turn and speech flows; Python test frameworks, REST/JSON contract tests, CI quality gates; uses ChatGPT, Codex, Copilot and "critically" reviews their output; 5+ years QA |
| P2 | [WSA](https://careersapac.wsa.com/jobs/8590055-ai-test-engineer) | AI Test Engineer | Hyderabad (IN) | not shown | board | Using AI to test: Copilot or Claude Code turn user stories, acceptance criteria and Figma designs into automated tests; prompt and context engineering; review generated tests for traceability; 5–8 years QA; hearing-aid R&D |
| P3 | [QA Company](https://qacompany.nl/en/vacancy-ai-test-engineer/) | AI Test Engineer – Testing with AI / Agentic AI | Netherlands | not shown | board | Using AI to test: agent-driven exploratory testing, AI test oracles, self-healing tests, synthetic test data; Playwright/Cypress/Selenium, pytest, REST-assured, k6/JMeter, CI/CD; 3+ years; Dutch required; consultancy |
| P4 | [Hydra Host](https://jobs.gohire.io/hydra-host-uwnxgabz/ai-qa-engineer-308801) | AI QA Engineer | Remote (US) | 2026-11-27 | board | First QA hire. Seeded-defect fixtures, golden sets, LLM judge with a second validator; risk-based test plan and sign-off per release; Playwright; TypeScript, Python, SQL; uses LLMs daily to write tests and reviews them for false passes; Langfuse preferred; 4+ years QA |
| P5 | QAD | Senior QA Engineer, AI Agents | Pune (IN) | 2026-11-11 | index ([freehire](https://freehire.me/jobs/senior-qa-engineer-ai-agents-qad-wdhymo5z)) | ~20-agent product: routing, tool calls, multi-turn; golden sets, adversarial prompts, prompt-injection and jailbreak tests; regressions from model and prompt changes; Selenium/Playwright and API testing; 3–5 years QA |
| P6 | GCS | Senior AI QA Engineer – Agentic Systems & LLMs | Abu Dhabi (AE), hybrid | 2026-11-17 | index ([freehire](https://freehire.me/jobs/senior-ai-qa-engineer-agentic-systems-llms-gcs-b6flhw3v)) | Tool-use and trajectory evaluation; LLM-as-judge calibrated against human judgement; DeepEval, TruLens, RAGAS; LangSmith, Langfuse, OpenTelemetry; load testing; 5+ years QA, 2+ on ML/LLM |
| P7 | Dailoqa | Senior QA Engineer – Agentic AI Testing & Evaluation | Noida (IN) | 2026-11-10 | index ([freehire](https://freehire.me/jobs/senior-qa-engineer-agentic-ai-testing-evaluation-dailoqa-n3pad2qk)) | Owns quality and eval strategy for a multi-agent platform; RAG; hallucination and safety; Selenium/Playwright/Cypress/Robot; JMeter/k6/Locust; Python, Java or TS; Azure DevOps/GitHub Actions; 7–10 years |
| P8 | ConfigUSA | AI Test Engineer | Philadelphia (US), hybrid, contract | 2026-11-25 | index ([freehire](https://freehire.me/jobs/ai-test-engineer-configusa-npjobwdl), via Dice) | RAG retrieval relevance and faithfulness, chatbots and agents, LLM-as-judge, golden datasets, eval suites in CI/CD; Selenium/Playwright; Python; "only test engineers, not AI/ML developers"; insurance or finance preferred |
| P9 | Capgemini | Lead AI Test Engineer | London (UK) | 2026-11-16 | index ([freehire](https://freehire.me/jobs/lead-ai-test-engineer-capgemini-ltbleat2)) | Test strategy for ML and LLM apps, RAG, agents; drift and hallucination-rate metrics; bias and fairness; Postman/REST-assured; performance and security testing; Python; 10 years |
| P10 | Vialto Partners | AI Test Engineer – VLabs | Bengaluru (IN), hybrid | live on 2026-12-01 | index ([Simplify](https://simplify.jobs/p/9f9525d2-6d27-405e-97de-0168a08fd47f/AI-Test-Engineer)) | Python eval frameworks, AI-as-judge with calibration, adversarial inputs, drift detection on fixed baselines, release gating; Postman/Newman; DeepEval/RAGAS/promptfoo; 7+ years, 2–3 on AI |
| P11 | Reqiva | AI Evaluation & QA Engineer | Abu Dhabi (AE) | 2026-11-02 | index ([freehire](https://freehire.me/jobs/ai-evaluation-qa-engineer-reqiva-xmydscbg)) (short posting) | AI evaluation, prompt testing, LLM benchmarking; automated test frameworks; Python and data analysis; QA background required |
| P12 | [Cognition](https://jobs.ashbyhq.com/cognition/e6f55fdf-151d-4282-a600-b92e4124732f) | QA Engineer – APAC | India | 2026-02-27 | board | QA at an AI company (Devin, Windsurf): agentic task execution, multi-file edits; functional, regression, exploratory, E2E plans; release readiness; Python or TypeScript; 5+ years QA |
| P13 | [Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5477379008) | Staff+ Software Engineer, Safeguards Evals | New York, San Francisco, Seattle | 2026-11-09 | board | Evaluation variant: eval datasets from real misuse, agentic eval harness (precision, recall), grading accuracy, prompt injection; evals that gate training, agent changes and launches |
| P14 | [OpenAI](https://jobs.ashbyhq.com/openai/ef828b89-41ed-4cde-96a9-94ffe5770d4c) | Product Evals Engineer, ChatGPT Learning | San Francisco | 2026-08-04 | board | Evaluation variant: quality metrics for retrieval, factual accuracy, citations, safety; human labels plus model graders, calibrated; information-retrieval metrics; education domain |
| P15 | [Mistral AI](https://jobs.ashbyhq.com/mistral.ai/5e6f3efd-36a5-48ab-8643-843edaeee578) | Evaluation Engineer, Applied AI | Paris | 2026-10-19 | board | Evaluation variant: discovery with customers and experts, benchmarks where agents work inside real software (CAD), synthetic data, stress-testing evals; Python; 2+ years |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (8+ of 15), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. Nine postings were read from job indexes that may have cut text, so counts are a lower bound.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### quality: Testing and evaluating AI behaviour

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `quality.evals` | Evals | core | 12/15 | deep | Golden sets, seeded defects, LLM-as-judge checked against human labels (P4, P6, P10, P14); eval tools named: DeepEval, RAGAS, promptfoo, TruLens, LangSmith |
| `agent.evals` | Testing agents | core | 11/15 | working | Tool-call correctness, trajectories, multi-turn and multi-agent flows |
| `rag.design` | Testing grounded answers | core | 8/15 | working | Measure retrieval relevance, groundedness and citations; you test RAG, you don't have to build it |
| `quality.guardrails` | Hallucination, safety and output checks | core | 10/15 | working | Hallucination rate, out-of-scope and unsafe answers, bias checks (P9) |
| `quality.release` | Regression gates in CI | core | 10/15 | working | Eval suites in CI/CD that catch regressions from model, prompt or config changes; release sign-off |
| `quality.observability` | Tracing and drift | important | 5/15 | working | Read traces to find which step failed; drift detection on fixed baselines (P10) |
| `sec.red-teaming` | Adversarial testing | important | 6/15 | basic | Prompt injection, jailbreaks, data leakage as test cases; deeper work belongs to the AI Security pack |

### quality: Test engineering

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `quality.test-automation` | UI and API test automation | core | 12/15 | deep | Playwright or Selenium, pytest, Postman/REST-assured; load testing in 4/15 (P3, P6, P7, P9) |
| `quality.test-strategy` | Test strategy and design | core | 10/15 | deep | Risk-based test plans, deciding what gets an exact assertion and what an eval score, defect reports, release sign-off |

### llm and agent: How the system under test works

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition; "non-deterministic" written in 3/15 (P1, P4, P12) | working | Why the same input gives different output, and what that means for a pass/fail check |
| `llm.prompt-context` | Prompt testing | core | 11/15 | working | Write prompt test cases and catch regressions from prompt changes; judge prompts, not only product prompts |
| `llm.api` | Calling models from a test harness | core | definition; rarely written | basic | Every eval harness calls a model; retries, timeouts and cost per run |
| `agent.tool-use` | How agents call tools | core | counted with `agent.evals` (11/15) | basic | Build a small tool-using agent so you know what to test |

### eng and dev: Code and AI tools

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `eng.python` | Python | core | 9/15 | working | Test and eval frameworks, batch runs, data analysis |
| `eng.typescript` | TypeScript or JavaScript | important | 4/15 | basic | Playwright and front-end tests |
| `dev.lifecycle` | Writing tests with a coding agent | important | 4/15 (P1–P4) | working | Generate tests from user stories, acceptance criteria and designs; the core of the "using AI to test" variant |
| `dev.verify-output` | Reviewing AI-written tests | important | 3/15 (P1, P2, P4) | working | Catch false passes, weak assertions and tests that don't trace to a requirement |

### ml and work: Data, metrics and people

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `ml.datasets` | Eval data | important | 4/15 (P3, P13–P15) | working | Build, label and clean eval sets; synthetic data where real data can't be used |
| `ml.evaluation` | Model metrics | important | 5/15 | basic | Precision and recall, fairness, drift; enough to read a model's numbers critically |
| `work.stakeholders` | Reporting quality and risk | core | 13/15 | working | Bug reports and release sign-offs that need no follow-up questions (P4); quality trends for product and business |
| `work.domain` | A domain | important | 4/15 (P1, P4 preferred; P13, P14) | basic | Automotive and devices, GPU infrastructure, trust and safety, education |

## Learning order

Prerequisites in the catalog define the order.

**From QA or SDET** (the shortest path): `llm.behavior` → `llm.api` → `llm.prompt-context` → `quality.evals` → `quality.guardrails` → `agent.tool-use` → `agent.evals` → `rag.design` → `quality.release` → `quality.observability` → `sec.red-teaming` → `dev.lifecycle` → `dev.verify-output` → capstone (an eval and regression suite for a small LLM feature with an agent and RAG, running in CI, with a test plan and a release sign-off) → `work.stakeholders` through the capstone write-up. `quality.test-automation` and `eng.python` are usually known, and so is the classic half of `quality.test-strategy`; check them in placement, and teach the AI half of the strategy (exact assertion or eval score) after `quality.evals` and spend the saved time on `quality.evals`, the skill that separates this role from ordinary QA.

**From development:** `quality.test-automation` first (12 of the 12 test-titled postings expect QA experience) → `llm.behavior` → `llm.api` → `llm.prompt-context` → `quality.evals` → `quality.test-strategy` (it needs `quality.evals`: the plan decides what gets an exact assertion and what an eval score) → the rest of the path above. Skip a foundation only when placement confirms it. A developer who has the `ai-engineer` pack's evals and agents has most of the AI part and needs mainly the test-engineering skills.

**Evaluation variant:** add `ml.datasets` and `ml.evaluation` at `working` depth, and practise turning a vague quality goal ("educational usefulness", P14) into measurable criteria.

## Market notes

**Turkey (2026-12):** no posting titled "AI Test Engineer" or "AI QA" found on kariyer.net or through web search. AI engineer postings there list model testing as one duty (e.g. "model performansını izleme, test etme"). A Turkish learner should aim for remote roles or for QA roles at companies building LLM features.

**India and the Gulf (2026-11):** the largest group in this sample (P2, P5, P7, P10, P12 in India; P6, P11 in Abu Dhabi), mostly senior (5–10 years).

**Europe and the US (2026-11):** Germany (P1), Netherlands (P3, Dutch required), UK (P9), France (P15); US postings include a first-QA-hire role at a startup (P4) and a contract role (P8). The evaluation variant sits at AI labs in the US and France.

## Sources

- The postings in the table above (read 2026-12-01).
- [ZipRecruiter – AI Test Engineer jobs](https://www.ziprecruiter.com/Jobs/Ai-Test-Engineer) (2026-09): 1,000+ listings, USD 33–63/hour; `evidence: weak` (aggregator).

## Changelog

- 2026-12-01: first version, from 15 postings (7 markets). Added catalog skills `quality.test-automation` and `quality.test-strategy`.
- 2026-12-01: Neighbours line updated for the new `ai-agent-engineer` pack.
