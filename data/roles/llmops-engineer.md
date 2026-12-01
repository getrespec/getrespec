---
role: llmops-engineer
title: LLMOps Engineer
family: platform-data
status: researched
last_researched: 2026-12-01
postings_reviewed: 15
---

# Role pack: LLMOps Engineer

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** an "LLMOps Engineer" runs the **platform other teams' LLM features stand on**. This means a gateway in front of every model provider and self-hosted model, with keys, quotas, routing, caching, failover and spend per team. It also means serving open-weight models where data can't leave, plus the tracing, evals and release checks that tell teams whether a change made things better. Observability is in all 15 postings reviewed, cost or latency in 14, a gateway or router in 8. The title itself is mostly used by IT services firms and recruiters; product companies post the same work as "AI Platform" or "Model Infrastructure" engineer.

The title covers three jobs. In the 15 postings reviewed:

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **LLM platform and gateway** | 8: P1–P8 | A shared layer between the company's teams and the models: provider APIs, routing, quotas and identity, cost attribution, observability, evals and release checks | **Yes, the target of this pack.** Backend, platform and DevOps engineers have the shortest path |
| **Self-hosted LLM serving** | 4: P9–P12 | Serving open-weight models on GPUs with vLLM or SGLang on Kubernetes: throughput, KV cache, quantization, autoscaling, incident response | Yes, with more infrastructure depth; the [ML Engineer](ml-engineer.md) pack's serving skills overlap |
| **Eval and agent platform** | 3: P13–P15 | Infrastructure for running evals, synthetic data and agent workloads at scale, used by other teams to decide what ships | Yes; closer to the [AI Agent Engineer](ai-agent-engineer.md) and [AI Test Engineer](ai-test-engineer.md) packs |

**What makes it its own role:** the [ML Engineer](ml-engineer.md) builds and runs models a company trains; this role runs models a company **calls or hosts but doesn't train**, for many teams at once. Next to [AI Engineer](ai-engineer.md), who builds one feature on a model, this role builds what every feature shares. It's the closest path for DevOps, SRE and platform engineers, a group the other packs don't serve.

Other titles for the same work: AI Platform Engineer, LLM Platform Engineer, Model Infrastructure Engineer, Inference Platform Engineer, AI Infrastructure Engineer, MLOps Engineer (LLM serving), AIOps/LLMOps Engineer.

**Neighbours:** shares 8 of its 14 core skills with [AI Engineer](ai-engineer.md) and 7 with [AI Agent Engineer](ai-agent-engineer.md). Its family is platform and data, but its nearest packs are the building ones: it runs what they build on. With [ML Engineer](ml-engineer.md) it shares only Kubernetes.

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby, Lever, iCIMS, Teamtailor public pages and APIs); "index" = a job index that copies the posting (freehire.me), `evidence: weak` for anything the copy may have cut. P6 is posted by Jobgether for an unnamed client; P9 and P10 are posted by recruiters. P8 is older than 60 days but was still open on 2026-12-01. Not counted: Capgemini "LLMops Engineer" (filled), Avanade "AIOps/LLMOps Engineer" (no longer readable), Gusto "Staff Software Engineer, ML Platform" (classic ML platform, belongs to the ML Engineer pack), and a GPU datacenter operations role posted by Jobgether (no LLM work).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | [Affirm](https://job-boards.greenhouse.io/affirm/jobs/8040267003) | Senior Software Engineer, Backend (AI Platform) | US remote | 2026-10-26 | board | Gateway, runtime and evaluation services; identity, quotas, routing, caching and failover so teams adopt new models without re-solving the platform; spend attribution; guardrails for agents and on-behalf-of identity; on-call; 4+ years |
| P2 | [Harvey](https://jobs.ashbyhq.com/harvey/3ae2aecf-16c4-4e6e-a8fd-0db33ebeb16c) | Staff Software Engineer, Model Infrastructure | San Francisco | 2026-09-06 | board | A model controller and selector that detects model degradations and routes between providers; new provider APIs and SDKs; token usage analytics and cost reporting; capacity planning; 10+ years |
| P3 | [Robinhood](https://job-boards.greenhouse.io/robinhood/jobs/8189874) | Senior Software Engineer, AI Infra | Menlo Park (US) | 2026-09-19 | board | The LLM gateway (model routing, open-weight and fine-tuned models) next to feature stores, training pipelines and model serving; GPU scheduling; on-call |
| P4 | [SoFi](https://job-boards.greenhouse.io/sofi/jobs/8197346003) | Senior Software Engineer, AI Platform – Prism | San Francisco, Seattle | 2026-11-06 | board | Internal AI platform for knowledge work: models, business context and tools for employees; telemetry and usage pipelines; RAG and eval frameworks; Java, Kotlin, Python, Go or Scala |
| P5 | SDG Group | MLOps / Platform Engineer – LLM Serving & Model Routing | Cairo, Dubai, hybrid | 2026-11-22 | board ([Teamtailor](https://careers.sdggroup.com/jobs/8777871-mlops-platform-engineer-llm-serving-model-routing)) | vLLM on-premise behind a LiteLLM router; a register of approved models and the data each may receive; routing by cost, performance and data residency across private cloud, a regional provider and Bedrock or Azure AI Foundry; Terraform |
| P6 | [Jobgether](https://jobs.lever.co/jobgether/2eebef8d-a28d-4f1a-9593-61a508ffa134) | Senior Software Developer, AI Platform | Canada | 2026-11-26 | board | Consolidates teams' own LLM tools into one governed platform; AI-assisted development tooling; governance that lets teams move without extra risk; 7 years |
| P7 | HCLTech | LLMOps Engineer | Bengaluru (IN) | 2026-11-27 | index ([freehire](https://freehire.me/jobs/walk-in-llmops-engineer-hcltech-2vzx73y2)) (short posting) | Model deployment, CI/CD, model serving, monitoring, observability, prompt and model versioning, evaluation; Docker, Kubernetes, cloud; Python; 5–15 years |
| P8 | [Steampunk](https://careers-steampunk.icims.com/jobs/7976/llmops-engineer/job) | LLMOps Engineer | McLean (US) | 2026-07-29 | board | Model hosting endpoints, embedding pipelines and vector databases; versioning of models, data and config; monitoring and logging of model outputs; CI/CD with eval workflows for prompt and model updates; Public Trust clearance |
| P9 | Starry Recruitment | Senior LLMOps Engineer | Singapore | 2026-11-27 | index ([freehire](https://freehire.me/jobs/senior-llmops-engineer-starry-recruitment-cwv33g47)) | Inference and serving platforms for open-source and third-party LLMs, deployment pipelines, model routing; Python, Go a plus; 5+ years |
| P10 | Hire Rightt | Senior LLMOps / AI Platform Engineer | Dubai (AE) | 2026-10-03 | index ([freehire](https://freehire.me/jobs/senior-llmops-ai-platform-engineer-hire-rightt-xlsv447j)) | Self-hosted LLMs on vLLM, SGLang, Ollama; GPU memory, KV cache, throughput and cost; Kubernetes on EKS with Helm; Langfuse, OpenTelemetry; RAG and vector databases; financial services |
| P11 | [Baseten](https://jobs.ashbyhq.com/baseten/14c4a663-0b1f-4c11-93ff-1359741ee456) | Software Engineer – Inference Platform | San Francisco | 2026-10-05 | board | The runtime behind large-scale LLM inference: deployment, tool-calling and reasoning features, orchestration on Kubernetes, traffic routing; versioning, metering, quotas, authentication; 3+ years |
| P12 | [Together AI](https://job-boards.greenhouse.io/togetherai/jobs/5268939007) | AI Inference Reliability Engineer, Compute Infra | San Francisco | 2026-10-27 | board | Production reliability of a GPU inference fleet: SLOs and error budgets, incident response, LoRA-serving faults, self-healing automation, Kubernetes controllers |
| P13 | [Snorkel AI](https://job-boards.greenhouse.io/snorkelai/jobs/6185944004) | Senior / Staff Software Engineer — AI Platform | New York, San Francisco | 2026-09-08 | board | Infrastructure for large-scale agentic workloads, synthetic data, evaluation pipelines and simulation environments; behaviour across models, prompts, tools and trajectories; 5+ years |
| P14 | [Pinterest](https://job-boards.greenhouse.io/pinterest/jobs/7577227) | Sr. Staff Software Engineer, AI Platform | Palo Alto, US remote | 2026-10-06 | board | A company-wide evaluation platform for GenAI and ML: automated metrics, expert judgement, human feedback and safety in launch decisions |
| P15 | [Robinhood](https://job-boards.greenhouse.io/robinhood/jobs/8107212) | Staff Machine Learning Engineer, AI Platform & Agentic Apps | Menlo Park (US) | 2026-09-19 | board | The harness every agent runs on: orchestration, tools, context and memory; trajectory-level evals; permission models, approval gates and sandboxing as platform primitives; 10+ years |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (8+ of 15), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. Three postings were read from a job index that may have cut text, so counts are a lower bound.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### quality: Running LLMs for other teams

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `quality.ai-gateway` | The LLM gateway | core | 8/15 (P1–P3, P5, P6, P9, P11, P13) | deep | One API over providers and self-hosted models; quotas, keys and spend per team; routing by cost, quality and data residency (P5) |
| `quality.observability` | Observability | core | 15/15 | deep | Traces, token usage and cost per team, model degradation alerts (P2); Langfuse and OpenTelemetry named |
| `quality.cost-latency` | Cost and latency | core | 14/15 | deep | Caching, routing to smaller models, throughput and GPU cost for self-hosted models |
| `quality.reliability` | Reliability | core | 12/15 | deep | Provider failover, SLOs and error budgets (P12), on-call and incident response |
| `quality.release` | Release discipline | core | 10/15 | working | Versioned prompts, models and configs; safe rollout of a new model version (P7, P8) |
| `quality.evals` | Eval infrastructure | core | 9/15 | working | Eval runs as a platform service and a release gate, not one team's script (P1, P14) |
| `quality.guardrails` | Guardrails | important | 6/15 | working | Guardrails offered by the platform so each team doesn't build its own |

### llm and ml: Models you call and host

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition | basic | Why a model update can silently change output (P2) |
| `llm.api` | Provider APIs | core | definition; providers named in 5/15 | working | Several providers behind one interface; their limits, errors and pricing |
| `llm.prompt-context` | Prompts | important | prerequisite of `quality.evals` | basic | Enough to version and test prompts |
| `ml.inference` | Self-hosting and inference | core | 9/15 | working | vLLM, SGLang, quantization, KV cache and GPU memory; `deep` for the serving variant |
| `ml.llm-fine-tuning` | Fine-tuned models | advanced | 2/15 (P3, P12) | basic | Serving LoRA adapters and fine-tuned models |
| `rag.design` | Retrieval | important | 3/15 (P4, P8, P10) | basic | Embedding pipelines and vector databases as shared services |
| `agent.loops` | Agent runtimes | important | 4/15 (P1, P5, P13, P15) | basic | Bounded execution for agent workloads (P1) |

### eng and sec: Infrastructure and access

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `eng.backend` | Backend and distributed systems | core | 12/15 | deep | High-throughput services in the request path of every AI feature |
| `eng.deploy` | Deployment and CI/CD | core | 11/15 | working | |
| `eng.kubernetes` | Kubernetes | core | 11/15 | working | Helm, EKS, controllers for GPU fleets (P12) |
| `eng.cloud-iam` | Cloud | core | 10/15 | working | Bedrock and Azure AI Foundry next to self-hosted models (P5) |
| `eng.python` | Python | core | 11/15 | working | Go, Java or Rust in several postings (P2, P4, P9) |
| `eng.auth` | Identity and quotas | important | 4/15 (P1, P6, P11, P15) | working | Keys, quotas, on-behalf-of identity for agents (P1) |
| `eng.iac` | Infrastructure as code | advanced | 1/15 (P5) | working | Terraform |
| `sec.data-disclosure` | Data residency and PII | important | 3/15 (P1, P5, P6) | working | Which model may receive which data (P5) |
| `dev.directing` | Building with coding agents | important | 4/15 (P1, P4, P6, P14) | working | Daily use asked in P1; P6 builds this tooling for others |

## Learning order

Prerequisites in the catalog define the order.

**From backend, DevOps or SRE** (the main path): `llm.behavior` → `llm.api` → `quality.observability` → `quality.cost-latency` → `quality.reliability` → `eng.auth` → `quality.ai-gateway` → `llm.prompt-context` → `quality.evals` → `quality.release` → `quality.guardrails` → `ml.inference` → capstone (a gateway in front of two providers and one self-hosted open-weight model: per-team keys and quotas, routing and failover, caching, a cost report per team, traces, and an eval run that gates switching the default model) → `sec.data-disclosure` and `agent.loops` as the capstone needs them. `eng.*` skills are usually known; check them in placement.

**Serving variant:** take `ml.inference` to `deep` and add load testing and GPU capacity planning; the [ML Engineer](ml-engineer.md) pack's serving skills are the next step.

**From the AI Engineer pack:** observability, cost and evals are done at `working`; take them to `deep`, then `quality.ai-gateway`, `ml.inference` and the `eng` infrastructure skills.

## Market notes

**Turkey (2026-12):** no posting titled "LLMOps" found through web search. In Turkey the work sits inside MLOps, DevOps or AI engineer roles; banks and telecoms that keep data on-premise are the likeliest employers of the self-hosted variant.

**India, the Gulf and Asia (2026-10/11):** the title "LLMOps Engineer" is used most by IT services firms and recruiters (P7 Bengaluru, P9 Singapore, P10 Dubai); SDG Group (P5) hires for Cairo and Dubai with data-residency constraints.

**US (2026-07/11):** product companies post the work as AI Platform, AI Infra or Model Infrastructure (P1–P4, P11–P15); seniority is high (Staff and Senior titles in 10 of 15).

## Sources

- The postings in the table above (read 2026-12-01).
- [Ivan Turkovic – The AI Job Title Reference Guide 2026](https://www.ivanturkovic.com/the-ai-job-title-reference-guide-2026/): groups MLOps, LLMOps, model deployment and AI reliability under "AI Platform / Infrastructure Engineer"; `evidence: weak` (blog).

## Changelog

- 2026-12-01: first version, from 15 postings. Added catalog skill `quality.ai-gateway`.
