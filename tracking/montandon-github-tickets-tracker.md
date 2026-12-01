# Montandon ticket tracker

Last synced: **2026-12-01** (read from GitHub via `gh api`).
Purpose: one place to follow the Montandon tickets you asked me to track, with the latest state of each and a log for your analysis and comments.

Repo shorthand: `MSE` = IFRCGo/monty-stac-extension, `PM` = IFRCGo/pystac-monty, `ETL` = IFRCGo/montandon-etl, `EOAPI` = IFRCGo/monty-eoapi, `GO` = IFRCGo/go-web-app.

> **Sync gap:** `GO#2661` and `GO#2662` could not be read directly. `go-web-app` is outside this session's GitHub scope and attaching it with credentials was denied. Their entries below are reconstructed from what `MSE#177` and `EOAPI#2` say about them. Treat them as second-hand until synced.

---

## Priority tickets

| Priority | Ticket | Theme | State |
|---|---|---|---|
| **Very important** | [GO#2661](https://github.com/IFRCGo/go-web-app/issues/2661) | Redesign of Montandon Notebooks / GO landing page | not synced |
| **Very important** | [MSE Discussion #210](https://github.com/IFRCGo/monty-stac-extension/discussions/210) | Generative AI in Montandon | open, 3 top-level comments |
| High | [GO#2662](https://github.com/IFRCGo/go-web-app/issues/2662) | How notebooks are offered from GO | not synced |
| High | [MSE#177](https://github.com/IFRCGo/monty-stac-extension/issues/177) | Cookbook design and GO landing page (umbrella) | open |
| High | [EOAPI#2](https://github.com/IFRCGo/monty-eoapi/issues/2) | Frontend experience epic (notebooks, STAC browser, landing) | open |
| High | [MSE#176](https://github.com/IFRCGo/monty-stac-extension/issues/176) | PDC data discrepancy and ETL checks | open, 10 comments |
| High | [MSE#249](https://github.com/IFRCGo/monty-stac-extension/issues/249) | Montandon schema, processing and data versions, "last updated" | open, opened 2026-12-01 |

---

## Theme A: Notebooks, cookbook and GO landing page

**Chain of tickets:** `EOAPI#2` (original epic, Feb 2026) → `MSE#177` (umbrella for consistency across resources) → `GO#2661` (landing page redesign + cookbook revision) and `GO#2662` (how notebooks are offered).

### MSE#177: Harmonise Montandon IFRC landing pages, documentation and user access
- Opened by arnauroviramuntada 2026-11-10. Assignees: arnauroviramuntada, mariam-yu, tovari, arunissun. Label: documentation.
- Latest: 2026-12-01 comment ([7303000523](https://github.com/IFRCGo/monty-stac-extension/issues/177#issuecomment-7303000523)) says the GO side is now split into `GO#2661` and `GO#2662`. #177 stays the **umbrella** for keeping all Montandon resources consistent, including how montandondata.org and the technical docs fit in. Neither GO ticket changes anything about tokens or login.
- Proposed structure (2026-11-17 comment):
  - **montandondata.org**: public site for the wider initiative (partners, funders, users beyond the Movement).
  - **GO Montandon landing page**: entry point for National Societies. Short intro, overview video, data context, token/account guidance, support. Receives the intro and access content removed from the cookbook.
  - **Montandon Data Cookbook** (ifrcgo.org/montandon-notebooks): recipe-only. Recipe index, executable notebooks, minimal intro pointing back to GO.
  - **Technical documentation** (ifrcgo.org/monty-stac-extension): data model, taxonomies, source mappings, API reference. Linked from the others.
- Cookbook criteria: existing recipe URLs and anchors keep working; every recipe stays usable when opened directly; GO and cookbook link to each other.
- Open question from the ticket body: agree improvements and responsibilities with Mariam and Arun.

### GO#2661: GO landing page redesign + cookbook revision (not synced)
- Per #177 and EOAPI#2: redesign of go.ifrc.org/montandon-landing as the National Society entry point. mariam-yu supports design. The same ticket makes the cookbook recipe-focused, with introduction, data sources, support and token steps living on GO. Linked from project board IFRCGo/projects/28.
- First round covers **content, structure and design only**. Token passing and STAC-browser login are explicitly out of this round.

### GO#2662: How notebooks are offered from GO (not synced)
- Per #177: a decision on how the notebooks (the cookbook and DevSeed's use-case notebooks) are offered from GO, for example plain links, a GO address, or something more integrated.

### EOAPI#2: Frontend experience epic
- Opened by batpad. No assignees. Open since Feb 2026.
- Problem: the experience is scattered across the STAC spec, a clunky Radiant Earth STAC browser that now needs a token, broken API docs (go-deploy#152), and notebooks users cannot run themselves.
- Resources listed: STAC extension docs, STAC browser, Jupyter notebooks, API docs, landing page.
- Blue-sky ideas: custom STAC browser integrated with GO, and an **LLM/chat interface** that generates STAC queries (links to the Theme D discussion).
- Feb 2026 proposal from arunissun: landing page as a hub with three cards (STAC browser, MyST-rendered notebooks, API docs and repo); pass the GO token to the STAC browser through a URL parameter; Binder and Colab launch buttons on every notebook; organise notebooks by use case. emmanuelmathot suggested SSO-style login or short-lived session tokens instead of raw tokens in URLs, and "Quick Start / Hazard Analysis / Advanced Queries" grouping. batpad proposed forking the notebooks repo into the IFRCGo org (now `montandon-notebooks`).
- 2026-12-01 update: landing page work moved to GO#2661. Token ideas **stay here for a later phase**.

---

## Theme B: PDC data discrepancy

### MSE#176: Review PDC transformer and automated checks in the workflow
- Opened by arnauroviramuntada 2026-11-09. Label: bug. Assignees: ranjan-stha, arnauroviramuntada, subinasr.
- Trigger: disparate numbers between current Montandon PDC data and PDC ETL numbers.
- Checklist (all unchecked): review transformer and ADL workflow; document existing automated checks; verify workflow runs correctly; identify gaps and propose fixes.

**State of play (as of 2026-12-01):**
- Root causes found: hazards without exposure were dropped (ETL#425, fixed by PM#274 and ETL#478, both merged); one event and one hazard per hazard key with impact items per snapshot (PM#276, ETL#479 merged); event/hazard ids no longer carry the exposure timestamp, so old production items need cleanup or counts will include duplicates.
- Visibility: PDC collections now private (EOAPI#8, still open, assigned pantierra), so counts need private-collection access.
- Temporary rule (emmanuelmathot, 2026-11-26, PM#307 merged, decision in MSE#232): PDC items only for **observed** hazards, warnings skipped. Most PDC floods and all tropical cyclones give no item for now. Depends on Discussion #110 (forecast qualifier and exposure class).
- ETL re-runs by ranjan-stha: 2015-2019 about 52,124 hazards vs 52,291 in Arnau's table (comparable); 2023 about 31,000 vs 37,785 (gap). Historical hazards have no exposure data; only 4 of them worked from 2000-2019. PDC pipeline not yet run in staging or prod.
- Arnau's 2026-11-30 reply ([7289616055](https://github.com/IFRCGo/monty-stac-extension/issues/176#issuecomment-7289616055)): his table covers **all** PDC hazard types, the ETL fetches only 15. Asks to add `BIOMEDICAL`, `CIVILUNREST`, `POLITICALCONFLICT`, `ACTIVESHOOTER`, `TERRORISM` (valid 2025 codes but not fetched). Only the eight types with no 2025 code should stay out, and be counted. Also asks for: confirm no-exposure vs error for pre-2020 data; list of automated checks (else move to "operationalising Monty"); double-counting rules in the source doc; warnings as a separate reconciliation column; everything documented in the source doc.
- Latest ([7308160133](https://github.com/IFRCGo/monty-stac-extension/issues/176#issuecomment-7308160133), subinasr, 2026-12-01): **scope question**. Mappable to a 2025 code is not the same as in scope. `BIOMEDICAL` is fine; the other four are societal/security events. Two questions: should Montandon cover conflict and security events, and if yes how do users filter them out? Proposes adding `BIOMEDICAL` now and counting the other four as "excluded, pending scope decision". Needs an explicit decision recorded in the source doc.
- Double-counting rules (emmanuelmathot): do not sum across snapshots (use latest or maximum); `people` is the total of the age groups. Items are modelled exposure (`potentially_affected`), not impact.
- Longer-term idea from Arnau: reusable ETL validation plus an internal monitoring dashboard (2027-Q1).

**Linked tickets:** MSE#232 (open, observed-only rule), MSE#227 (merged, hazard type mapping docs), MSE Discussion #110 (forecast and exposure gaps, 16 comments), PM#304 (open, recover the eight types), PM#307 (merged), ETL#425 (closed), ETL#478 and ETL#479 (merged), EOAPI#8 (open).
Source doc: `docs/model/sources/PDC/README.md` in monty-stac-extension.

---

## Theme C: Schema, processing and data versions

### MSE#249: Make Montandon data traceable (schema, processing and data versions, plus "last updated")
- Opened by arnauroviramuntada 2026-12-01. Label: documentation. Assignees: emmanuelmathot, wrynearson, arnauroviramuntada, subinasr, arunissun (arunissun assigned 2026-12-01, [event](https://github.com/IFRCGo/monty-stac-extension/issues/249#event-37817011324)).
- Four layers of "version": data model (STAC extension, v1.3.0, exists), processing (`processing:version` = pystac-monty 0.4.0, exists, needs confirming as a live API filter), database/data release (missing), last updated per record (missing).
- Three asks: (1) document versioning today; (2) introduce a data release version with release notes; (3) add "last updated" to every record, building on PM#300.
- Done when: public docs page; visible data release and notes; every API record shows last updated; filters by processing version and "updated since"; decision on keeping earlier versions of revised events recorded.
- 2026-12-01 follow-up: section 2 moved to **MSE#248**; discuss Option A/B/C there. Correction: the ETL is pinned to pystac-monty 0.4.0 on `develop`, not `main`. **Please confirm which version runs in production.**

### Supporting tickets
- **MSE#248** (open, 0 comments): data release version, release notes, revision-history decision. Option A keep latest only, B keep earlier versions on request, C keep earlier versions for selected sources or fields. Roles: IFRC product owner, DevSeed data model, ToggleCorp ETL.
- **PM#300** (open, subinasr): spike on created/updated timestamps.
- **MSE#72** (open): release-please automation for data-model releases.
- Done: MSE#134 and PR #135, PM#208 and PR #212, MSE#148 (docs; deployment follow-up unchecked). Closed without implementation: MSE#1 (GDACS event versioning).

---

## Theme D: Generative AI in Montandon

### MSE Discussion #210: why we use generative AI and how we control it
- Opened by emmanuelmathot 2026-11-23. Category: General. cc wrynearson, arnauroviramuntada, pantierra, ypyelab, arunissun, ranjan-stha.
- Nine rules, including: people define model/taxonomy/ontology; people decide which sources are accepted (#166); strong human in the loop on first source analysis; **no model in the data pipeline**; AI output passes the same automatic checks; every claim from real data; PR reviewed by a person; AI use disclosed (co-author lines); each error becomes a check.
- Claims: a drift script since 29 July 2026 opened 34 `etl-drift` issues in four months; 2025 HIP update was largely mechanical. Open questions: where AI cost time, which invariants are unchecked, whether to add an AI section to CONTRIBUTING.md.

**Comments so far:**
- arnauroviramuntada (11-23): supports principles and a CONTRIBUTING.md AI section; wants a broader public good-practice guide for AI across development **and analytical workflows** (oversight, validation, transparency, limits; possibly shared prompting and agent structures).
- wrynearson (11-23): allow disclosed models in the data **review** layer (MSE#190, MSE#215) but never generating data; accountability should sit more with the author; require a `tl;dr` on every ticket/PR and a human-written intro on human-opened tickets; ontology adherence drifts across repos and should be centralised; point to `developmentseed/montandon-skills` for AI-assisted use.
- subinasr (12-01, [20045124](https://github.com/IFRCGo/monty-stac-extension/discussions/210#discussioncomment-20045124)): supports direction with two changes: author accountability plus AI disclosure in the PR, and "no model generates data" stays firm but advisory review models are allowed. Proposes a CI check that every merged PR links a motivating issue and names the user-visible area, then an AI-generated, human-reviewed "what changed and why" for contributors and users.

**Why this matters for the other themes:** EOAPI#2 floats an LLM/chat interface over Montandon. The rules here ("no model generates data", checkable output) are the governance frame for that and for `montandon-skills`.

---

## Cross-cutting observations

1. **Source doc is the common sink.** #176 (PDC rules, scope decision), #249/#248 (versioning docs) and #210 (drift script) all end in documentation that must stay aligned with transformer code.
2. **Scope decisions are pending in two places:** PDC conflict and security hazard types (#176), and revision history Option A/B/C (#248). Both need an IFRC product-owner call.
3. **Notebooks work is deliberately split from token work.** First round is content, structure and design (GO#2661, GO#2662); token passing and STAC browser login wait in EOAPI#2.
4. **Reconciliation and monitoring** (#176) and **data release / last updated** (#249, #248) share a need for machine-checkable data freshness and completeness.

---

## Your analysis and comments log

Add entries as `YYYY-MM-DD | ticket | what was added | link`.

| Date | Ticket | Note | Link |
|---|---|---|---|
| | | | |

---

## How to refresh

Ask me to "sync the Montandon tracker". I re-read each ticket with `gh api`, compare against the "last synced" date above, and update the state sections. For GO#2661 and GO#2662 I need `go-web-app` attached to the session.
