---
role: ai-agent-engineer
title: AI Agent Engineer
family: building
status: researched
last_researched: 2026-12-01
postings_reviewed: 13
---

# Role pack: AI Agent Engineer

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** an "AI Agent Engineer" builds LLM agents that **do work, not just answer**: they read a company's data, call tools and internal systems, run multi-step workflows, and hand consequential actions to a person. The job is the loop around the model: which tools an agent gets, what context it sees, when it stops or asks, how it's evaluated, and what it's allowed to touch. MCP is named in 7 of the 13 postings reviewed, evals of agent behaviour in 9.

The title covers three jobs. In the 13 postings reviewed:

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **Agent platform** | 6: P2, P4, P5, P6, P8, P10 | Building the harness other agents run on: tools, context and memory, skills and plugins, evals, MCP services, at a product or platform company | **Yes, the main target of this pack.** Backend and full-stack developers have the shortest path |
| **Agents for a business process** | 4: P1, P9, P11, P12 | Taking over repeated work for one team (sales outreach, banking operations, head-office roles), wired into the systems that team already uses | Yes; adds finding the right work to automate and deciding when an agent won't hold up |
| **Agents deployed for customers** | 3: P3, P7, P13 | Building agents on the employer's platform for its customers, working with their teams | Yes, but this is the [Forward-Deployed Engineer](forward-deployed-engineer.md) job with an agent title; that pack fits better |

**What makes it its own title:** it's [AI Engineer](ai-engineer.md) narrowed to agents. The foundation is the same (16 of this pack's 18 core skills are core there too); the difference is depth. Agent loops, tool design and agent evals go to `deep`, MCP and agent evals become core, and skills AI Engineer postings rarely name (packaging capabilities as skills and harnesses, multi-agent hand-offs, memory) show up as important. A learner who finished the AI Engineer pack has most of this one and should spend the time on the agent skills.

Other titles for the same work: Agentic AI Engineer, AI Agent Developer, Software Engineer (Agents), Applied AI Engineer (Agent Capabilities), AI Engineer (Agentic Platform), Agent Engineer, AI Agent Geliştiricisi (TR).

**Neighbours:** shares 16 of its 18 core skills with [AI Engineer](ai-engineer.md) and 11 with [AI Product Engineer](ai-product-engineer.md).

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby, Lever public pages and APIs); "index" = a job index that copies the posting (freehire.me), `evidence: weak` for anything the copy may have cut. P9 is posted by Jobgether for an unnamed banking client. Not counted: Booz Allen "Agentic AI Engineer", Synechron "AI Engineer – Agentic AI" and CodeRoad "Senior Agentic AI Engineer" (all closed before 2026-12-01); CuspAI "Applied AI/ML Engineer (Agents)" (posting date unknown); EG "Agentic AI Engineer", ING Hubs Türkiye "Principal Agentic AI Engineer", Level AI "Senior Backend Engineer – AI Agents" and ServiceNow "Senior AI Agent Engineer – Moveworks" (not readable on 2026-12-01).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | [LangChain](https://jobs.ashbyhq.com/langchain/32c6fe13-76e0-49a2-849d-991014416987) | Agent Engineer, Pre-sales | San Francisco | 2026-11-20 | board | Business process: the agent behind sales outreach, from inbound lead to booked meeting; drafts wait for a rep's approval; Salesforce sync; message quality measured from rep edits and replies; LangGraph, LangSmith evals; Python or TypeScript; 3+ years, 1+ shipping LLM systems |
| P2 | [Sierra](https://jobs.ashbyhq.com/Sierra/200df475-2175-45ce-9510-7d04afabd08d) | Software Engineer, Agent Builder | San Francisco | 2026-10-22 | board | Platform: simulation and benchmarking to test agents (τ-Bench), no-code tools to guide and test agents, an agent development lifecycle, building agents with Cursor and Claude Code; full-stack, Go and TypeScript; 4+ years |
| P3 | [Sierra](https://jobs.ashbyhq.com/Sierra/f3308520-6d7d-45ac-b96d-3f5a5012e6c9) | Software Engineer, Agent – Healthcare | New York | 2026-09-23 | board | Customer-deployed: patient and member agents for health plans and providers, from pilot to production; EHR and contact-centre integrations; HIPAA and PHI; works directly with customer executives; eval frameworks, RAG and prompt engineering a plus |
| P4 | [WRITER](https://jobs.ashbyhq.com/WRITER/ce86adec-e8ce-4bbf-a706-43795a982de6) | Software engineer, agents | New York (also London) | 2026-11-03 | board | Platform: agent services with memory, skills, decision logic, security and workflow management; vector databases and retrieval; monitoring and CI/CD; daily use of Cursor and Claude Code required; Python, React; 3+ years |
| P5 | [Notion](https://jobs.ashbyhq.com/notion/c777ed1e-e23f-4b76-bc21-039aaf06c1de) | Staff Software Engineer, AI Agents | San Francisco or New York | 2026-11-25 | board | Platform: the agent harness (which tools an agent can call, what context it gets, which model handles each request), agentic search and memory, agents connected through MCP; evals decide what ships; cost and latency |
| P6 | [Perplexity](https://jobs.ashbyhq.com/Perplexity/5c561bd0-c180-4ee1-b079-647f3c20bdc0) | Applied AI Engineer, Agent Capabilities | San Francisco | 2026-09-10 | board | Platform: planning, tool use, context management, error recovery and long-running tasks; skills, plugins and multi-agent collaboration; offline and online evals for task completion, safety, latency and cost; 6+ years |
| P7 | [Scale AI](https://job-boards.greenhouse.io/scaleai/jobs/4720573005) | Frontier Agents Engineer (Applied AI) | San Francisco | 2026-07-31 | board | Customer-deployed: agents for enterprise customers in finance and healthcare; reasoning, retrieval, memory, planning and tool use; eval frameworks for agentic systems; MCP, agent frameworks, vector databases; Python; 4+ years. Also listed as an FDE variant title |
| P8 | [Toast](https://job-boards.greenhouse.io/toast/jobs/8230535) | Senior Software Engineer, AI Agent & Experience Team | Bengaluru (IN), hybrid | 2026-09-24 | board | Platform: LLM proxy, key management and observability; agents in the development lifecycle (an AI review GitHub App); MCP services; plugins, skills and hooks for Claude Code and Cursor; Java or Kotlin; 5+ years |
| P9 | [Jobgether](https://jobs.lever.co/jobgether/6631ceec-b238-49bb-8be1-76456539e8f4) | Senior AI Agent Engineer – Banking (AI Native) | Spain, remote | 2026-11-25 | board | Business process: multi-agent environments for a bank; MCP and A2A connectors; agent-driven workflows across stacks; AWS and Azure; Copilot, Devin; any language; 1–2 years with agents |
| P10 | [WorkWave](https://jobs.lever.co/workwave/c96d8538-4d6c-410b-b0fe-1b36d29d06ca) | Senior AI Engineer, Agentic Platform | UK, remote | 2026-10-29 | board | Platform: orchestration, tool and function design, context assembly; retrieval over business data; eval loops with labelled sets and regression gates; when an agent should answer, ask or refuse; uses coding agents and tells correct output from plausible output; MCP |
| P11 | Hunkemöller | AI Agent Engineer | Hilversum (NL), hybrid | 2026-11-24 | index ([freehire](https://freehire.me/jobs/ai-agent-engineer-wzrqaq3m)) | Business process: map a role's processes and decide whether an agent will hold up, "including when the answer is no"; agents in Microsoft 365, Google Cloud or with Anthropic models; a named owner per agent, read access by default, write access only with approval; monitoring and evaluation |
| P12 | QNB Türkiye | AI Engineer / AI Agent Developer | Istanbul (Fatih) | 2026-11-05 | index ([freehire](https://freehire.me/jobs/ai-engineer-ai-agent-developer-qnb-turkiye-y2bhyfgb)) | Business process: agents with memory, retrieval and tool calls for banking processes; secure integration with internal systems; guardrails for regulatory compliance; prompt and context engineering, fine-tuning; LLM APIs and agent frameworks; Python; 3–4 years |
| P13 | [ServiceNow](https://careers.servicenow.com/jobs/744000162825159/staff-ai-agent-engineer-moveworks-partner-success/) | Staff AI Agent Engineer – Moveworks, Partner Success | New York, remote | 2026-11-20 | board | Customer-deployed: agents on the Moveworks platform with partners, from requirements to launch; integrations with ServiceNow, Workday, Okta, Jira; prompt and context engineering; Python, JavaScript or Go; 8+ years in a customer-facing technical role |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (7+ of 13), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. Two postings were read from a job index that may have cut text, so counts are a lower bound.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### agent: The agent itself

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `agent.loops` | Agent loops and orchestration | core | definition; 13/13 | deep | Multi-step workflows, state, stop conditions, error recovery and long-running tasks (P6); choosing a fixed workflow over an autonomous agent when it's enough |
| `agent.tool-use` | Tool design | core | definition; 7/13 explicit | deep | Which tools an agent gets and how they're described (P5, P10); returning errors the model can act on |
| `agent.evals` | Agent evals | core | 9/13 | deep | Task success, tool-call correctness, simulations and benchmarks (P2), regression gates (P10); evals decide what ships (P5) |
| `agent.mcp` | MCP | core | 7/13 | working | Build MCP services that expose a company's systems to agents (P8), and connect agents to them (P5, P9) |
| `agent.human-approval` | Approval and limits | important | 3/13 (P1, P7, P11) | working | Drafts wait for a person (P1); consequential actions need a named person to confirm (P11) |
| `agent.memory` | Memory | important | 4/13 (P4, P5, P7, P12) | working | Memory across sessions and platforms (P5) |
| `agent.multi` | Multi-agent systems | important | 4/13 (P6, P7, P8, P9) | working | Hand-offs between agents; A2A named in P8 and P9 |
| `agent.packaging` | Skills, plugins and harnesses | important | 5/13 (P2, P5, P6, P8, P10) | working | Packaging what an agent can do so other teams reuse it: skills, plugins, hooks, the harness |
| `agent.frameworks` | Agent frameworks | important | 4/13 (P1, P4, P7, P12) | working | LangGraph named in P1; most postings care that you've shipped agents, not which framework |
| `agent.coding-agents-product` | Agents that work in repositories | advanced | 2/13 (P6, P8) | working | An AI code-review app (P8), coding assistants (P6) |

### llm and rag: What the agent runs on

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition; 2/13 explicit (P6, P8) | working | Where current models fail at tool use and long tasks, and how behaviour changes with context and instructions |
| `llm.api` | LLM APIs | core | definition; providers named in 3/13 | working | Calling several providers; P11 builds on Microsoft 365, Google Cloud and Anthropic |
| `llm.prompt-context` | Context engineering | core | 9/13 | working | What context an agent assembles for each step, not only the system prompt (P5, P6, P10) |
| `llm.structured-output` | Structured output | important | prerequisite of `agent.tool-use` | working | Tool arguments and results as schemas |
| `llm.model-choice` | Choosing a model per request | advanced | 2/13 (P5, P6) | working | A model router (P5) |
| `rag.design` | Retrieval and grounding | core | 7/13 | working | Retrieval over a company's own data; explain why an answer was wrong (P10) |
| `rag.search` | Search and vector stores | important | 3/13 (P4, P5, P7) | working | Agentic search (P5), vector databases |

### quality and sec: Running it safely

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `quality.evals` | Evals | core | prerequisite of `agent.evals` (9/13) | working | Labelled sets and a number you can defend (P10) |
| `quality.observability` | Tracing and monitoring | core | 7/13 | working | Traces per agent step; LangSmith and Langfuse named |
| `quality.guardrails` | Guardrails | important | 4/13 (P1, P6, P7, P12) | working | Regulatory guardrails (P12); no duplicate outreach (P1) |
| `quality.cost-latency` | Cost and latency | important | 3/13 (P5, P6, P7) | working | Cost per task, not per call |
| `quality.reliability` | Reliability | important | 3/13 (P3, P4, P6) | working | Retries, fallbacks and recovery for long-running work |
| `sec.prompt-injection` | Prompt injection | core | counted with `sec.excessive-agency` | working | Anything the agent reads (email, tickets, web pages) can carry instructions |
| `sec.excessive-agency` | Agent permissions | core | definition; 6/13 ask for security, permissions or compliance | working | Read by default, write with approval, a named owner per agent (P11); secure access to internal systems (P12) |
| `sec.data-disclosure` | Sensitive data | important | 3/13 (P3, P11, P12) | working | PHI under HIPAA (P3), banking data (P12) |

### eng and dev: Software around the agent

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `eng.python` | Python | core | 7/13 | working | Most postings; P2, P3 and P8 use Go, TypeScript or Java instead, P9 accepts any language |
| `eng.typescript` | TypeScript or JavaScript | important | 6/13 | working | Full-stack postings (P1–P4, P6, P13) |
| `eng.backend` | Backend services | core | 8/13 | working | Services and APIs the agent runs behind |
| `eng.integration` | Integrations | core | 8/13 | working | Salesforce (P1), EHR (P3), internal banking systems (P12), ServiceNow, Workday, Okta, Jira (P13) |
| `eng.deploy` | Deployment | core | 11/13 | working | Pilot to production and iteration |
| `eng.cloud-iam` | Cloud | important | 5/13 (P4, P7, P8, P9, P11) | basic | AWS, Azure or GCP |
| `eng.sql` | SQL | advanced | 1/13 (P10) | basic | Enough to catch an agent reporting the wrong number |
| `dev.directing` | Building with coding agents | important | 5/13 (P2, P4, P8, P9, P10) | working | Daily use of Cursor or Claude Code is a requirement in P4 |

### work and ml: The work around it

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `work.problem-framing` | Finding the work to automate | core | 7/13 | working | Find the work a team repeats that an agent can take over (P1, P11) |
| `work.stakeholders` | Working with the teams it serves | core | 8/13 | working | Show the teams what works (P1); present results to people who will never read a trace (P10) |
| `work.impact` | Measuring what the agent delivered | important | 3/13 (P1, P6, P10) | working | Replies and meetings booked (P1), task success and adoption (P10) |
| `work.domain` | A domain | important | 5/13 (P1, P3, P9, P11, P12) | basic | Sales, healthcare, banking, retail |
| `work.when-not-ai` | When not to build an agent | advanced | 1/13 (P11) | working | Saying no when an agent won't hold up in daily use |
| `ml.fine-tuning` | Fine-tuning | advanced | 2/13 (P7, P12) | basic | A plus, not the job |

## Learning order

Prerequisites in the catalog define the order.

**From backend or full-stack development** (the main path): `llm.behavior` → `llm.api` → `llm.prompt-context` → `llm.structured-output` → `quality.evals` → `agent.tool-use` → `agent.loops` → `agent.evals` → `rag.design` → `quality.observability` → `sec.prompt-injection` → `sec.excessive-agency` → `agent.human-approval` → `agent.mcp` → `agent.memory` → `agent.multi` → `agent.packaging` → `agent.frameworks` → capstone (an agent that does one real, multi-step job against a system you don't control: three or more tools, one of them over MCP, an approval step before anything it can't undo, an eval set with task success and tool-call checks, traces, and a short write-up for the team it serves) → `work.problem-framing` and `work.stakeholders` through the capstone write-up. Learn `agent.frameworks` after building the loop by hand, as the catalog says. `eng.*` skills are usually known; check them in placement.

**From the AI Engineer pack:** most of the foundation is done. Start at `agent.evals`, take the agent skills to `deep`, then `agent.mcp`, `agent.packaging` and `agent.multi`.

**Business-process variant:** add `work.when-not-ai` and `work.impact`, and practise mapping one team's process before building anything (P11 asks for exactly this).

## Market notes

**Turkey (2026-12):** QNB Türkiye "AI Engineer / AI Agent Developer" (P12, Istanbul, posted 2026-11-05) is open. Earlier in 2026: Konelsis "AI Agent Geliştiricisi" (Ankara, energy; closed 2026-09-14) and ING Hubs Türkiye "Principal Agentic AI Engineer" (no longer readable). Indeed Türkiye shows about 26 "AI Agent Developer" listings (2026-12-01; aggregator, `evidence: weak`). Banks are the main posters in this sample.

**Europe (2026-11):** Netherlands (P11, Dutch office), Spain (P9, remote), UK (P10, remote; WRITER's P4 also lists London). Berlin and Amsterdam job boards list dozens of "agentic AI" roles, many titled plain "AI Engineer".

**US and India (2026-11):** most platform postings are in San Francisco and New York at AI-native companies (P2–P7, P13); P8 is in Bengaluru. Senior levels dominate: 3+ years is the lowest ask in this sample.

## Sources

- The postings in the table above (read 2026-12-01).
- [ZipRecruiter – AI Agent Engineer jobs](https://www.ziprecruiter.com/Jobs/Ai-Agent-Engineer) (2026-11): US average USD 111,552/year; 74% full time, 33% remote; `evidence: weak` (aggregator).
- [Indeed Türkiye – AI Agent Developer](https://tr.indeed.com/q-ai-agent-developer-is-ilanlari.html) (2026-12-01): about 26 listings; `evidence: weak` (aggregator).

## Changelog

- 2026-12-01: first version, from 13 postings (6 countries).
