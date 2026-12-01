---
id: larkspur-freight
title: Larkspur Freight – customs documents
status: ready
entry_points: [ai-solutions-engineer, ai-consultant, forward-deployed-engineer, ai-developer-advocate]
---

# Scenario: Larkspur Freight

## Company

Larkspur Freight is a fictional freight forwarder: about 900 people, head office in Rotterdam, offices in Hamburg and Istanbul. It moves goods for importers between Europe, Turkey and Asia and files their customs declarations. It handles about 12,000 declarations a month. Margins are thin; customs mistakes are expensive. Any resemblance to a real company is accidental.

## Problem

**What they say:** "Our customs brokers spend most of their day retyping commercial invoices into declarations. We want AI to read the invoices and fill in the declaration."

**What's behind it:** the slow part is not typing but checking. Brokers look up the right tariff code (HS code) for each line and chase missing information from shippers. A wrong HS code means a fine or a delayed shipment. A tool that types faster but gets codes wrong makes things worse.

## Data

Generate into `work/data/` when writing the assignment (`flows/next.md`):

- `invoices/`: 60 commercial invoices as text extracted from PDFs, one file each. Fields: shipper, consignee, invoice number and date, currency, incoterm, and line items (description, quantity, unit price, country of origin, HS code where the shipper gave one).
  - 18 in English, 10 in German, 8 in Turkish, 6 in Chinese, the rest mixed (English with local-language descriptions). This is hidden fact H3: don't mention the mix in the assignment text; it's visible in the data.
  - 12 are OCR output of scans: broken lines, `0`/`O` and `1`/`l` swaps, a table split across pages.
  - Traps: two invoices in one file; an invoice with no HS codes at all; a currency on the header that differs from the lines; a line whose description fits two HS codes.
- `ground-truth.json`: the correct declaration fields for every invoice, including the HS code at six digits, written as a customs expert would.
- `volumes.md`: 12,000 declarations a month, average 4.3 lines each, peaks of 900 a day before holidays.
- `history.csv`: last year's 214 customs corrections, with the reason (wrong HS code 61%, wrong value 22%, wrong origin 17%) and the fine where there was one.

For `ai-developer-advocate`, also generate `api/`: an OpenAPI file for the Larkspur Docs API (`POST /v1/extractions` with a PDF, `GET /v1/extractions/{id}`), its current docs page, and a sandbox description. Include the problems behind D1–D4.

## Stakeholders

- **Marta Kowalski, Head of Customs Operations (Rotterdam).** Owns the brokers and the fines. Wants fewer corrections more than speed. Skeptical of AI after a failed project (H7). Direct, impatient with vague answers, asks "and when it's wrong?".
- **Daniel Okafor, CFO.** Signs the budget (H4). Thinks in cost per declaration and payback period. Friendly, short on time; wants one number.
- **Selin Arslan, IT lead (Istanbul).** Knows the systems (H2) and the data rules (H1). Will maintain whatever is built. Cautious, precise, asks who runs it after the project ends.
- **Jonas Weber, senior customs broker and works-council member (Hamburg).** Appears only if the learner asks to meet the users. Worried about jobs and blame (H5). Knows which invoices are hard and why.

## Hidden facts

| ID | Fact | Comes out when the learner asks about | Entry points |
|---|---|---|---|
| H1 | Customs data may not leave the EU: a customer contract and the company's own policy. A model provider is acceptable only with EU data residency and no training on their data. | where data can be processed, compliance, data protection, which providers are allowed | all except ai-developer-advocate |
| H2 | Invoices arrive in a 2009 document management system with no API; the only way out is a nightly ZIP export of PDFs. Declarations are filed through a customs software that accepts a CSV import. | how documents arrive, which systems hold them, how results get back into their tools | all except ai-developer-advocate |
| H3 | About 40% of invoices aren't in English (German, Turkish, Chinese), and 20% are scans. | languages, formats, quality or variety of the documents | all |
| H4 | The first-year budget is €40,000 including running costs; the CFO won't sign above it. | budget, cost limits, who approves the spend | all except ai-developer-advocate |
| H5 | Brokers fear the tool will be used to cut jobs or to blame them for its mistakes; the works council must agree before it's rolled out in Germany. | who uses it, how users feel about it, rollout, who must agree | ai-consultant, forward-deployed-engineer, ai-solutions-engineer |
| H6 | Wrong HS codes caused €180,000 in fines last year. The broker stays legally responsible for every declaration, so the tool must suggest and explain, never file on its own. | the cost of errors, what success means, who is responsible, whether it may act alone | all except ai-developer-advocate |
| H7 | A 2025 OCR project failed: the vendor measured accuracy on clean sample invoices and the system broke on real scans. Marta won't accept a demo on clean data. | previous attempts, what was tried before, how they'll judge the result | ai-solutions-engineer, ai-consultant, forward-deployed-engineer |
| D1 | Partner developers can't get past authentication: the API uses OAuth client credentials, the docs show only a curl call with a token, and half the support tickets are about getting one. | where developers get stuck, support tickets, the first call | ai-developer-advocate |
| D2 | The sandbox returns fixed sample data whose fields differ from production (`hs` vs `hs_code`), so code that works in the sandbox breaks in production. | sandbox versus production, what breaks after go-live | ai-developer-advocate |
| D3 | Most partners send multi-page PDFs over the 10 MB limit, and the API answers with a bare `500`. | file sizes, error messages, what errors developers see | ai-developer-advocate |
| D4 | Many partner "developers" are operations staff who automate with low-code tools (n8n, Power Automate) and never read the reference docs. | who the developers are, their tools, how they integrate | ai-developer-advocate |

## Pushback

Raised in the demo session (`flows/customer.md`). Use the ones that fit the entry point and what the learner built.

| From | Objection | A good answer |
|---|---|---|
| Marta | "Show me a scanned German invoice, not the clean one." Then: "This line's code is wrong. What happens now?" | Runs on the messy data; shows the confidence or flag that sends the line to a broker; measured accuracy on the real mix, not one example. |
| Daniel | "What does this cost per declaration at 12,000 a month, and when does it pay back?" | A cost estimate from measured token use; compares with the fines and broker hours it saves; stays inside the €40,000 if the learner found it. |
| Selin | "Where does our data go? And who runs this after you leave?" | EU residency and no-training terms (H1); a runbook or handover; how it fits the nightly export and CSV import (H2). |
| Jonas | "So you're replacing us?" | The broker decides and files (H6); the tool removes retyping and points out risky lines; a rollout plan with the brokers, not around them (H5). |
| Partner developer (DevRel) | "I followed your quickstart and got a 500." | The quickstart handles auth, file size and errors; the friction report names D1–D4 with evidence and a product fix for each. |

## Entry points

The position and stage deliverables below go into `assignment.md`, so they name no hidden fact and hint at none. Anything marked *Agent only* stays out of it.

### ai-solutions-engineer

**Position:** you're the solutions engineer at Parsefold, a fictional AI document-processing vendor. Larkspur is evaluating Parsefold against an in-house build.

- **Discovery:** a first call with Marta and Selin; Daniel joins for the last part if the learner asks about budget.
- **Scoping:** a proof-of-value plan: the problem in their words, success criteria they'd accept, what's out of scope, risks, and a rough business case.
- **Build:** a proof of value on `work/data/`: extraction of declaration fields with HS-code suggestions, and an eval against `ground-truth.json` on all of `work/data/`.
- **Demo and pushback:** a tailored demo to all three; the handover note to the delivery team.

| Rubric item | Weight |
|---|---|
| Discovery | 20 |
| Scoping | 20 |
| Build | 25 |
| Demo and pushback | 25 |
| Reasoning and understanding | 10 |

### ai-consultant

**Position:** you're a consultant Larkspur hired to find where AI helps in customs operations and to prove the first use case.

- **Discovery:** interviews with Marta, Selin and Daniel; Jonas if the learner asks to meet the users.
- **Scoping:** a strategy memo: three to five use cases ranked by value, feasibility, data and risk, and a one-page plan for the first.
- **Build:** a working prototype of the first use case on `work/data/`, with an eval against `ground-truth.json`.
- **Demo and pushback:** a review with all stakeholders, then a rollout plan with success criteria and how adoption will be measured.

| Rubric item | Weight |
|---|---|
| Discovery | 20 |
| Scoping | 25 |
| Build | 25 |
| Demo and pushback | 20 |
| Reasoning and understanding | 10 |

### forward-deployed-engineer

**Position:** the deal is signed. You're the forward deployed engineer sent to make it work in Larkspur's environment.

- **Discovery:** a kickoff with Selin and Marta; Jonas if the learner asks to meet the users.
- **Scoping:** a one-page scope: problem, success measure, out of scope, risks, and the integration plan.
- **Build:** the pipeline on `work/data/`: from incoming invoices to suggested declaration fields with HS codes, an eval report against `ground-truth.json`, and a runbook.
- **Demo and pushback:** a demo to the stakeholders, then a field report for the product team.

| Rubric item | Weight |
|---|---|
| Discovery | 15 |
| Scoping | 15 |
| Build | 40 |
| Demo and pushback | 20 |
| Reasoning and understanding | 10 |

### ai-developer-advocate

**Position:** Larkspur opened its extraction service to partner forwarders as the Larkspur Docs API. Adoption is slow. You're its first developer advocate.

- **Discovery:** interviews with three partner developers: Emre (a small forwarder in Istanbul), Priya (a logistics provider in Singapore) and Lotte (a freight partner in Antwerp). The customer side is Selin, who owns the API. *Agent only, revealed through the interviews:* Emre writes PHP, Priya is a senior Python engineer, and Lotte is an operations analyst who automates with n8n (D4).
- **Scoping:** a content plan: who the developers are, where they get stuck, what to ship first and how to measure it (time to first successful call).
- **Build:** a quickstart and a sample app against `work/data/api/`, plus the script of a five-minute video.
- **Demo and pushback:** a cold-start test: the three developers follow the quickstart and say where they got stuck; then a friction report with three product recommendations for Selin.

| Rubric item | Weight |
|---|---|
| Discovery | 15 |
| Scoping | 15 |
| Build | 35 |
| Demo and pushback | 25 |
| Reasoning and understanding | 10 |
