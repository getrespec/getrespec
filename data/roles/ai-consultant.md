---
role: ai-consultant
title: AI Consultant
family: customers
status: researched
last_researched: 2026-12-01
postings_reviewed: 13
---

# Role pack: AI Consultant

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** in 2026 an "AI Consultant" **advises and builds**. The postings ask the consultant to find where AI helps in a client's business, rank the use cases by value and risk, build the first agent or integration themselves, and stay until people actually use it. Only one of 13 postings (P8, governance) is advice without building. What sets the role apart from the other packs is the work around the build: strategy and use-case portfolios (8 of 13), adoption and change management (7), and impact in business terms (7).

The title covers three jobs. In the 13 postings reviewed:

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **Client consulting: advise and build** | 8: P1–P8 | Consulting firms and partners: use cases with a client, then agents, integrations and pilots on Azure AI Foundry, Copilot Studio or the firm's own platform; one posting (P8) is AI governance | **Yes, the target of this pack.** Developers who like clients and variety; the build half is already theirs |
| **Strategy and value at an AI vendor** | 3: P9–P11 | Working with a customer's leadership after the sale: AI roadmap, ROI, adoption, expansion | Yes, with more business weight; the [AI Solutions Engineer](ai-solutions-engineer.md) does the same work before the sale |
| **In-house AI transformation** | 2: P12, P13 | Embedded in a company's own teams (marketing, sales) to change how they work: building their workflows, teaching them to build their own, governing the tools | Yes; the shortest path for a developer already inside a company |

**What makes it its own role:** the [Forward Deployed Engineer](forward-deployed-engineer.md) builds for one customer and writes most of the code; this role decides with the customer **what** to build and makes sure it's **used**, and builds the first version. Next to the [AI Solutions Engineer](ai-solutions-engineer.md), who works to win the deal, this role works after it, often for a consulting firm rather than a product company.

Other titles for the same work: GenAI Consultant, AI Strategist, AI Transformation Consultant, AI Transformation Lead, AI Enablement Engineer, Data & AI Consultant, AI Business Consultant.

**Neighbours:** shares 8 of its 11 core skills with [AI Solutions Engineer](ai-solutions-engineer.md) and 7 with [Forward Deployed Engineer](forward-deployed-engineer.md): the same customer work at a different point in the deal. The three it adds, strategy, adoption and impact, are core in no other pack.

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby public pages and APIs); "index" = a job index that copies the posting (freehire.me), `evidence: weak` for anything the copy may have cut. P1–P3 are in Dutch and P4 in German; their summaries are translated. Not counted: an AI Business Consultant in Utrecht (closed 2026-11-30), BCG Platinion "Senior AI Tech Consultant" in Istanbul (filled), ING Hubs "AI Consultant – Analytics Strategy & Transformation" in Istanbul (posted 2026-07-29, page not readable), WRITER "AI adoption lead" (customer training and success), Databricks "Customer Enablement Architect" (training programs), SoFi "Senior Staff AI Enablement Engineer" (an MCP gateway platform; belongs to the [LLMOps Engineer](llmops-engineer.md) pack), a Jobgether freelance "B2B AI Transformation Consultant" (a training offer, not a job).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | ZeroPlex | AI Consultant | Venlo (NL) | 2026-11-01 | index ([freehire](https://freehire.me/jobs/ai-consultant-p67gvg4g)) | Builds AI agents that automate clients' repetitive work, connecting systems that don't talk to each other; owns client conversations from scoping to delivery; mentors colleagues. "Not an adviser watching from a distance" |
| P2 | Advantive | AI Consultant | Weert (NL) | 2026-11-19 | index ([freehire](https://freehire.me/jobs/ai-consultant-qtpu6jz3)) | AI solutions and agents on Azure AI Foundry and Copilot Studio with several LLMs; security by design; Azure Automation |
| P3 | E-mergo | AI Consultant | Delft (NL), hybrid | 2026-11-18 | index ([freehire](https://freehire.me/jobs/ai-consultant-evn6nb7p)) | From first idea and prototype to a pilot and a system used in practice; finds where clients' opportunities are; generative AI on Azure AI |
| P4 | collective mind (via Instaffo) | AI Consultant | Leonberg (DE), hybrid | 2026-11-25 | index ([freehire](https://freehire.me/jobs/ai-consultant-m-w-d-instaffo-gmbh-7bjzzbd6)) | AI strategy and use cases for clients from Mittelstand to DAX; process analysis with feasibility, data, ROI and risk; pitches, workshops and proposals; specs on the firm's platform; EU AI Act and GDPR; project ownership through to production |
| P5 | Accenture | Data & AI Consultant | Kuala Lumpur (MY) | 2026-11-27 | index ([freehire](https://freehire.me/jobs/data-and-ai-consultant-accenture-kixgknhe)) | Data pipelines on Databricks and Spark, Python, SQL; GenAI, RAG and agentic AI desirable; requirements from clients, presenting solutions, translating technical ideas into business language |
| P6 | [Celonis](https://job-boards.greenhouse.io/celonis/jobs/8007989003) | Senior Data & AI Consultant | Amsterdam (NL) | 2026-09-30 | board | Called "Deployment Engineer" internally: delivers the platform for enterprise customers by directing AI agents to build data models and analyses, then validating and adapting the output; 7+ years |
| P7 | Infosys | Generative AI Consultant | Bengaluru (IN) | 2026-11-23 | index ([freehire](https://freehire.me/jobs/generative-ai-consultant-infosys-f3iwlaq5)) | Leads engagements from problem definition to diagnosis, solution design, development and deployment; reviews proposals; change management; coaches the team; GenAI, Python, Databricks |
| P8 | Atos | Senior AI Consultant – AI Trust & Governance | Amstelveen (NL) | 2026-11-15 | index ([freehire](https://freehire.me/jobs/senior-ai-consultant-2tqxu2h5)) | Client advisory, architecture and hands-on delivery in AI governance, responsible AI and compliance; contract |
| P9 | [Celonis](https://job-boards.greenhouse.io/celonis/jobs/8203723003) | Senior AI Transformation & Innovation Consultant | Munich (DE) | 2026-11-16 | board | Diagnoses strategic accounts' operations, builds domain-specific use cases, prototypes AI solutions, shows impact to C-level, drives adoption and value realization; workshops in German; 5+ years |
| P10 | [Cresta](https://job-boards.greenhouse.io/cresta/jobs/5446115008) | AI Strategist | US remote | 2026-10-06 | board | Contact-centre AI roadmap: automation opportunities ranked by ROI, a business case, alignment across CX, operations and IT; impact reported in executive terms; pilots of new AI features; customer insight back to product; 5+ years |
| P11 | [WRITER](https://jobs.ashbyhq.com/WRITER/f27740ea-19f4-4166-8ed3-4d7bb9a870ba) | AI transformation lead (West) | San Francisco | 2026-11-03 | board | Transformation partner to Fortune 50–100 customers: AI vision, C-suite relationships, value and ROI analysis, cross-functional programmes, frameworks for the wider team; 5–9 years |
| P12 | [Stripe](https://job-boards.greenhouse.io/stripe/jobs/8287910) | AI Transformation Lead, Marketing | US (several cities, remote) | 2026-11-20 | board | "Forward deployed AI accelerator" embedded with 25–45 marketers: finds their highest-leverage workflows, builds alongside them, teaches them to build their own tools, scales what works; success = workflows permanently changed; 5+ years |
| P13 | [Harvey](https://jobs.ashbyhq.com/harvey/56357288-3ba6-4808-8121-becc6c1efe38) | Senior AI Enablement Engineer, GTM | New York (also SF, remote) | 2026-11-16 | board | Audits the skills, plugins and agents sales teams built; measures use, consolidates and retires; ships new AI workflows; pilots with success criteria and an adopt, wait or pass call; governance of published skills; 5+ years |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (7+ of 13), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. Eight postings were read from a job index that may have cut text, so counts are a lower bound.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### work: Advising, deciding and making it stick

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `work.problem-framing` | Starting from the problem | core | definition | deep | Process analysis with the client before any solution (P4, P7) |
| `work.ai-strategy` | AI strategy and use cases | core | 8/13 (P3, P4, P7, P9–P13) | deep | Use cases ranked by value, feasibility, data and risk; a roadmap and business case leadership can sign |
| `work.stakeholders` | Stakeholders and executives | core | 10/13 | deep | Workshops and executive presentations; P9 runs them in German |
| `work.adoption` | Adoption and change | core | 7/13 (P4, P6, P7, P9, P11–P13) | deep | From first win to daily use (P12); retiring tools nobody uses (P13) |
| `work.impact` | Impact in business terms | core | 7/13 (P3, P4, P6, P9–P12) | working | ROI and value realization reported to leadership |
| `work.prototyping` | Prototypes and pilots | core | 8/13 (P1–P4, P9, P10, P12, P13) | working | Pilots with success criteria and a clear adopt, wait or pass call (P13) |
| `work.delivery` | Owning delivery | core | 8/13 (P1, P3–P8, P11) | working | Engagements from scoping to handover into production |
| `work.when-not-ai` | When not to use AI | important | prerequisite of `work.ai-strategy`; feasibility in P4, P13 | working | |
| `work.presales` | Proposals and pitches | important | 5/13 (P4, P7, P9–P11) | working | Proposals and statements of work at a consulting firm; expansion at a vendor (P11) |
| `work.domain` | Domain fluency | important | 5/13 (P6, P8–P10, P13) | working | Contact centres (P10), legal (P13), process mining (P6, P9) |
| `work.docs` | Frameworks and playbooks | important | 4/13 (P9, P11–P13) | working | Reusable frameworks so the next client starts faster |
| `work.field-signal` | Field signal to product | advanced | 1/13 (P10) | working | |

### llm, agent and quality: What gets built

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition | working | Explaining limits to clients without hype |
| `llm.api` | LLM APIs | core | 8/13 | working | |
| `agent.loops` | Agents | core | 8/13 (P1, P2, P5, P6, P9, P10, P12, P13) | working | Agents on Copilot Studio or Azure AI Foundry as well as in code (P2, P3) |
| `llm.prompt-context` | Prompts | important | prerequisite of `agent.tool-use`, `quality.evals` | working | |
| `llm.structured-output` | Structured output | important | prerequisite of `agent.tool-use` | basic | |
| `agent.tool-use` | Tool use | important | prerequisite of `agent.loops` | basic | |
| `quality.evals` | Evals | important | prerequisite of `agent.loops`, `work.impact`; validating output in P6, P13 | basic | Success criteria a client can read |
| `quality.observability` | Usage and observability | important | prerequisite of `work.impact` | basic | Usage dashboards (P13) |
| `rag.design` | Retrieval | important | 5/13 (P4, P5, P9, P10, P13) | basic | |

### eng and sec: Systems and rules

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `eng.integration` | Integrating client systems | core | 7/13 (P1, P4–P6, P9, P12, P13) | working | Systems that "don't talk to each other" (P1) |
| `eng.backend` | Backend basics | important | prerequisite of `eng.integration` | basic | Usually known; check in placement |
| `eng.python` | Python | important | 4/13 (P5–P7, P9) | working | |
| `eng.cloud-iam` | Cloud AI platforms | important | 4/13 (P2–P5) | basic | Azure AI Foundry, Copilot Studio |
| `ml.data-processing` | Data platforms | important | 4/13 (P5–P7, P9) | basic | Databricks and Spark at data-heavy firms |
| `sec.governance` | AI governance and regulation | important | 5/13 (P4, P8, P9, P11, P13) | working | EU AI Act and GDPR in European postings; `deep` for the governance variant (P8) |
| `sec.frameworks` | Risk frameworks | advanced | prerequisite of `sec.governance` | basic | |
| `dev.directing` | Directing coding agents | advanced | 2/13 (P6, P12) | working | Delivering by directing agents (P6); teaching non-developers to build (P12) |

## Learning order

Prerequisites in the catalog define the order.

**From software development:** `llm.behavior` → `llm.api` → `llm.prompt-context` → `llm.structured-output` → `agent.tool-use` → `quality.evals` → `agent.loops` → `eng.integration` → `work.problem-framing` → `work.when-not-ai` → `work.prototyping` → `work.stakeholders` → `quality.observability` → `work.impact` → `work.ai-strategy` → `work.delivery` → `work.adoption` → capstone (a virtual customer engagement, the [Larkspur Freight](../scenarios/larkspur-freight.md) scenario: discovery with a simulated client, a strategy memo ranking their use cases, a working prototype of the first one connected to one of their systems, a rollout plan with success criteria, and a review where the client pushes back) → `work.presales`, `sec.governance` and `rag.design` as the capstone needs them.

**From AI Engineer or Forward Deployed Engineer:** the build half is done; start at `work.ai-strategy`, then `work.adoption` and `work.impact` at `deep`.

## Market notes

**Turkey (2026-12):** consulting firms hire for it under consulting titles: BCG Platinion posted "AI Tech Consultant" and "Senior AI Tech Consultant" in Istanbul (the senior one filled), ING Hubs an "AI Consultant" in Istanbul (2026-07), and EY Türkiye's business consulting postings ask for AI and automation. BCG X also lists Forward Deployed AI Engineer roles for Türkiye.

**Europe (2026-11):** the Netherlands and Germany have the most readable postings (P1–P4, P6, P8, P9), often in the local language and often built on Microsoft's AI stack.

**US (2026-10/11):** the title moves inside companies: AI vendors post strategist and transformation roles (P10, P11), and companies post in-house transformation and enablement roles (P12, P13).

## Sources

- The postings in the table above (read 2026-12-01).
- [LinkedIn Jobs on the Rise 2026 via NewsNation](https://digital-release.newsnationnow.com/business/fastest-growing-jobs-linkedin/amp): AI consultant and strategist #2 in the US.

## Changelog

- 2026-12-01: capstone uses the Larkspur Freight virtual customer scenario.
- 2026-12-01: first version, from 13 postings. Added catalog skills `work.ai-strategy` and `work.adoption`.
