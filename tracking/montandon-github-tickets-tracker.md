# Montandon ticket tracker

Last synced: **2026-12-05** (issues read through the GitHub API, Discussion #210 read from its public page).
Purpose: one place to follow the Montandon tickets you asked me to track, with the latest state of each and a log for your analysis and comments.

Repo shorthand: `MSE` = IFRCGo/monty-stac-extension, `PM` = IFRCGo/pystac-monty, `ETL` = IFRCGo/montandon-etl, `EOAPI` = IFRCGo/monty-eoapi, `GO` = IFRCGo/go-web-app.

---

## Changes since the last sync (2026-12-01 → 2026-12-05)

- **GO#2661 and GO#2662 read directly for the first time.** Both have one comment from wrynearson. On #2661 he asks two framing questions: is Montandon part of GO or a separate product, and is it an IFRC product or an organisation-neutral one? On #2662 he links the new **GO#2666** (an IFRC instance of Notebook Factory with GO sign-in).
- **MSE#176 (PDC):** arnauroviramuntada proposes bringing the societal event types into scope, mapped to the `SO` codes. subinasr agrees. The 2023 gap is explained. The open points move to the new **MSE#257**.
- **MSE#257 (new, PDC final review):** emmanuelmathot decided most of the new points and opened PM#316, PM#317 and MSE#258 (draft). ranjan-stha opened ETL#487 (`categoryId = EVENT` filter) and ETL#488 (`BIOMEDICAL`).
- **MSE#249 (versioning):** emmanuelmathot proposes a SemVer **Monty version** for the whole model. wrynearson wants Toggle and DevSeed to review the approach.
- **MSE#243 (EM-DAT crosswalk):** option A now and option B (a request to UNDRR-ISC) in parallel. Three code fixes are agreed and a PR is announced.
- **Discussion #210:** wrynearson replied to subinasr, calling her changelog proposal "fantastic". No new top-level comment.
- **EOAPI#8:** blocked by Arnau's data access and licence review (MSE#173).
- No change: MSE#177, MSE#248, EOAPI#2.

---

## Priority tickets

| Priority | Ticket | Theme | State (2026-12-05) |
|---|---|---|---|
| **Very important** | [GO#2661](https://github.com/IFRCGo/go-web-app/issues/2661) | Redesign of GO landing page + cookbook revision | open, project status **Todo**, 1 comment |
| **Very important** | [MSE Discussion #210](https://github.com/IFRCGo/monty-stac-extension/discussions/210) | Generative AI in Montandon | open, 2 comments + 2 replies |
| High | [GO#2662](https://github.com/IFRCGo/go-web-app/issues/2662) | How notebooks are offered from GO | open, project status **Backlog**, 1 comment |
| High | [MSE#177](https://github.com/IFRCGo/monty-stac-extension/issues/177) | Harmonise pages and access (umbrella) | open, 4 comments, no change |
| High | [EOAPI#2](https://github.com/IFRCGo/monty-eoapi/issues/2) | Frontend experience epic (notebooks, STAC browser, landing) | open, 4 comments, no change |
| High | [MSE#176](https://github.com/IFRCGo/monty-stac-extension/issues/176) | PDC data discrepancy and ETL checks | open, 13 comments; open points moved to MSE#257 |
| High | [MSE#249](https://github.com/IFRCGo/monty-stac-extension/issues/249) | Schema, processing and data versions, "last updated" | open, 3 comments |

---

## Theme A: Notebooks, cookbook and GO landing page

**Chain of tickets:** `EOAPI#2` (original epic, Feb 2026) → `MSE#177` (umbrella for consistency across resources) → `GO#2661` (landing page redesign + cookbook revision) and `GO#2662` (how notebooks are offered) → `GO#2666` (Notebook Factory with GO sign-in, related to #2662).

### MSE#177: Harmonise Montandon IFRC landing pages, documentation and user access
- Opened by arnauroviramuntada 2026-11-10. Assignees: arnauroviramuntada, mariam-yu, tovari, arunissun. Label: documentation.
- Latest: 2026-12-01 comment ([7303000523](https://github.com/IFRCGo/monty-stac-extension/issues/177#issuecomment-7303000523)) says the GO side is now split into `GO#2661` and `GO#2662`. #177 stays the **umbrella** for keeping all Montandon resources consistent, including how montandondata.org and the technical docs fit in. Neither GO ticket changes anything about tokens or login.
- Proposed structure (2026-11-17 comment):
  - **montandondata.org**: public site for the wider initiative (partners, funders, users beyond the Movement).
  - **GO Montandon landing page**: entry point for National Societies. Short intro, overview video, data context, token/account guidance, support. Receives the intro and access content removed from the cookbook.
  - **Montandon Data Cookbook** (ifrcgo.org/montandon-notebooks): recipe-only. Recipe index, executable notebooks, minimal intro pointing back to GO.
  - **Technical documentation** (ifrcgo.org/monty-stac-extension): data model, taxonomies, source mappings, API reference. Linked from the others.
- Cookbook criteria: existing recipe URLs and anchors keep working; every recipe stays usable when opened directly; GO and cookbook link to each other.
- Open question from the ticket body: agree improvements and responsibilities with Mariam and Arun. No confirmation from tovari of the resource set is visible yet.

### GO#2661: Redesign the GO Montandon landing page and streamline the Montandon Data Cookbook
- Opened by arnauroviramuntada 2026-12-01. Type Task, labels documentation and Design. Assignees: arnauroviramuntada, mariam-yu, tovari, arunissun. On a GitHub project with status **Todo** (board number not confirmed; the earlier note said IFRCGo/projects/28).
- **Goal:** a National Society user can answer from GO alone: what Montandon is and does for them, what data it holds and where it comes from, how to get access, and where to go next. An analyst opening the cookbook finds the recipes straight away.
- **Part A, GO page:** new structure and design (with mariam-yu); plain-language intro; keep the video; data context (events, hazards, impacts, response) and a sources summary that links to the full reference; the **current** token process in plain language; a "Notebooks" section linking to the cookbook recipes and DevSeed's use-case notebooks; links to technical docs, montandondata.org and support; fix or remove the buttons disabled in GO#2214.
- **Part B, cookbook (this repo):** "What Is Montandon?", "Data Sources", "Support & Resources" and "How to get your token" move to GO. The cookbook keeps one or two sentences and links, plus the purpose statement, the recipe index, all recipes, setup (Quick Start, cloud or local, troubleshooting) and the technical steps for *using* a token in a notebook. Recipe links and anchors keep working.
- **Out of scope:** notebook hosting or a GO address (GO#2662), token/login changes, STAC browser (EOAPI#2), changes to the notebooks, montandondata.org and the technical docs (MSE#177).
- **Steps (all unchecked):** agree the content outline, including exactly what moves (product owner, mariam-yu, **arunissun**, tovari) → Figma wireframes → final GO copy → build GO page → **revise the cookbook intro and Getting Started** → check links both ways → update the Notebooks links once GO#2662 is decided.
- **Comment** (wrynearson, 2026-12-01, [7317227310](https://github.com/IFRCGo/go-web-app/issues/2661#issuecomment-7317227310)): IFRC should first answer two questions. (1) Are GO and Montandon two products, or is Montandon part of GO? (2) Is Montandon an IFRC product or an organisation-neutral one? The current design (landing page on GO, token from a GO account) suggests part of GO and IFRC-owned, but the ambitions have been described differently.
- Body still says `go-web-app#ISSUE-B` in places; that means GO#2662.

### GO#2662: Decide how the Montandon notebooks are offered from the GO platform
- Opened by arnauroviramuntada 2026-12-01. Labels documentation and Design. Same assignees. Project status **Backlog**. A decision, not a build.
- Two sets of notebooks: the cookbook (10 recipes, ifrcgo.org/montandon-notebooks) and the DevSeed and MapAction use-case notebooks (developmentseed/esa-montandon#42; where they will be published is to confirm).
- **Questions:** own address or a GO address; shown only on the landing page or also on country and emergency pages; one index or two; who owns keeping notebooks and GO links in step; how shared links stay stable if hosting changes.
- **Options:** A, a GO address that forwards (low effort); B, notebook pages shown inside GO's layout (medium to high effort, code still runs in Binder or Colab).
- **Done when:** an option is agreed with reasons, an owner is named, GO#2661 updated, follow-up issue opened if build work is needed.
- **Comment** (wrynearson, 2026-12-02): related to [GO#2666](https://github.com/IFRCGo/go-web-app/issues/2666).

### GO#2666: Build an IFRC instance of Notebook Factory (related to GO#2662)
- Opened by wrynearson 2026-12-02. Backlog, no assignees.
- An IFRC-hosted Notebook Factory instance already runs with Django accounts. IFRC wants GO sign-in (go-api is an OIDC provider) and per-National-Society scoping of runs, templates and outputs.
- Questions for IFRC: GO accounts for NS staff and how many; who may run analyses; who sees an NS's outputs; which GO entities prefill runs; first templates and who approves them; licence limits on outputs (WorldPop, OSM, CEMS); first-phase scope.
- Spike outputs: gap list for GO auth and roles, scoping design, minimum API contract, MVP estimate.
- Why it matters here: it is a third way to offer notebooks from GO, beyond options A and B in #2662, and it touches login, which #2661 keeps out of scope.

### EOAPI#2: Frontend experience epic
- Opened by batpad. No assignees. Open since Feb 2026. No change since 2026-12-01.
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

**State of play up to 2026-12-01:**
- Root causes found: hazards without exposure were dropped (ETL#425, fixed by PM#274 and ETL#478, both merged); one event and one hazard per hazard key with impact items per snapshot (PM#276, ETL#479 merged); event/hazard ids no longer carry the exposure timestamp, so old production items need cleanup or counts will include duplicates.
- Visibility: PDC collections now private (EOAPI#8, still open, assigned pantierra), so counts need private-collection access.
- Temporary rule (emmanuelmathot, 2026-11-26, PM#307 merged, decision in MSE#232): PDC items only for **observed** hazards, warnings skipped. Depends on Discussion #110.
- Arnau's 2026-11-30 reply: his table covers **all** PDC hazard types, the ETL fetches only 15. Asked to add `BIOMEDICAL`, `CIVILUNREST`, `POLITICALCONFLICT`, `ACTIVESHOOTER`, `TERRORISM`.
- subinasr (2026-12-01): **scope question**. Should Montandon cover conflict and security events, and if yes how do users filter them out?
- Double-counting rules (emmanuelmathot): do not sum across snapshots (use latest or maximum); `people` is the total of the age groups. Items are modelled exposure (`potentially_affected`), not impact.

**New since 2026-12-01:**
- arnauroviramuntada, 2026-12-02 ([7337209196](https://github.com/IFRCGo/monty-stac-extension/issues/176#issuecomment-7337209196)): **include societal events, keep them easy to separate.** Nothing in the docs excludes them: the taxonomy has the `SO` type, DREF already ingests civil unrest (rule from #96: exclude only when not a hazard or too ambiguous to code), DesInventar maps conflict and gunshot. The one exclusion is IDMC (GIDD and IDU ingest only disaster displacement, no reason written). Users filter with the `SO` prefix of `monty:hazard_codes`; counts should show societal events as their own column. Proposal: add `BIOMEDICAL` now; add the four societal types once a **"Scope" section** in the Monty Model page is recorded; then decide IDMC conflict displacement the same way; one PR reviewed by emmanuelmathot. cc arunissun.
- subinasr, 2026-12-02: agrees with the Scope section and a filter guide.
- arnauroviramuntada, 2026-12-03 ([7368942058](https://github.com/IFRCGo/monty-stac-extension/issues/176#issuecomment-7368942058)): **2023 gap explained.** PDC has 37,890 hazards in 2023; the 15 fetched types total 30,970, matching the ETL run. Over 2015–2026, 50,797 of 479,713 public hazards are of unfetched types. Open items move to MSE#257.

### MSE#257: PDC final transformer review (new, 2026-12-03)
- Opened by arnauroviramuntada. Type Bug. Assignees: emmanuelmathot, ranjan-stha, arnauroviramuntada, subinasr, **arunissun**. Project status **In review**. Takes over the open part of #176.
- Done when the PDC source doc has a complete "Decisions (resolved)" table and each change is merged.
- **Decisions by emmanuelmathot** (2026-12-03, [7370287631](https://github.com/IFRCGo/monty-stac-extension/issues/257#issuecomment-7370287631)):

  | Point | Decision | Where |
  |---|---|---|
  | Exercise hazards (`category_ID` not `EVENT`) | Transformer makes no item | PM#316 |
  | Severity value | Ordinal rank 1–4, `severity_unit` "PDC alert level (rank 1 to 4)" | PM#317 |
  | `end_datetime` is PDC's expiry | No change yet; doc says it is expiry | MSE#258 (draft) |
  | Where a hazard comes from | Nothing on items yet | MSE#258 |
  | PDC earthquakes repeat USGS | Keep them (post-Dec-2023 exposure USGS lacks); pairing goes to #190 | MSE#258 |
  | `INCIDENT` type | Waits for PDC | |

- Findings from 400 sample records: the `2000`/`3000` origin rule does not match the sample; the first number of `master_Incident_ID` looks like a feed id; `creator` is not a signal; 27 of 100 `STORM` records are squalls; two count bases are in use (all-time 37,717 of 546,722 vs public-since-2015 30,860 of 479,713).
- On the societal types he agrees with `BIOMEDICAL` now and the Scope section first, and raises four points: test the observed-only classifier on these types; modelled exposure can read as "people affected" for terrorism or unrest; `TERRORISM` in while `COMBAT` (18,228) stays out; the PDC Data Use Agreement is not signed yet.
- ranjan-stha: the ETL can filter `categoryId = EVENT` → [ETL#487](https://github.com/IFRCGo/montandon-etl/pull/487); `BIOMEDICAL` added → [ETL#488](https://github.com/IFRCGo/montandon-etl/pull/488). Counting non-`EVENT` items already in the catalog is not possible, because the transformer does not keep `category_ID` (2026-12-04, open question).

**Linked tickets:** MSE#257 (open), MSE#232 (open, observed-only rule, in progress; `creator` test dropped), MSE#251 (merged 2026-12-02, PDC source doc lists old codes and counts of the eight types), MSE#227 (merged), MSE#258 (draft), MSE Discussion #110, PM#304 (open, recover the eight types), PM#307 (merged), PM#316, PM#317, ETL#487, ETL#488, ETL#425 (closed), ETL#478 and ETL#479 (merged), EOAPI#8 (open).
Source doc: `docs/model/sources/PDC/README.md` in monty-stac-extension.

---

## Theme C: Schema, processing and data versions

### MSE#249: Make Montandon data traceable (schema, processing and data versions, plus "last updated")
- Opened by arnauroviramuntada 2026-12-01. Label: documentation. Assignees: emmanuelmathot, wrynearson, arnauroviramuntada, subinasr, arunissun (arunissun assigned 2026-12-01).
- Four layers of "version": data model (STAC extension, v1.3.0, exists), processing (`processing:version` = pystac-monty 0.4.0, exists, needs confirming as a live API filter), database/data release (missing), last updated per record (missing).
- Three asks: (1) document versioning today; (2) introduce a data release version with release notes; (3) add "last updated" to every record, building on PM#300.
- 2026-12-01 follow-up: section 2 moved to **MSE#248**. Correction: the ETL is pinned to pystac-monty 0.4.0 on `develop`, not `main`. **Please confirm which version runs in production** (still unanswered).
- wrynearson, 2026-12-01: discuss the approach with Toggle and other DevSeed colleagues first.
- emmanuelmathot, 2026-12-02 ([7340580457](https://github.com/IFRCGo/monty-stac-extension/issues/249#issuecomment-7340580457)), after the Core partner meeting: **proposal for a "Monty version"** covering the whole model (fields, taxonomies, crosswalks, correlation rules). Reason: a record can change meaning with no schema change (e.g. #243 moves locust from `BI0401` to `BI0402`). SemVer: major = change of meaning or breaking field change, minor = new codes, fields or sources, patch = corrections. Shown with the STAC `version` extension on the API catalog and collections, plus a `version-history` link to release notes. Items keep `processing:version`; item `version` is kept for record revisions (#248 options B and C). Released from monty-stac-extension with its own tag series; no new governance (CODEOWNERS approval). He offers to open a design issue and write the point 1 docs page if agreed. **Not agreed yet.**

### Supporting tickets
- **MSE#248** (open, 0 comments, Backlog): data release version, release notes, revision-history decision. Option A keep latest only, B keep earlier versions on request, C keep earlier versions for selected sources or fields. Roles: IFRC product owner, DevSeed data model, ToggleCorp ETL.
- **MSE#243** (open, Todo): review of the UNDRR 2025 codes for 18 EM-DAT keys. Agreed (arnauroviramuntada 2026-11-30, emmanuelmathot 2026-12-02): option A now (least-wrong code, limit recorded), option B in parallel (ask UNDRR-ISC for chapeau codes; IFRC to find who follows the HIPs, emmanuelmathot writes the technical note). Clear fixes: locust → BI0402, oil spill → TL0301, severe winter conditions → MH0502; emmanuelmathot opening a PR with these plus explicit default rows. Further code proposals wait for confirmation.
- **PM#300** (open, subinasr): spike on created/updated timestamps.
- **MSE#72** (open): release-please automation for data-model releases.
- Done: MSE#134 and PR #135, PM#208 and PR #212, MSE#148 (docs; deployment follow-up unchecked). Closed without implementation: MSE#1 (GDACS event versioning).

---

## Theme D: Generative AI in Montandon

### MSE Discussion #210: why we use generative AI and how we control it
- Opened by emmanuelmathot 2026-11-23. Category: General. cc wrynearson, arnauroviramuntada, pantierra, ypyelab, arunissun, ranjan-stha.
- Nine rules, including: people define model/taxonomy/ontology; people decide which sources are accepted (#166); strong human in the loop on first source analysis; **no model in the data pipeline**; AI output passes the same automatic checks; every claim from real data; PR reviewed by a person; AI use disclosed (co-author lines); each error becomes a check.
- Claims: a drift script since 29 July 2026 opened 34 `etl-drift` issues in four months; 2025 HIP update was largely mechanical. Open questions: where AI cost time, which invariants are unchecked, whether to add an AI section to CONTRIBUTING.md.

**Comments so far** (2 comments, 2 replies):
- arnauroviramuntada (11-23): supports principles and a CONTRIBUTING.md AI section; wants a broader public good-practice guide for AI across development **and analytical workflows** (oversight, validation, transparency, limits; possibly shared prompting and agent structures).
  - wrynearson (reply, 11-23): allow disclosed models in the data **review** layer (MSE#190, MSE#215) but never generating data; accountability should sit more with the author; require a `tl;dr` on every ticket/PR and a human-written intro on human-opened tickets; ontology adherence drifts across repos and should be centralised; point to `montandon-skills` for AI-assisted use.
- subinasr (12-01, [20045124](https://github.com/IFRCGo/monty-stac-extension/discussions/210#discussioncomment-20045124)): supports direction with two changes: author accountability plus AI disclosure in the PR, and "no model generates data" stays firm but advisory review models are allowed. Proposes a CI check that every merged PR links a motivating issue and names the user-visible area, then an AI-generated, human-reviewed "what changed and why". Supports a short CONTRIBUTING.md section plus Arnau's public guide.
  - wrynearson (reply, after 12-01): calls subinasr's changelog proposal "fantastic".
- No decision or CONTRIBUTING.md PR yet. emmanuelmathot has not replied in the thread.

**Why this matters for the other themes:** EOAPI#2 floats an LLM/chat interface over Montandon, and GO#2666 brings Notebook Factory runs to National Societies. The rules here ("no model generates data", checkable output) are the governance frame for those and for `montandon-skills`.

---

## Other related tickets

- **EOAPI#8** (open, pantierra): move the authentication boundary to the collection level. wrynearson, 2026-12-04: **blocked** by Arnau's review of data access and licences in MSE#173.

---

## Cross-cutting observations

1. **Source doc is the common sink.** #176/#257 (PDC rules, scope, decisions table), #249/#248 (versioning docs), #243 (taxonomy limits) and #210 (drift script) all end in documentation that must stay aligned with transformer code.
2. **Scope decisions pending:** societal types and IDMC conflict displacement (Scope section on the Monty Model page, #176/#257); revision history Option A/B/C (#248); the Monty version proposal (#249). The first two need an IFRC product-owner call.
3. **A product question sits above Theme A.** wrynearson's two questions on GO#2661 (Montandon inside GO or separate; IFRC or organisation-neutral) affect the landing page, the notebook address (#2662) and Notebook Factory sign-in (#2666).
4. **Notebooks work is still split from token work**, but GO#2666 brings GO sign-in into the notebook conversation.
5. **Reconciliation and monitoring** (#176/#257) and **data release / last updated** (#249, #248) share a need for machine-checkable data freshness and completeness.

---

## Your analysis and comments log

Add entries as `YYYY-MM-DD | ticket | what was added | link`.

| Date | Ticket | Note | Link |
|---|---|---|---|
| | | | |

---

## How to refresh

Ask me to "sync the Montandon tracker". I re-read each ticket through the GitHub API (issues and PRs) and Discussion #210 from its public page, compare against the "Last synced" date above, and update the state sections and the "Changes since the last sync" list.
