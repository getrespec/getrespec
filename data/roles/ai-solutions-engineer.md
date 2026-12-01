---
role: ai-solutions-engineer
title: AI Solutions Engineer
family: customers
status: researched
last_researched: 2026-12-01
postings_reviewed: 18
---

# Role pack: AI Solutions Engineer

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** an "AI Solutions Engineer" (or Solutions Architect, Applied AI Architect, Sales Engineer) is the **technical half of selling an AI product**. Next to an account executive, they find out what a customer is trying to do, build a demo or proof of value on the customer's problem, answer the architecture and security questions, and hand a won deal to the team that delivers it. Discovery is in 15 of the 18 postings reviewed, demos or prototypes in 17, field feedback to product in 14. Code is hands-on but short-lived: demos and pilots, not production systems.

The title covers three jobs. In the 18 postings reviewed:

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **Pre-sales for an AI product** | 15: P1–P15 | Selling LLM products, agents, or AI infrastructure: demos and pilots built on the product, evals that show it works for this customer, architecture reviews | **Yes, the target of this pack.** Developers who like explaining and presenting have the shortest path; most postings also ask for some years in a customer-facing role |
| **Selling to AI companies** | 2: P16, P17 | The product isn't AI (billing, observability); the customers are AI companies, so the engineer must understand how they build | Yes, but the AI depth needed is lower; it's a classic solutions role in a new market |
| **Solutions architect who builds** | 1: P18 | Owns the architecture and much of the code of a proof of concept for one client | Closer to [AI Agent Engineer](ai-agent-engineer.md); listed for the title |

**What makes it its own role:** next to [Forward-Deployed Engineer](forward-deployed-engineer.md), which builds and ships production systems in the customer's environment after the deal, this role works **before and around the deal**: the work ends with a won evaluation and a clean handover, and success is measured in deals and adoption (10 of 18 postings name deals, quota or closed revenue). The engineering is shallower and the selling is deeper, which is why the catalog has a skill for it: `work.presales`.

Other titles for the same work: Solutions Architect (AI / Generative AI), Applied AI Architect (Anthropic), Sales Engineer (AI), Customer Engineer (AI), Applied AI Engineer – Pre-Sales, Applied AI Solution Engineer, Presales AI Solutions Architect.

**Neighbours:** shares 11 of its 13 core skills with [Forward-Deployed Engineer](forward-deployed-engineer.md) and 8 with [AI Engineer](ai-engineer.md).

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby, Lever public pages and APIs); "index" = a job index that copies the posting (freehire.me), `evidence: weak` for anything the copy may have cut. P18 is posted by Jobgether for an unnamed client. Not counted: Weights & Biases, Innodata, DatologyAI and Skillsforce pre-sales roles (found through search, not read on a board on 2026-12-01), and solutions roles at AI companies whose text is about GPU or network infrastructure only (Mistral, CoreWeave, Together AI, Baseten).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | [Ramp](https://jobs.ashbyhq.com/ramp/8efd3a0a-fc66-46e2-9415-bffba10e2919) | AI Solutions Engineer | New York | 2026-11-23 | board | Quota-carrying: AI agents for finance teams and AI infrastructure; discovery to close; model routing, APIs, integrations, data governance with IT; ROI and total cost with finance leaders; builds the playbook |
| P2 | [Snorkel AI](https://job-boards.greenhouse.io/snorkelai/jobs/6255083004) | Staff Applied AI Engineer – Pre-Sales | New York, San Francisco, US remote | 2026-11-11 | board | Technical discovery, demos and pilots with evaluation pipelines and dataset strategy; proposals and SOWs; handoff to delivery; Python, RAG, agents, fine-tuning, classical ML; 8+ years customer-facing |
| P3 | [Celonis](https://job-boards.greenhouse.io/celonis/jobs/8204700003) | Senior Applied AI Solution Engineer | Munich (DE) | 2026-11-16 | board | Prototypes LLM and agent solutions with RAG, tools and guardrails on the customer's process data; proofs of value; C-suite presentations; value realization after the sale; native German required |
| P4 | [Sierra](https://jobs.ashbyhq.com/sierra/3656758f-a16c-4122-8726-5e46868a35fa) | Enterprise Sales Engineer – Strategic, Financial Services | San Francisco | 2026-10-23 | board | Scopes use cases, designs and demos customer-service agents, leads architecture and security reviews, stays through handoff and launch; field signal to product; deals of $1M+; 7+ years |
| P5 | [Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5432573008) | Applied AI Architect, Startups | London (UK) | 2026-09-23 | board | Technical partner to founders building on the Claude Developer Platform; wins technical evaluations, helps build eval frameworks, guides architecture; feedback to product; 5+ years as SA, SE, FDE or technical founder |
| P6 | [Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5443882008) | Applied AI Architect | Bangalore (IN) | 2026-10-08 | board | Pre-sales architect for large enterprises in India and APAC: discovery to deployment, Claude API and Claude for Work, evals, integration patterns, content from engineering deep dives to executive briefings |
| P7 | [Databricks](https://job-boards.greenhouse.io/databricks/jobs/8892971002) | Lead Solutions Architect – Generative AI | Remote (DE; also FR, SE, NL, UK) | 2026-10-15 | board | GenAI authority for digital natives: RAG, agents, fine-tuning, evaluation, guardrails; proofs of concept and reference implementations; LLM landscape and trade-offs; Python, PyTorch, MLflow, Spark |
| P8 | [WRITER](https://jobs.ashbyhq.com/WRITER/7c88d27b-b974-48f6-a4f7-5adeed3b494b) | Solutions architect (UK) | London (UK), hybrid | 2026-11-12 | board | Discovery with Fortune 500 prospects, secure generative AI architectures on the platform and APIs, proofs of concept and demos, governance; Python; 3+ years |
| P9 | [GitLab](https://job-boards.greenhouse.io/gitlab/jobs/8860196002) | Staff Solutions Architect, AI Subject Matter Expert | Remote (FR, DE, NL, ES, UK) | 2026-10-16 | board | Technical authority for the AI product group: deep dives, executive briefings, proof-of-value templates with success criteria, handover to post-sales; stays until the first production workload |
| P10 | [Vapi](https://jobs.ashbyhq.com/vapi/0ac869b1-0697-479d-a22b-17a5e160ffe5) | Solutions Engineer | San Francisco | 2026-10-22 | board | Builds voice agents end to end, scopes telephony, CRM and backend integrations, runs pilots through security review and production handoff; REST APIs, webhooks, Python or JavaScript; 3+ years |
| P11 | [Braintrust](https://jobs.ashbyhq.com/braintrust/0a099dbd-0972-426c-ba10-fc280135de43) | Solutions Engineer (Central Region) | Austin (US) | 2026-11-09 | board | Selling an eval and observability platform to engineers and PMs building GenAI; presentations, documentation, blog posts and videos; TypeScript and Python; has written prompts; 5+ years |
| P12 | [Pinecone](https://jobs.ashbyhq.com/Pinecone/a50c376a-0216-40b2-9525-da89d47ef190) | Solutions Engineer | San Francisco | 2026-11-05 | board | Vector database pre-sales: value-based demos, proofs of concept to implementation; SQL, databases, cloud; 5–7 years pre-sales |
| P13 | [Cloudflare](https://job-boards.greenhouse.io/cloudflare/jobs/8350836) | Customer Engineer AI / Start-ups | Hybrid (location not stated) | 2026-11-06 | board | Discovery and architecture with technical founders; demos and proof-of-concept builds on Workers AI, Vectorize and the developer platform; "not a software developer role"; evangelism |
| P14 | [Synthesia](https://jobs.ashbyhq.com/synthesia/4a884a77-946e-4d4f-8030-d256b961cce8) | Solutions Engineer | New York | 2026-10-27 | board | Founding SE: discovery calls with the account executive, repeatable demos, scoped POCs, integrations of interactive avatars; field learning back to product; 2+ years |
| P15 | Treomind | AI Solutions Architect, Presales | Istanbul (Fatih), on-site | 2026-09-22 | index ([freehire](https://freehire.me/jobs/ai-solutions-architect-presales-treomind-ms2komff)) | Discovery and requirements, solution architectures, demos and workshops, RFI/RFP/RFQ documents; posting in Turkish |
| P16 | [Stripe](https://job-boards.greenhouse.io/stripe/jobs/8248509) | Solutions Architect, AI | New York, San Francisco or Chicago | 2026-10-08 | board | Selling to AI companies: usage-based billing and metering for APIs and agents, solution design with AI founders, product gaps to the roadmap, hackathons; 10+ years |
| P17 | [Datadog](https://job-boards.greenhouse.io/datadog/jobs/8238455) | Senior Sales Engineer – AI Accounts | California, remote | 2026-09-29 | board | Selling to AI labs: how they train and serve models; discovery in flat engineering teams; proofs of value in production; Slack-native; field signal to product; 7+ years |
| P18 | [Jobgether](https://jobs.lever.co/jobgether/b45cbb08-8c14-4b35-8756-050fa057d934) | Senior AI Solutions Architect – Azure & Agentic AI | Canada, remote | 2026-11-26 | board | Builds: architecture and code of a multi-agent proof of concept for immigration casework on Azure (Microsoft Agent Framework), retrieval, MCP; demo end to end; Python |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (9+ of 18), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. One posting was read from a job index that may have cut text, so counts are a lower bound.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### work: The customer side

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `work.presales` | Technical pre-sales | core | definition; proofs of value or technical evaluations in 14/18, deals or quota in 10/18 | deep | Win the technical evaluation and hand the deal over cleanly; RFI/RFP and SOW content (P2, P15) |
| `work.problem-framing` | Discovery | core | 15/18 | deep | Business goals, success criteria, data, architecture and security constraints in one discovery call (P2) |
| `work.prototyping` | Demos and proofs of concept | core | 17/18 | deep | A demo built on the customer's problem, not the stock one; it has to survive going sideways live (P10) |
| `work.stakeholders` | Executives and engineers | core | 16/18 | deep | Model routing with IT in one meeting, ROI with finance leaders in the next (P1); whiteboarding without slides |
| `work.field-signal` | Field feedback to product | core | 14/18 | working | Bring repeated customer gaps to product and engineering (P4, P5, P17) |
| `work.docs` | Playbooks and reference material | core | 14/18 | working | Reference architectures, playbooks, blog posts and videos (P10, P11) |
| `work.delivery` | Handover to delivery | core | 11/18 | working | Success criteria and architecture decisions handed to post-sales (P9); stay until first production use |
| `work.impact` | Value after the sale | important | 3/18 (P1, P3, P9) | working | Adoption and value realization |
| `work.domain` | A domain | important | 3/18 (P3, P4, P18) | basic | Financial services, process data, public casework |

### llm, agent and rag: What you demo

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition | working | Explain what models can and can't do without over-promising |
| `llm.api` | LLM APIs | core | 12/18 | working | Build demos on the product's API |
| `agent.loops` | Agents | core | 10/18 | working | Most products sold are agents or agent platforms |
| `agent.tool-use` | Tool use | core | counted with `agent.loops` (10/18) | basic | Enough to demo an agent calling the customer's systems |
| `llm.prompt-context` | Prompts and context | important | 4/18 (P2, P7, P8, P11) | working | |
| `llm.structured-output` | Structured output | important | prerequisite of `agent.tool-use` | basic | |
| `llm.model-choice` | Models and providers | advanced | 2/18 (P1, P7) | working | Compare models and providers and give a point of view (P7) |
| `rag.design` | Retrieval | important | 6/18 | working | RAG on the customer's documents is the most common demo |
| `rag.search` | Vector search | important | 3/18 (P7, P12, P13) | basic | |
| `agent.mcp` | MCP | important | 3/18 (P15, P17, P18) | basic | |

### quality and sec: Proving it works

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `quality.evals` | Evals | important | 6/18 (P2, P5, P6, P7, P11, P18) | working | Help the customer build an eval for their use case so the evaluation is won on their numbers (P5, P6) |
| `quality.guardrails` | Guardrails | important | 4/18 (P3, P5, P6, P7) | basic | |
| `sec.data-disclosure` | Data governance | important | 4/18 (P3, P7, P8, P18); security reviews in 11/18 | basic | Answer what data leaves the customer, where it's stored, and who can see it |

### eng and ml: Code for demos and integrations

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `eng.python` | Python | core | 12/18 | working | Scripts, notebooks and demo apps |
| `eng.integration` | Integrations | core | 11/18 | working | REST APIs, webhooks, CRM and telephony (P10), enterprise systems |
| `eng.typescript` | TypeScript or JavaScript | important | 4/18 (P10–P13) | basic | |
| `eng.sql` | SQL | important | 3/18 (P3, P12, P18) | basic | |
| `eng.cloud-iam` | Cloud | important | 5/18 | basic | AWS, Azure or GCP |
| `ml.fine-tuning` | Fine-tuning | advanced | 2/18 (P2, P7) | basic | |
| `ml.classical` | Classical ML | advanced | 2/18 (P2, P7) | basic | |

## Learning order

Prerequisites in the catalog define the order.

**From development:** `llm.behavior` → `llm.api` → `llm.prompt-context` → `llm.structured-output` → `quality.evals` → `agent.tool-use` → `agent.loops` → `rag.design` → `work.problem-framing` → `work.prototyping` → `work.stakeholders` → `work.presales` → `work.delivery` → `work.docs` → `work.field-signal` → capstone (a full sales cycle with a virtual customer, the [Larkspur Freight](../scenarios/larkspur-freight.md) scenario: a discovery call that has to uncover what they didn't say, a demo on their problem, a proof-of-value plan with success criteria and a small eval, answers to their security and cost objections, and a handover note) → the `important` skills as the capstone needs them. The engineering skills stop at `working`; spend the time on the `work` skills.

**From a solutions or sales-engineering role without AI:** most `work` skills are known; check them in placement and start at `llm.behavior`. The AI part is the path above up to `rag.design`, plus `quality.evals`, which is how AI evaluations are won.

**Selling-to-AI-companies variant:** the `llm` and `agent` skills at `basic` are enough; learn how AI companies build (APIs, agents, evals, serving) well enough to follow their engineers.

## Market notes

**Turkey (2026-12):** Treomind "AI Solutions Architect, Presales" (P15, Istanbul, 2026-09) is the one read. Search also found Oredata "Senior Solutions Engineer (Pre-Sales)" and "AI Solution Architect" in Istanbul and Bulutistan "Solutions Architect (Presales)" in Ankara (cloud, finance sector), not read on a board. Most Turkish pre-sales roles sell cloud or data platforms with AI as one part. Global AI companies hire for Turkey from regional hubs; English is required, and some European postings ask for a local language (P3: native German).

**Europe (2026-10/11):** London (P5, P8), Munich (P3), remote across the EU (P7, P9).

**US and India (2026-09/11):** most postings are in New York and San Francisco; P6 is in Bangalore. Experience asks range from 2+ years (P14) to 10+ (P16), mostly in a customer-facing technical role.

## Sources

- The postings in the table above (read 2026-12-01).
- [landed.jobs – The State of AI-Native Jobs 2026](https://www.landed.jobs/reports/state-of-ai-native-jobs): 5,528 open forward-deployed and solutions-engineering postings in 115,348 live postings, 3,077 of them at AI-native companies; at AI-native companies sales and go-to-market postings outnumber AI/ML engineering ones almost three to one; `evidence: weak` (one tracker, its own company list).

## Changelog

- 2026-12-01: capstone uses the Larkspur Freight virtual customer scenario.
- 2026-12-01: first version, from 18 postings. Added catalog skill `work.presales`.
