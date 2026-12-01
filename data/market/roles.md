---
last_updated: 2026-12-01
---

# AI-Era Roles: Demand and Transition Map

## How to read

- Every signal carries a **metric type**: `growth` (rate), `posting count`, `share` (of all postings), `salary`, `survey`, `qualitative`. Different types are never compared: "1000% growth" can come from a tiny base.
- Rows marked `evidence: weak` come from blogs or aggregators; don't base a decision on them alone.
- Global signals come first; country-specific data lives under **Market notes** for each role.
- This file is refreshed with `/respec update-trends`. Rules: `flows/update-trends.md`.

## Overview

| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Tech postings requiring AI skills | 75% (+178% YoY) | US | share | [Dice via CIO](https://www.cio.com/article/4201347/information-technology-jobs-report.html) | 2026-07 |
| Postings with "AI" in the title | 1.2% of all IT postings (19,958 postings) | US, staffing firms | share | [Ceipal](https://www.ceipal.com/resources/most-in-demand-job-skills-ceipal-ai-hiring-boom) | 2025 Q4 |
| Postings with "AI" in the title | +173% YoY; software development postings −22% | US | growth | [Dice via HR Dive](https://www.hrdive.com/news/dice-report-tech-hiring-AI/824902/) | 2026 Q1 |
| Distinct job titles mentioning AI | 264 → 822 (2022 → 2026 Q1) | US | qualitative | [Indeed Hiring Lab via Network World](https://www.networkworld.com/article/4195712/ai-job-titles-expand-beyond-tech-as-it-hiring-remains-strong.html) | 2026-07 |
| Tech role with the most open postings | Software developers/engineers, ~50,000 | US | posting count | [CompTIA via Network World](https://www.networkworld.com/article/4195712/ai-job-titles-expand-beyond-tech-as-it-hiring-remains-strong.html) | 2026-06 |

**Takeaway:** New AI titles are growing fast but the volume is still small. For most developers the widest door is the AI-fluent version of their current role.

---

## Families

Roles are grouped by the direction of the work. `/respec role` settles the family first, then compares the roles inside it. Each role pack names its nearest roles and how many core skills they share.

| Family | ID | The work | Roles |
|---|---|---|---|
| Your role, AI-fluent | `ai-fluent` | Same title; AI tools and LLM features become part of the job | `ai-fluent-developer` |
| Building LLM applications | `building` | Building products and features on top of models: APIs, RAG, agents, evals | `ai-engineer`, `ai-product-engineer`, `ai-agent-engineer` |
| Working with customers | `customers` | Finding out what a customer needs, scoping it, building or advising, and handing it over | `forward-deployed-engineer`, `ai-solutions-engineer`, `ai-consultant`, `ai-developer-advocate` |
| Platform and data | `platform-data` | Training, serving and running models, and the data and infrastructure under them | `ml-engineer`, `llmops-engineer`, `ai-data-engineer` |
| Quality and security | `quality-security` | Making AI systems trustworthy: testing, evaluation, attack and defence | `ai-security-engineer`, `ai-test-engineer` |

---

## ai-fluent-developer — AI-fluent version of your current role

**Family:** Your role, AI-fluent

**Definition:** The title stays the same (Frontend, Backend, Fullstack, Software Developer); the difference is using AI tools and LLM integrations as a natural part of the job ([role pack](../roles/ai-fluent-developer.md), 28 postings, 2026-11).

**Variant titles:** Software Engineer (AI-Native), Agentic Software Developer, titles that name the tools ("… + Cursor/Windsurf"); in Turkey "… (AI Odaklı)".

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Tech postings requiring AI skills | 75% | US | share | [Dice via CIO](https://www.cio.com/article/4201347/information-technology-jobs-report.html) | 2026-07 |
| Ordinary developer postings that mention AI coding tools or AI-assisted development | 69 of 160 (43%) | 10 cities, Workable, created 2026-09-25 to 2026-11-24 | share | Respec keyword count for the [role pack](../roles/ai-fluent-developer.md) — evidence: weak | 2026-11 |
| Frontend postings naming a generative-AI tool or concept | 35.5% of 1,246 (Copilot 7.1%) | Not stated | share | [InterviewStack](https://interviewstack.io/blog/how-ai-is-changing-frontend-developer-2026) — evidence: weak | 2026-11-21 |

**Market notes — Turkey:** Several large employers now expect AI coding-tool use in ordinary developer postings: Wingie Enuygun (Software Engineer and Mobile Engineer, "AI-Native"), Trendyol ("AI-Assisted Craft"), Pazarama, Rapsodo (2026-09/11). Full-stack plus AI shows up mainly in smaller companies' postings (e.g. "Laravel + AI Odaklı", "AI & RAG Odaklı"); LLM integration is usually a nice-to-have, and some current postings don't mention AI at all. The share isn't measured. This replaces an earlier unverified founder observation.

**Typical skills:** Directing AI coding agents (context, task briefs, context files such as AGENTS.md or CLAUDE.md); reviewing and testing AI-written code; using agents safely (permissions, secrets, prompt injection through files, web pages, and MCP); MCP; LLM API integration with structured output (less often, frequently a nice-to-have). Full skill tree in the [role pack](../roles/ai-fluent-developer.md).

**For whom:** Everyone. The shortest transition, and a foundation for every other role here.

---

## ai-engineer — AI Engineer / Applied AI Engineer

**Family:** Building LLM applications

**Definition:** An engineer who integrates existing models (especially LLMs) into products. In 22 postings read on 2026-11-24, 17 were LLM-application work (APIs, RAG, tool use and agents, evals, guardrails, production), 3 mixed it with model training, 1 was classic deep learning, and 1 AI enablement; a growing share builds internal agents for sales, support, and operations teams ([role pack](../roles/ai-engineer.md)). The title doesn't describe a single job: the range runs from customer-facing advisory roles to ML roles requiring PyTorch, with product engineering on LLM APIs in between ([GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer), 2026-10). The 2026 expectation: agent design, RAG architecture, fine-tuning when it makes sense, eval pipelines, observability, and deployment ([ODSC](https://opendatascience.com/your-company-promised-to-reskill-you-for-ai-most-wont/)).

**Variant titles:** Applied AI Engineer, AI Software Engineer, GenAI Engineer, LLM Engineer, Yapay Zeka Mühendisi (TR).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| LinkedIn Jobs on the Rise | #1 (fastest-growing role) | US | growth | [LinkedIn via Let's Data Science](https://letsdatascience.com/news/linkedin-names-fastest-growing-jobs-for-2026-bf17881e) | 2026-01 |
| AI/ML Engineer open postings | 19,297; +26.2% QoQ | US | posting count | [Veritone](https://www.veritone.com/blog/q126-labor-market-analysis/) | 2026 Q1 |
| Entry-level AI engineer hiring | UK +97%, US +62%, India +55% (YoY) | Global | growth | [LinkedIn via Dünya](https://www.dunya.com/foto-galeri/gundem/yapay-zeka-ile-gerileyen-ve-yukselen-meslekler-galeri-840229) | 2026-08 |
| AI Engineer vs ML Engineer posting ratio | ~5:1 | US remote, LinkedIn | qualitative | [aiagentrank](https://aiagentrank.io/blog/how-to-become-ai-engineer-2026) — evidence: weak | mid-2026 |
| AI Engineer median total comp | $155,000 | US, self-reported | salary | [Levels.fyi via GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer) | 2026-10 |
| Reviewed postings that ask for agents | 19/22 (6 name multi-agent, 4 name MCP) | 11 markets, employer boards | qualitative | [role pack](../roles/ai-engineer.md) | 2026-11 |

**Market notes — Turkey**
| Signal | Value | Type | Source | Date |
|---|---|---|---|---|
| "Yapay Zeka Mühendisi" average monthly salary | 71,022 TRY (2025: 59,750 TRY); expectations + survey data from 2,712 people | salary | [Kariyer.net](https://www.kariyer.net/pozisyonlar/yapay+zeka+muhendisi/maas) | 2026 |

Postings for "Yapay Zeka Mühendisi" appear on kariyer.net and techcareer.net in Istanbul, Ankara, and Izmir; 2–4 years of experience is common. EPAM Turkey posted "Senior AI Engineer with ReactJS", "Lead AI Engineer", and "Senior AI Engineer with Databricks" roles (2026). Two current examples read on the employers' boards: Vertigo Games "AI Engineer" (Istanbul, 2026-11; Python, internal agent workflows, daily coding-agent use) and ING Hubs Türkiye "Senior Agentic AI Engineer" (2026-09; LangGraph, CrewAI, AutoGen, Kubernetes). Some Turkish postings use the classic ML definition (model development, computer vision, production data); others mean LLM integration and automation (agents, webhooks). Check which one a posting means.

**Typical skills:** In the reviewed postings: agents and tool use (19/22), evals (16/22), RAG (15/22), security and access control (13/22), cost and latency (13/22), observability (11/22), MCP (4/22). Python is required in 17/22 (2 more accept TypeScript); PyTorch and training appear only in ML-hybrid postings (4/22). LinkedIn's most-listed skills for the role are LangChain, RAG, and PyTorch; LangChain/LangGraph are named in 5/22. Full skill tree in the [role pack](../roles/ai-engineer.md).

**Transition map**
| From | Transfers | New to learn |
|---|---|---|
| Frontend | Streaming UIs, error/retry UX, safe rendering of model output (OWASP LLM10:2026, Improper Output Handling), accessible status updates (WCAG 4.1.3), product sense | Tool use, structured output, evals, RAG, cost/latency, prompt injection (OWASP LLM01:2026), Python for some postings |
| Backend | API design, data modeling, system design, deployment, observability | LLM behavior, RAG, evals, agent orchestration |
| Fullstack | Both of the above | Mostly evals and RAG |
| Data engineer | Data pipelines, Python | The LLM application layer; ML Engineer is a shorter move |

**Transition time:** Sources say 6–12 months (e.g. 9–12 months from frontend; one story of an 8-month move from React). Evidence: weak/anecdotal; depends on weekly hours.

---

## forward-deployed-engineer — Forward-Deployed Engineer (FDE)

**Family:** Working with customers

**Definition:** An engineer who scopes, builds, and ships production software inside the customer's environment, on the customer's data and workflows. Expected to move comfortably between a codebase and a client meeting. Born from Palantir's model; growth is driven by companies such as Anthropic, OpenAI, Palantir, and Stripe. In 2026 postings at AI companies the FDE ships LLM agents and workflows connected to the customer's systems and owns discovery, scoping, evals, and handover as well as the build; an internal variant, embedded with the company's own business teams, also exists ([role pack](../roles/forward-deployed-engineer.md), 18 postings, 2026-11).

**Variant titles:** Applied AI Engineer, AI Solutions Deployment Engineer, Forward Deployed Software Engineer (FDSE), Forward Deployed AI Engineer, Frontier Agents Engineer (Scale AI), Agent Deployment Engineer (Decagon). The non-engineering half of the job is often posted separately as Deployment Strategist, AI Deployment Manager, or Deployment Lead.

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| FDE postings | <200 (2023) → ~1,200 (2025) → >7,300 (Jan–Sep 2026) | US | posting count | [Lightcast via CNBC](https://www.cnbc.com/2026/10/15/aws-anthropic-racing-to-deploy-army-of-specialized-ai-engineers.html) | 2026-10 |
| Top posters, Jan–Sep 2026 | Deloitte 872, Accenture 688, Google 499, KPMG 447 | US | posting count | [Lightcast via CNBC](https://www.cnbc.com/2026/10/15/aws-anthropic-racing-to-deploy-army-of-specialized-ai-engineers.html) | 2026-10 |
| FDE postings | ~643 → ~5,330 (Apr 2025 → Apr 2026) | US, Indeed | posting count | [Business Insider via NextWave](https://winninghabits.beehiiv.com/p/the-rise-of-forward-deployed-engineers-the-ai-job-growing-amid-tech-layoffs) — evidence: weak (secondary) | 2026-04 |
| Open FDE roles at AI companies | 224 across 39 companies | Global | posting count | [KuCoin/CryptoBriefing](https://www.kucoin.com/news/flash/ai-industry-sees-1-000-surge-in-forward-deployed-engineer-hiring) — evidence: weak | mid-2026 |
| FDE postings | +1807% YoY | India, Indeed | growth | [Analytics India Magazine](https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report) | 2026-06 |
| Median advertised salary | $195,456 (+40% vs 2023) | US | salary | [Lightcast via CNBC](https://www.cnbc.com/2026/10/15/aws-anthropic-racing-to-deploy-army-of-specialized-ai-engineers.html) | 2026-10 |

**Market notes — Turkey:** EPAM Turkey posted "Senior Forward Deployed Engineer" and "Lead Forward Deployed Engineer" roles on kariyer.net (2026; both closed by 2026-08, per search snippets). Open on 2026-11-24: Wonderful "Forward Deployed Engineer" for Turkey (Ashby, posted 2026-03-12). Mundi (Istanbul, treasury startup) asks for Turkish and English and "production code with AI in the loop". BCG X's Forward Deployed AI Engineer role in Türkiye is marked filled.

**Typical skills:** Python, with TypeScript most often as a second language; discovery and scoping with customers; integrating with unfamiliar enterprise systems (APIs, webhooks, SaaS, legacy); tool use, agents, and MCP; evals and guardrails; security and governance inside the customer's environment; deploying into customer-owned cloud accounts; demos, playbooks, and handover docs; turning field feedback into product input. Full skill tree in the [role pack](../roles/forward-deployed-engineer.md).

**Caution:** Growth rates are huge but absolute posting counts are small; whether demand lasts and how clear the career path is are both debated ([IBTimes](https://www.ibtimes.co.in/ai-hiring-boom-pushes-fde-jobs-higher-questions-remain-907488)). The role is heavily customer-facing and English-heavy at global companies. In a 2025 sample of 1,000 postings, about 30% were rebranded sales or solutions roles ([Bloomberry](https://bloomberry.com/blog/i-analyzed-1000-forward-deployed-engineer-jobs-what-i-learned/), evidence: weak); in 18 postings from AI-company boards (2026-11), 1 was, but consultancies, the largest posters, weren't sampled.

---

## ai-product-engineer — AI Frontend / AI Product Engineer

**Family:** Building LLM applications

**Definition:** A full-stack product engineer who owns AI features end to end: the interface, the backend and data around the model, the agents and tools, the evals and guardrails, and running it in production. Postings titled "AI Product Engineer" in late 2026 ask for full-stack ownership and product sense, not only the user-facing layer ([role pack](../roles/ai-product-engineer.md), 9 postings, 2026-11). **There's no standard title**; the same work shows up as "Applied AI Product Engineer", "Product Engineer" (at AI companies), "Full Stack AI Engineer", or "AI-native Software Engineer" ([GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer), 2026-10).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Posting count can't be measured (no standard title) | — | — | qualitative | [GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer) | 2026-10 |
| Example: LangChain frontend (observability/eval platform) | $160K–$195K, 2+ years of frontend | US | salary | [GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer) | 2026-10 |
| Example: OpenAI Codex App and LangChain frontend roles | No model experience required | US | qualitative | [GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer) | 2026-10 |

**Market notes — Turkey:** EPAM Turkey "Senior AI Engineer with ReactJS" ([Kariyer.net](https://www.kariyer.net/is-ilani/epam-systems-turkey-yazilim-gelistirme-limited-sir-senior-ai-engineer-with-reactjs-4517381), 2026).

**Typical skills:** LLM API integration, prompt and context design, tool use and agents, evals, guardrails and LLM security, full-stack TypeScript with a database, deployment and operations, building with AI coding agents, product sense. On the interface side: streaming and cancellation, rendering tool calls, UI driven by structured output, safe rendering of model output, accessibility. The full, sourced skill tree with priorities is in the [role pack](../roles/ai-product-engineer.md).

**For whom:** The most natural move for frontend developers; for people who enjoy the interface layer more than the model layer.

---

## ai-agent-engineer — AI Agent Engineer

**Family:** Building LLM applications

**Definition:** Builds LLM agents that do work rather than only answer: they read a company's data, call tools and internal systems over APIs and MCP, run multi-step workflows, and hand consequential actions to a person. The job is the loop around the model: tools, context, memory, evals of agent behaviour, and permissions. Three variants share the title: building an agent platform or harness (most postings), building agents that take over one team's process, and deploying agents for customers (the [FDE](../roles/forward-deployed-engineer.md) job under another title). It's AI Engineer narrowed to agents: 16 of its 18 core skills are core there too ([role pack](../roles/ai-agent-engineer.md), 13 postings, 2026-11/12).

**Variant titles:** Agentic AI Engineer, AI Agent Developer, Software Engineer (Agents), Applied AI Engineer (Agent Capabilities), AI Engineer (Agentic Platform), AI Agent Geliştiricisi (TR).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| "AI Agent Engineer" listings, average salary | USD 111,552/year; 74% full time, 33% remote | US | salary | [ZipRecruiter](https://www.ziprecruiter.com/Jobs/Ai-Agent-Engineer) (evidence: weak, aggregator) | 2026-11 |
| Reviewed postings naming MCP / agent evals | 7 of 13 / 9 of 13 | global, 13 postings | qualitative | [role pack](../roles/ai-agent-engineer.md) | 2026-12 |

**Market notes — Turkey:** QNB Türkiye "AI Engineer / AI Agent Developer" (Istanbul, posted 2026-11-05, open on 2026-12-01); earlier in 2026 Konelsis "AI Agent Geliştiricisi" (Ankara, closed) and ING Hubs Türkiye "Principal Agentic AI Engineer". Indeed Türkiye shows about 26 "AI Agent Developer" listings (2026-12-01; evidence: weak). Banks are the main posters.

**Typical skills:** agent loops and orchestration, tool design, agent evals (task success, tool-call checks, simulations), MCP, context engineering, retrieval over company data, approval steps and least-privilege permissions, tracing, memory and multi-agent hand-offs, skills and harnesses, integrations with enterprise systems, Python (TypeScript in full-stack postings), building with coding agents. Full skill tree in the [role pack](../roles/ai-agent-engineer.md).

**For whom:** Backend and full-stack developers who like making systems act on their own more than building interfaces; the next step for anyone who has done the AI Engineer pack.

---

## ai-security-engineer — AI Security Engineer

**Family:** Quality and security

**Definition:** A security engineer who secures the LLM applications and agents a company builds or adopts: threat-models them, tests them adversarially (prompt injection, tool abuse, data exfiltration), and builds the controls around them, above all what an agent is allowed to do (scoped credentials, least privilege, approval for high-impact actions, limits on tools and data egress). Postings split into engineering (most), red teaming, research/ML defences, and governance; most expect prior security or AppSec experience ([role pack](../roles/ai-security-engineer.md), 13 postings, 2026-11).

**Variant titles:** Security Engineer, AI Security; Agent Security Engineer; AI Software Security Engineer; Security Engineer, Applied AI; AI Red Team Engineer (offensive variant); ML Engineer, AI Security (defences variant).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| AI Security Engineer postings | 2,409 (Jan–Sep 2026) | US | posting count | [CyberSN Cybersecurity Jobs Report](https://cybersn.com/resources/reports/cybersecurity-jobs-report) | 2026-10 |
| AI Security Engineer postings | +268.3% vs Jan–Sep 2025 | US | growth | [CyberSN via SecurityWeek](https://www.securityweek.com/us-cybersecurity-job-postings-fall-26-as-ai-security-engineer-demand-soars/) | 2026-10-18 |
| All cybersecurity postings (context) | 235,786 (Jan–Sep 2026), −26.4% YoY | US | posting count | [CyberSN via SecurityWeek](https://www.securityweek.com/us-cybersecurity-job-postings-fall-26-as-ai-security-engineer-demand-soars/) | 2026-10-18 |
| Open AI/ML security engineer postings | 850+; median advertised salary $140,000 | Not stated | posting count / salary | [SANS via Cybersecurity Dive](https://www.cybersecuritydive.com/news/ai-security-jobs-hiring-sans-tracker/833465/) | 2026-10-20 |
| AI red-team postings | ~100; median $124,000 | Not stated | posting count / salary | [SANS via Cybersecurity Dive](https://www.cybersecuritydive.com/news/ai-security-jobs-hiring-sans-tracker/833465/) | 2026-10-20 |

**Market notes — Turkey:** No private-sector posting titled "AI Security Engineer", "LLM security", or "AI red team" was found (2026-11; kariyer.net couldn't be read automatically, so this isn't a full check). The Presidency's Cybersecurity Directorate's 2026 contracted-specialist call ([Siber Güvenlik Başkanlığı](https://cdn.siberguvenlik.gov.tr/public/news/sinav_ilan_metni.pdf), closed 2026-09-11) listed AI regulation and AI development positions next to penetration-testing roles. In practice the work sits inside AppSec, cloud security, or AI engineering roles; remote roles in Europe are the realistic target.

**Typical skills:** Threat modelling LLM apps and agents; prompt injection, direct and indirect (OWASP LLM01:2026, ASI01 Agent Goal Hijack); agent permissions and excessive agency (LLM03:2026; ASI02, ASI03): least privilege, scoped credentials, human approval; sensitive-data disclosure and exfiltration (LLM02:2026); non-human identity (OAuth, service accounts, secrets); adversarial testing, manual and automated (Promptfoo, PyRIT, Garak, Inspect AI), turned into CI regression tests; guardrails and their limits; MCP and connector security; AI supply chain (LLM04:2026, ASI04); logging and incident response for agents. Frameworks: OWASP Top 10 for LLM Applications 2026, OWASP Top 10 for Agentic Applications 2026, MITRE ATLAS, NIST AI RMF. Underneath: classic application security, cloud IAM, Python. Full skill tree in the [role pack](../roles/ai-security-engineer.md).

**Transition map**
| From | Transfers | New to learn |
|---|---|---|
| Backend | APIs, authn/authz, service identities, data flows, CI/CD, logging | Application security practice, threat modelling, prompt injection and agent permissions, adversarial testing |
| Fullstack | The above, plus safe rendering of untrusted output (LLM10:2026) | Same as backend; identity and cloud IAM in more depth |
| Frontend | Output handling and XSS awareness, product sense | Backend, identity, cloud, and application security first: the longest path of the three |
| AI / LLM engineer | How agents, RAG, tool use, and evals work | Security fundamentals (authorization, identity, threat modelling), an offensive testing mindset |
| AppSec / pentester / cloud security | Threat modelling, web/API testing, IAM, reporting findings | How LLM apps and agents work (build one), AI-specific attack classes, automated LLM testing |

**For whom:** Developers who like breaking and hardening systems more than shipping features, and security engineers who want to specialize in AI. For an application developer without security experience, the realistic route is AppSec, or owning the security of AI features on their current team, first: 8 of 13 reviewed postings ask for prior security experience.

---

## ai-test-engineer — AI Test Engineer

**Family:** Quality and security

**Definition:** Owns the quality of AI features: eval sets and graders for non-deterministic output, testing agents, tool calls and RAG answers, hallucination and safety checks, and regression suites that gate releases, alongside ordinary UI and API test automation. Two variants share the title: testing AI systems (most postings) and using AI to test (generating and maintaining tests with coding agents). Lab postings titled "Evaluation Engineer" do the eval part without the QA part ([role pack](../roles/ai-test-engineer.md), 15 postings, 2026-11/12).

**Variant titles:** AI QA Engineer, AI Quality Engineer, QA Engineer (AI Systems), GenAI Test Engineer, SDET (AI Systems); Evaluation Engineer and Product Evals Engineer (evaluation variant).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| "AI Test Engineer" listings | 1,000+, USD 33–63/hour | US | posting count | [ZipRecruiter](https://www.ziprecruiter.com/Jobs/Ai-Test-Engineer) (evidence: weak, aggregator) | 2026-09 |
| Reviewed postings asking for prior QA/test experience | 12 of 12 test-titled postings | global, 15 postings | qualitative | [role pack](../roles/ai-test-engineer.md) | 2026-12 |

**Market notes — Turkey:** no posting with this title found (kariyer.net and web search, 2026-12-01); AI engineer postings list model testing as one duty.

**Typical skills:** evals (golden sets, LLM-as-judge, DeepEval/RAGAS/promptfoo), agent and RAG testing, hallucination and safety checks, regression gates in CI/CD, Playwright or Selenium and API testing, risk-based test strategy, Python, prompt testing, clear bug reports and release sign-off. Full skill tree in the [role pack](../roles/ai-test-engineer.md).

**For whom:** QA engineers and SDETs: the shortest path in this list. Developers can get there, but most postings expect test-engineering experience first.

---

## ai-solutions-engineer — AI Solutions Engineer

**Family:** Working with customers

**Definition:** The technical half of selling an AI product. Next to an account executive, they run discovery, build demos and proofs of value on the customer's problem, answer architecture, security and cost questions, and hand a won deal to delivery; field feedback goes back to product. The code is for demos and pilots, not production. Unlike the [FDE](../roles/forward-deployed-engineer.md), who builds after the deal inside the customer's environment, this role works before and around the deal and is measured in deals and adoption ([role pack](../roles/ai-solutions-engineer.md), 18 postings, 2026-09/11).

**Variant titles:** Solutions Architect (AI / Generative AI), Applied AI Architect, Sales Engineer (AI), Customer Engineer (AI), Applied AI Engineer – Pre-Sales, Presales AI Solutions Architect.

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Open forward-deployed and solutions-engineering postings | 5,528 of 115,348 tracked; 3,077 at AI-native companies | tracked companies | posting count | [landed.jobs](https://www.landed.jobs/reports/state-of-ai-native-jobs) (evidence: weak, one tracker) | 2026 |
| Reviewed postings naming deals, quota or closed revenue | 10 of 18 | global, 18 postings | qualitative | [role pack](../roles/ai-solutions-engineer.md) | 2026-12 |

**Market notes — Turkey:** Treomind "AI Solutions Architect, Presales" (Istanbul, 2026-09); Oredata and Bulutistan post pre-sales and AI solution architect roles (Istanbul, Ankara). Most Turkish pre-sales roles sell cloud or data platforms with AI as one part.

**Typical skills:** discovery, demos and proofs of value on the customer's problem, technical evaluations won with the customer's own evals, executive and engineering presentations, architecture and security reviews, business cases, proposals and SOWs, handover to delivery, field feedback to product; underneath: LLM APIs, agents and RAG at working depth, Python and integrations. Full skill tree in the [role pack](../roles/ai-solutions-engineer.md).

**For whom:** Developers who enjoy explaining, presenting and whiteboarding as much as coding, and want the commercial side. The engineering depth is lower than in the building roles; the people work is most of the job.

---

## ai-consultant — AI Consultant / Strategist

**Family:** Working with customers

**Definition:** Advises and builds: finds where AI helps in a client's business, ranks the use cases by value and risk, builds the first agent or integration, and stays until people use it. Works for consulting firms, for AI vendors after the sale, or inside a company changing how its own teams work. Only one of 13 reviewed postings is advice without building ([role pack](../roles/ai-consultant.md), 13 postings, 2026-09/11).

**Variant titles:** GenAI Consultant, AI Strategist, AI Transformation Consultant, AI Transformation Lead, AI Enablement Engineer, Data & AI Consultant.

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| LinkedIn Jobs on the Rise | #2 | US | growth | [LinkedIn via NewsNation](https://digital-release.newsnationnow.com/business/fastest-growing-jobs-linkedin/amp) | 2026-01 |
| Reviewed postings asking for stakeholder work / AI strategy and use cases / adoption | 10 / 8 / 7 of 13 | NL, DE, US, IN, MY | qualitative | [role pack](../roles/ai-consultant.md) | 2026-12 |

**Market notes — Turkey:** consulting firms hire under consulting titles: BCG Platinion (AI Tech Consultant, Istanbul), ING Hubs (AI Consultant, Istanbul, 2026-07), EY Türkiye business consulting with AI and automation.

**Typical skills:** use-case discovery and ranking, roadmaps and business cases; workshops and executive presentations; prototypes and pilots of agents and integrations (Azure AI Foundry, Copilot Studio, or code); adoption and change management; impact in ROI terms; EU AI Act and GDPR in Europe. Full skill tree in the [role pack](../roles/ai-consultant.md). People moving into this role most often come from founder, software engineer, and product manager backgrounds (LinkedIn).

**For whom:** Developers who enjoy clients, variety and explaining as much as building.
---

## ai-developer-advocate — AI Developer Advocate

**Family:** Working with customers

**Definition:** A developer whose product is other developers' success with an AI API or tool: demos, sample apps, tutorials, videos and talks, time in the developer community, and what developers struggle with carried back to the product team. Every reviewed posting asks for hands-on building; one asks for docs and SDKs that work for coding agents as well as people ([role pack](../roles/ai-developer-advocate.md), 13 postings, 2026-08/11).

**Variant titles:** Developer Relations Engineer, Developer Experience Engineer, Developer Evangelist, AI Evangelist.

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Reviewed postings asking for content and talks / community / feedback to product | 13 / 11 / 9 of 13 | US, UK, remote | qualitative | [role pack](../roles/ai-developer-advocate.md) | 2026-12 |

**Market notes — Turkey:** no Turkish company posting found (web search, 2026-12-01); remote postings open to Türkiye exist. A public record in Turkish developer communities and conferences is the way in.

**Typical skills:** demos and sample apps on an AI API; tutorials, videos and talks; forums, Discord and meetups; docs and SDKs; developer feedback turned into product recommendations; Python or TypeScript. Full skill tree in the [role pack](../roles/ai-developer-advocate.md).

**For whom:** Developers who like writing, teaching and being in public as much as building.

---

## ml-engineer — Machine Learning Engineer

**Family:** Platform and data

**Definition:** Trains, evaluates, and ships models to production and keeps them healthy: serving, pipelines, monitoring, retraining. In late-2026 postings the production side (deployment 18/23, monitoring 15/23) is asked for more often than modelling theory. The title covers three jobs: production/applied ML (most common), MLOps/ML platform (open to backend and SRE backgrounds), and model training/LLM adaptation (fine-tuning, post-training, GPU clusters). The modelling side requires a math and deep learning foundation ([role pack](../roles/ml-engineer.md), 23 postings, 2026-11).

**Variant titles:** MLOps Engineer, ML Platform Engineer, Applied ML Engineer, AI/ML Engineer, Makine Öğrenmesi Mühendisi (TR).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| ML Engineer median total comp | $282,750 | US, self-reported | salary | [Levels.fyi via GreatFrontEnd](https://www.greatfrontend.com/blog/frontend-developer-to-ai-engineer) | 2026-10 |
| Published base-pay ranges in reviewed postings | USD 161,300–301,000 (senior and staff) | US, 5 postings | salary | [role pack](../roles/ml-engineer.md), P1–P3, P11, P12 | 2026-11 |

**Market notes — Turkey:** 7 of the 23 reviewed postings (2026-10/11), in Istanbul, Ankara, and remote. Classical ML and Spark are common (Oredata, Datazza); on-prem deployment stands out (OpenShift in 2 postings; Orbina runs on-prem GPU inference with vLLM). Sectors: aviation, defence R&D (RockSoft, posted in Turkish, asks for linear algebra and probability explicitly), drones and computer vision, GenAI platforms.

**Typical skills:** Python, SQL, and Spark; classical ML (scikit-learn, gradient-boosted trees) and evaluation; PyTorch and one domain (recommendations, forecasting, computer vision, NLP); serving, Docker and Kubernetes, CI/CD, MLflow, drift monitoring and retraining; one cloud ML platform. Fine-tuning and LLMs appear in a minority of postings (fine-tuning 4/23, LoRA 0/23). Full skill tree in the [role pack](../roles/ml-engineer.md).

**For whom:** The longest path for application developers. Backend and platform developers have a shorter way in through MLOps-leaning roles; data engineers have a shorter path overall.

---

## llmops-engineer — LLMOps Engineer

**Family:** Platform and data

**Definition:** Runs the platform other teams' LLM features stand on: a gateway in front of model providers and self-hosted models (keys, quotas, routing, caching, failover, spend per team), serving open-weight models where data can't leave, and the tracing, evals and release checks that tell teams whether a change made things better. Unlike the ML Engineer, it runs models a company calls or hosts but doesn't train. The title is used mostly by IT services firms and recruiters; product companies post the same work as AI Platform, AI Infra or Model Infrastructure engineer ([role pack](../roles/llmops-engineer.md), 15 postings, 2026-07/11).

**Variant titles:** AI Platform Engineer, LLM Platform Engineer, Model Infrastructure Engineer, Inference Platform Engineer, AI Infrastructure Engineer, MLOps Engineer (LLM serving).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Reviewed postings naming observability / cost or latency / a gateway or router | 15 / 14 / 8 of 15 | global, 15 postings | qualitative | [role pack](../roles/llmops-engineer.md) | 2026-12 |
| MLOps, LLMOps, model deployment and AI reliability grouped as one title family | — | — | qualitative | [Ivan Turkovic](https://www.ivanturkovic.com/the-ai-job-title-reference-guide-2026/) (evidence: weak, blog) | 2026 |

**Market notes — Turkey:** no posting titled "LLMOps" found (web search, 2026-12-01); the work sits inside MLOps, DevOps and AI engineer roles. Banks and telecoms that keep data on-premise are the likeliest employers of the self-hosted variant.

**Typical skills:** an LLM gateway (LiteLLM or similar): routing, quotas, keys, spend per team, failover; observability (Langfuse, OpenTelemetry), cost and latency, reliability and on-call; self-hosted serving with vLLM or SGLang on Kubernetes; eval runs and versioned prompts and models as release gates; Python plus Go or Java; cloud AI services (Bedrock, Azure AI Foundry). Full skill tree in the [role pack](../roles/llmops-engineer.md).

**For whom:** Backend, platform, DevOps and SRE engineers who'd rather run the shared layer than build one feature: the shortest AI path for infrastructure people.

---

## ai-data-engineer — AI Data Engineer

**Family:** Platform and data

**Definition:** A data engineer whose consumers are LLMs and agents: turns unstructured content into clean, structured, searchable data, builds the ingestion, chunking, embedding and indexing pipelines behind retrieval, gives agents governed access to company data, and measures whether the data is good enough to trust. Underneath it is ordinary data engineering (SQL, Spark or a lakehouse, pipelines, governance). Evidence is thin: 9 open postings with the title, read 2026-12-01, and they mean three different jobs ([role pack](../roles/ai-data-engineer.md)).

**Variant titles:** GenAI Data Engineer, Data Engineer – GenAI, AI & Data Engineer, Data Engineer (AI & Agents).

**Demand signals**
| Signal | Value | Scope | Type | Source | Date |
|---|---|---|---|---|---|
| Data engineering postings asking for LLM engineering | 3% → 12% in one quarter | not stated | growth | [datadriven.io](https://datadriven.io/blog/data-engineer-skills-are-changing-fast-in-2026) (evidence: weak, blog) | 2026 |
| Open postings titled AI Data Engineer readable on one day | 9 | global | qualitative | [role pack](../roles/ai-data-engineer.md) | 2026-12 |

**Market notes — Turkey:** no posting titled "AI Data Engineer" found (web search, 2026-12-01). Bank and telecom "Veri Mühendisi" postings increasingly mention LLM or GenAI projects.

**Typical skills:** LLM extraction from PDFs and web pages, chunking, embeddings and vector indexes, hybrid search; Spark, Databricks or Snowflake, SQL, Python; scheduled and streaming pipelines; governance and access for agents; extraction accuracy and retrieval recall measured on labelled sets. Full skill tree in the [role pack](../roles/ai-data-engineer.md).

**For whom:** Data engineers adding the AI layer, and backend developers who like data more than UI.

---

## Watchlist

Roles not yet confirmed by two independent sources, or with unclear volume:
- **AIUX Engineer** – interface engineer focused on AI orchestration; so far a prediction ([LeadDev](https://leaddev.com/?p=27774)). Evidence: weak.
- **Director / Head of AI** – near the top of the Australia and UK lists; a leadership role rather than a developer transition.

---

## Changelog

- **2026-12-01** – New role `ai-developer-advocate` (Working with customers) with a pack (13 postings): developer relations for AI APIs and tools.
- **2026-12-01** – `ai-consultant` gets a pack (13 postings): advises and builds; new catalog skills for AI strategy and adoption.
- **2026-12-01** – New role `ai-data-engineer` (Platform and data) with a pack (9 postings, marked thin evidence): data engineering for LLM and agent consumers.
- **2026-12-01** – New role `llmops-engineer` (Platform and data) with a pack (15 postings): the platform other teams' LLM features stand on.
- **2026-12-01** – New role `ai-solutions-engineer` (Working with customers) with a pack (18 postings): the technical half of selling an AI product.
- **2026-12-01** – New role `ai-agent-engineer` (Building LLM applications) with a pack (13 postings): AI Engineer narrowed to agents.
- **2026-12-01** – New role `ai-test-engineer` (Quality and security) with a pack (15 postings). "AI Evaluation Engineer" leaves the watchlist: its postings are the evaluation variant of `ai-test-engineer`.
- **2026-12-01** – Roles grouped into five families (new `Families` section; every role names its family). Customer-facing and advisory roles get role packs too, reversing the 2026-11-24 rule; `ai-consultant` keeps its short entry until its pack is researched.
- **2026-11-24** – Role packs for `ai-engineer` (22 postings), `forward-deployed-engineer` (18), `ai-fluent-developer` (28), and `ml-engineer` (23); their sections updated from the packs. New role `ai-security-engineer` (CyberSN and SANS) with a pack (13 postings). FDE demand figures updated to Lightcast via CNBC (2026-10). Role packs now cover only roles where the main work is writing software; `ai-consultant` stays without one.
- **2026-11-20** – `ai-product-engineer`: definition and typical skills updated from 9 current postings (the role is now full-stack, not frontend-only); links to the new role pack `data/roles/ai-product-engineer.md`. OWASP references updated to the 2026 edition.
- **2026-11-18** – Translated to English; Turkey data moved into per-role "Market notes". Role id `ai-yetkin-gelistirici` renamed to `ai-fluent-developer`.
- **2026-11-18** – First version. Sources: LinkedIn Jobs on the Rise 2026, Dice, Ceipal, Indeed Hiring Lab, Lightcast, Veritone, GreatFrontEnd, Kariyer.net.
