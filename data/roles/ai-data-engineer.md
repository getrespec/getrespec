---
role: ai-data-engineer
title: AI Data Engineer
family: platform-data
status: researched
last_researched: 2026-12-01
postings_reviewed: 9
---

# Role pack: AI Data Engineer

What someone in this role is expected to know, how important each skill is, in what order to learn it, and how to check it. `/respec plan` builds the coverage map and the curriculum from this file; `/respec update-trends` refreshes it. Format: `data/roles/README.md`.

## The role in 2026

**Key finding:** an "AI Data Engineer" is a **data engineer whose consumers are LLMs and agents**. They turn unstructured content (PDFs, web pages, documents) into clean, structured, searchable data; build the ingestion, chunking, embedding and indexing pipelines behind retrieval; give agents governed access to company data; and measure whether the data is good enough to trust. Underneath it is ordinary data engineering: SQL, Python, Spark or a lakehouse, scheduled and streaming pipelines, governance.

**Thin evidence:** only 9 open postings with this title could be read on 2026-12-01, 6 of them from a job index, and they mean three different jobs. One analysis of data engineering postings saw LLM requirements rise from 3% to 12% in one quarter ([datadriven.io](https://datadriven.io/blog/data-engineer-skills-are-changing-fast-in-2026), `evidence: weak`): the AI layer is spreading through data engineering faster than the title is. Treat this pack as a direction inside data engineering, and re-check it at the next `/respec update-trends`.

| Variant | Postings | What it is | Reachable for a software developer? |
|---|---|---|---|
| **Data for LLMs and agents** | 4: P1–P4 | LLM extraction from unstructured content, chunking and embeddings, vector indexes, governed data that agents can query, data quality that holds after launch | **Yes, the target of this pack.** Backend developers who like data have a short path; data engineers have the shortest |
| **Data pipelines for AI and ML teams** | 3: P5–P7 | Classic ETL/ELT, warehouses and lakes, feature and training data for data scientists, with AI as the consumer | Yes; mostly data engineering. The [ML Engineer](ml-engineer.md) pack covers the model side |
| **LLM applications under a data title** | 2: P8, P9 | RAG pipelines, prompts, agents and APIs: the [AI Engineer](ai-engineer.md) job with a data engineer's title | Use the AI Engineer pack |

**What makes it its own title:** [AI Engineer](ai-engineer.md) uses retrieval to build one feature; this role owns the **data** every feature retrieves from: how it gets in, how it's cut and indexed, who may see it, and whether it's still right next month. [ML Engineer](ml-engineer.md) prepares data for models a company trains; this role prepares it for models a company calls.

Other titles for the same work: GenAI Data Engineer, Data Engineer – GenAI, AI & Data Engineer, Data Engineer (AI & Agents), Frontier Data Engineer (Mistral).

**Neighbours:** shares 4 of its 11 core skills with [AI Engineer](ai-engineer.md) and 4 with [LLMOps Engineer](llmops-engineer.md), and those are the general ones (Python, LLM APIs). Its own core, unstructured-data pipelines and the governed data platform, is core in no other pack. With [ML Engineer](ml-engineer.md) it shares scheduled pipelines.

## Postings reviewed

All read on 2026-12-01. "Board" = the employer's own careers site or ATS (Greenhouse, Ashby public pages and APIs); "index" = a job index that copies the posting (freehire.me, Built In), `evidence: weak` for anything the copy may have cut. P8 and P9 are older than 60 days but were still listed as open on 2026-12-01. Not counted: Cubet "AI & Data Engineer", UNGUESS "AI & Data Engineer" and "GenAI Data Engineer for LLM Knowledge Base", Concept Reply "Senior Data Engineer – GenAI", an unnamed Dutch insurer's "AI/Data Engineer" (all closed before 2026-12-01); Dynatron "Gen AI Data Engineer II", Spar Information Systems "GenAI Data Engineer", Felix "Machine Learning Data Engineer (LLM & Generative AI)" and Photon "Data Engineer" (not readable on 2026-12-01).

| # | Company | Title | Location | Posted | Read from | Stack and notes |
|---|---|---|---|---|---|---|
| P1 | Instrumentl | AI Data Engineer | US remote | live on 2026-12-01 | index ([Built In](https://builtin.com/job/ai-data-engineer/8473757)) | Web content discovery; LLM extraction pipelines from PDFs, HTML and Word with OCR, tables and layout-aware parsing into canonical business objects; chunking, embedding models, vector indexes, hybrid search and re-ranking; evaluation harnesses for extraction quality; cost at scale; 5+ years |
| P2 | Capgemini | AI Data Engineer | not stated | 2026-11-21 | index ([freehire](https://freehire.me/jobs/ai-data-engineer-capgemini-mu6ehc55)) | Classic data engineering (batch and streaming, lakehouse and warehouse, governed and auditable datasets) plus data for AI and agents: retrieval pipelines, embeddings and vector stores, context preparation, observability for non-deterministic consumers; Databricks, Snowflake; regulated and public sector |
| P3 | [Appnovation](https://job-boards.greenhouse.io/appnovation/jobs/8747544002) | Senior Data Engineer, AI & Agents | New York, Austin, Miami, Dallas (also Toronto, São Paulo) | 2026-09-04 | board | Domain data agents over governed tables in Databricks and Snowflake; lakehouse migrations to Apache Iceberg for agent access; catalogue metadata for data contracts; works with business stakeholders; 5+ years |
| P4 | [Mistral AI](https://jobs.ashbyhq.com/mistral.ai/242aabbf-a2de-4824-8610-561258083268) | Applied AI, Frontier Data Engineering, Staff | Paris | 2026-11-06 | board | Data systems behind customer engagements where models pass evals and fail on real data, and quality drifts after launch; customer-facing; shipped ML or GenAI systems; 5+ years |
| P5 | Placements24 | AI Data Engineer | remote | 2026-11-09 | index ([freehire](https://freehire.me/jobs/ai-data-engineer-placements24-zbi2cdxa)) | ETL/ELT for AI/ML applications, data quality checks, warehouses and lakes, data dictionaries, security and compliance; SQL, Spark, Python, Scala or Java; cloud data services |
| P6 | Sopra Steria | AI Data Engineer | Singapore | 2026-11-27 | index ([freehire](https://freehire.me/jobs/ai-data-engineer-soprasteria1-axjmjijq)) | Batch and real-time pipelines, APIs, deploying and monitoring AI/ML and foundation models in secure environments; 3+ years |
| P7 | Solera | AI Data Engineer | Mexico City, on-site | 2026-11-22 | index ([freehire](https://freehire.me/jobs/ai-data-engineer-solera-lj675lat)) | Ingestion, transformation and enrichment pipelines; legacy platform migration; training data, feature engineering and inference pipelines; data governance; Python, SQL; 3–5 years |
| P8 | EXL | AI Data Engineer | India | 2026-06-30 | index ([freehire](https://freehire.me/jobs/ai-data-engineer-exl-ixhvtgox)) | LLM applications: RAG pipelines from ingestion to response, prompts, tool calling, single and multi-agent patterns, FastAPI; LangChain, LangGraph; PySpark; guardrails; 4–6 years |
| P9 | EXL | Lead AI Data Engineer | India | 2026-06-25 | index ([freehire](https://freehire.me/jobs/lead-ai-data-engineer-exl-olesrbdv)) | Lead version of P8: RAG pipelines, retrieval recall and grounding, agents, Spark |

## Skill tree

Each skill is defined once in [`data/skills.md`](../skills.md): what it is, its prerequisites, the outcomes, and how to check it. This table says how this role asks for it.

- **Priority** comes from the postings above: `core` = in at least half of them (5+ of 9), or part of the role's definition; `important` = in 3 or more; `advanced` = in 1–2, or only in senior/staff postings.
- **Seen in** counts the postings that ask for the skill. Six postings were read from job indexes that may have cut text, so counts are a lower bound; with 9 postings, one posting moves a skill across a priority line.
- **Depth** is `basic`, `working`, or `deep`, as defined in the catalog. **In this role** is what this role adds to the catalog's outcomes.

### rag: Data that models read

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `rag.pipelines` | Extraction from unstructured content | core | 5/9 (P1, P2, P4, P8, P9) | deep | OCR, tables, layout-aware parsing, entity resolution into a canonical schema (P1) |
| `rag.design` | Chunking and grounding | core | 6/9 | working | Chunking strategies chosen by measured retrieval, not by default size |
| `rag.search` | Embeddings and vector indexes | core | 5/9 (P1, P2, P3, P8, P9) | working | Choosing and re-embedding with embedding models; hybrid search and re-ranking (P1) |
| `rag.graph` | Knowledge graphs | advanced | 0/9 open; GraphRAG in one closed posting | basic | |

### ml and eng: The data platform

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `ml.data-processing` | Large-scale processing | core | 9/9 pipelines; Spark, Databricks or Snowflake in 6/9 | deep | Lakehouse formats such as Iceberg (P3) |
| `ml.feature-pipelines` | Scheduled and streaming pipelines | core | 6/9 | working | Keep indexes and extracted data current as sources change |
| `ml.data-privacy` | Governance and access | core | 6/9 (P2, P3, P5–P7, P8) | working | Governed, auditable data that agents may query (P2, P3); which data may reach which model |
| `ml.datasets` | Data quality | important | 4/9 (P1, P2, P4, P5) | working | Quality checks that catch extraction errors before they reach a model |
| `eng.sql` | SQL | core | 7/9 | deep | |
| `eng.python` | Python | core | 9/9 | working | PySpark in P8, P9 |
| `eng.cloud-iam` | Cloud data services | core | 6/9 | basic | AWS, Azure or GCP |

### llm, agent and quality: The consumers

| ID | Skill | Priority | Seen in | Depth | In this role |
|---|---|---|---|---|---|
| `llm.behavior` | How LLMs behave | core | definition | basic | Why a model can read clean-looking data wrongly |
| `llm.api` | LLM APIs | core | 7/9 | working | LLMs as a pipeline step: extraction and classification at scale |
| `llm.structured-output` | Structured extraction | important | prerequisite of `rag.pipelines`; named in P1 | working | Validated records out of free text |
| `llm.prompt-context` | Prompts | important | 2/9 named (P8, P9); prerequisite of `rag.design` | basic | |
| `agent.loops` | Agents as data consumers | important | 4/9 (P2, P3, P8, P9) | basic | Data agents over governed tables (P3) |
| `quality.evals` | Evaluating data quality for AI | important | 4/9 (P1, P2, P4, P8) | working | Extraction accuracy and retrieval recall measured on labelled sets |
| `quality.observability` | Pipeline and AI observability | important | 3/9 (P1, P2, P5) | working | |
| `quality.cost-latency` | Cost at scale | advanced | 2/9 (P1, P5) | working | Embedding and extraction cost over millions of documents |
| `work.stakeholders` | Business stakeholders | advanced | 2/9 (P3, P4) | working | |

## Learning order

Prerequisites in the catalog define the order.

**From backend or full-stack development:** `eng.sql` → `ml.data-processing` → `ml.feature-pipelines` → `llm.behavior` → `llm.api` → `llm.prompt-context` → `llm.structured-output` → `rag.design` → `rag.search` → `rag.pipelines` → `quality.evals` → `ml.data-privacy` → capstone (a pipeline that ingests a few hundred real PDFs and web pages, extracts validated records with an LLM, chunks and indexes them, keeps the index current when sources change, measures extraction accuracy and retrieval recall on a labelled set, and enforces who may query what) → `agent.loops` and `quality.observability` as the capstone needs them.

**From data engineering:** `ml.*` and `eng.sql` are usually known; check them in placement and start at `llm.behavior`. The AI layer is the path from `llm.api` to `quality.evals`.

**Variant P8–P9:** follow the [AI Engineer](ai-engineer.md) pack.

## Market notes

**Turkey (2026-12):** no posting titled "AI Data Engineer" found through web search. "Veri Mühendisi" postings at banks and telecoms increasingly mention LLM or GenAI projects; check whether a posting means data for LLMs or classic data engineering.

**Elsewhere (2026-09/11):** the readable postings are spread thinly: US (P1, P3), France (P4), Singapore (P6), Mexico (P7), India (P8, P9); IT services firms (Capgemini, Sopra Steria, EXL) use the title most.

## Sources

- The postings in the table above (read 2026-12-01).
- [datadriven.io – Data Engineer skills are changing fast in 2026](https://datadriven.io/blog/data-engineer-skills-are-changing-fast-in-2026): LLM-engineering requirements in data engineering postings rose from 3% to 12% in one quarter, RAG from 0% to 4%; `evidence: weak` (blog, sample not described).
- [Databricks – Data engineering for AI](https://www.databricks.com/blog/data-engineering-for-ai) (2026-11): data teams own ingestion, chunking, embedding and indexing pipelines for RAG; `evidence: weak` (vendor).

## Changelog

- 2026-12-01: first version, from 9 postings; marked as thin evidence.
