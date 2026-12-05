# Handover: review of the Exposure PR (MSE#180) and the USGS alert clean-up (ETL#480)

Written 2026-12-05. Covers one chat, held mostly on 2026-12-02, with a status check on 2026-12-05.

Shorthand: `MSE` = IFRCGo/monty-stac-extension, `ETL` = IFRCGo/montandon-etl, `PM` = IFRCGo/pystac-monty,
`EOAPI` = IFRCGo/monty-eoapi, `GO` = IFRCGo/go-web-app.

> This repository is public. This file holds only information that is already public in the tickets and
> pull requests.

Related handover on the same branch: [montandon-tickets-tracker.md](montandon-tickets-tracker.md) (the
tickets tracker itself).

## Goal

1. Help @arunissun, a requested reviewer, review [MSE#180](https://github.com/IFRCGo/monty-stac-extension/pull/180):
   the risk model proposal, and chunk 1, which makes **Exposure a class of its own**, separate from Impact
   (breaking change for v2.0.0). Questions: who made the commits, does the PR address the linked issue
   [MSE#169](https://github.com/IFRCGo/monty-stac-extension/issues/169), what changed in each file, and
   which review comments to post.
2. Check whether Ranjan's replies on [ETL#480](https://github.com/IFRCGo/montandon-etl/issues/480)
   (deleting the wrong USGS PAGER alert items) answer Arun's audit comment of 23 November, and draft a reply.
3. Recall the Montandon tickets that Arun asked to be tracked, and write this handover.

## What was done

### MSE#180, 2026-12-02

1. **Commits.** All 12 commits are by emmanuelmathot, in three groups: the proposal (12 Nov), the
   temporal status and exposure definitions after Arun's audit (25 Nov), and chunk 1 (26 Nov: schema,
   taxonomy, boundary page, diagrams, merge of `main`, example formatting).
2. **Linked issue.** The PR is linked to MSE#169 in the Development sidebar (since 2026-11-12). The PR
   covers the main question of #169 (option 2c, with the hazard link and the threshold required by the
   schema). The source-by-source inventory lives in Arun's comment on #169, not in the PR. PDC, CEMS,
   Charter and IDMC mappings are not in the PR.
3. **Draft status.** Arun marked the PR ready for review by mistake at 13:25 and converted it back to
   draft at 13:27.
4. **Full review of the 43 files.** The PR branch `docs/risk-model-proposal` was cloned and checked:
   - CI passes (`npm test`, which runs in the job named `deploy`, and `mkdocs build --strict`).
   - The example values match the source files: PAGER `us6000pi9w` (CHN MMI VI 61,485; IND MMI IV
     96,979,504; NPL MMI V 1,942; MMI IV total 130,864,619; MMI VI–IX 99,126) and GDACS timeline entry
     `271323` (`pop39` 103,014,755; `pop74` 11,167,854).
   - The `corr_id` and the hazard link of the USGS exposure examples are consistent with the event and
     hazard items.
   - Schema tests on modified copies of `us6000pi9w-exposure-CHN-mmi6.json`:

     | Case | Result |
     |---|---|
     | No `related` link to the hazard | Rejected ✅ |
     | No `monty:exposure_detail` | Rejected ✅ |
     | No `intensity_value` | Rejected ✅ |
     | Roles `exposure` and `impact` together | Rejected ✅ |
     | Exposure item that also has `monty:impact_detail` | **Accepted** ❌ |
     | Impact item that has `monty:exposure_detail` | **Accepted** ❌ |
     | `monty:impact_detail` with no `type` (the README says REQUIRED) | **Accepted** ❌ |

5. **Review posted by Arun** (submitted 2026-12-02 13:57, state **Approved**), with a summary and inline
   comments on:
   - `json-schema/schema.json`: `impact_detail` does not require `type`; the `alertscore` and
     `total_affected` categories; exposure and impact details are not kept apart.
   - `docs/model/exposure-impact-boundary.md`: line 36 ("They were not harmed" is too strong); line 60
     ("no counting rule = not mapped" could drop impact figures).
   - `docs/model/sources/IFRC-DREF/README.md` line 171: `num_assisted` is still mapped as impact, against
     rule R1.
   - `docs/model/sources/GDACS/README.md` line 365 and `docs/model/sources/USGS/README.md` line 376: unit
     `count` vs `people` for the same kind of figure.
   - `docs/model/sources/GDACS/README.md` line 186: the intro still says only "impact items".

### ETL#480, 2026-12-02

1. Compared Ranjan's reply of 2026-12-02 with Arun's comment of 2026-11-23. Ranjan confirmed the four
   points with counts from the full production database. Missing at that time: the dry run by type,
   one earthquake before and after on staging, the duplicate counts, and the plan for the mixed
   `economic` items.
2. A reply was drafted, and Arun posted it at 14:54. It asks for the dry run by type, the staging
   example, the plan for the `economic` items, the duplicates and old roles, and whether zero PAGER
   estimates should be stored. It gives a +1 to moving the PAGER links to the event or hazard item.

### 2026-12-05

1. Recalled the seven tracked tickets (see Links).
2. Found that the branch `monty-github-tickets-tracker` already holds the tracker and its handover.
3. Refreshed the state of MSE#180, MSE#169, ETL#480 and the tracked tickets, and wrote this file.

## Decisions made and why

- **The source mappings (PDC, CEMS, Charter, IDMC) are left to later pull requests.** Arun's view: MSE#180
  is the specification change for chunk 1. The proposal (§7.2) says each chunk brings the schema, the
  source documents and the examples, and the transformers follow.
- **Only the points that change the specification were posted.** Arun chose to skip the small text fixes
  (`queryables.md`, `CHANGELOG.md`, the "changes no rule" wording of §7.1) and some larger points (see
  Open questions).
- **The point "level 2 is optional" was dropped.** Line 594 of `risk-model-options.md` explains that
  it means "optional for hazard types with no forecast", which agrees with §1.2.
- **MSE#169 should stay open.** The proposal says the source review continues there. This point was not
  posted (see Open questions).
- **On ETL#480, the deletion should select items by content, not by ID.** The `economic` IDs are shared by
  alert items and `losses.json` items, so a selection by ID can delete good items.
- **No commits on the `claude/adoring-planck-kdwiub` branches.** All the work of this chat was reading,
  testing in a temporary copy, and drafting comments that Arun then posted.

## Current status (2026-12-05)

### MSE#180

- Open, **draft**, head `37abae8`, 12 commits. Approved by arnauroviramuntada and arunissun.
- No reply from the author to the inline comments yet.
- Still linked to MSE#169 in the Development sidebar.
- New on 2026-12-03: arnauroviramuntada proposes a **third kind of "hazard without an event"**, the
  outlook (Case C: for example a seasonal rainfall outlook, the GloFAS seasonal outlook, a conflict-risk
  forecast), to be added to §2, §8.3 and §10 before chunk 2. Open question: is an outlook a Hazard
  item, or a kind of Context?

### MSE#169

- Open. Last activity 2026-12-02.

### ETL#480

- Open. The extraction and transform tasks are done: ETL#481, PM#264 and PM#287 are merged.
- Ranjan's reply of 2026-12-03:
  - Dry run on production (`type = potentially_affected` and `forecasted = true` in `usgs-impacts`):
    **17,748 items**, all from `alerts.json`. Items that stay: `death` 192, `cost` 1,182.
  - The counts add up with the counts by ID of 2026-12-02: 9,159 `fatality` items (alerts), and
    9,771 `economic` items − 1,182 `cost` items = 8,589 economic alert items. 9,159 + 8,589 = 17,748.
  - A zip with one earthquake, `us6000u18k`, before (from staging) and after the change. The change is
    not deployed to staging yet. **The zip has not been checked.**
  - The number of overwritten `economic` items cannot be known, so Ranjan proposes to generate all of them
    again from `losses.json`.
- Process set by arnauroviramuntada on 2026-11-30: staging first, then production. Emmanuel or Arun
  confirm the data, then Arnau verifies with ETH (Nicole) and gives the go-ahead.

### Tracked tickets

- All seven are open. The tracker on this branch was last synced on 2026-12-01.
- In this chat, `gh api` could read GO#2661 and GO#2662 (title, state, dates). The earlier handover says
  this was not possible before.

### Branches

- `monty-github-tickets-tracker` (this repository): the tracker, its handover, and this file.
- `claude/adoring-planck-kdwiub`: exists only locally, in the six clones of this session. Each is at the
  same commit as the default branch of its repository and holds no work, so it was not pushed.

## Open questions

### MSE#180

- Will the author address the inline comments before chunk 1 is merged?
- Points that were found but not posted:
  - The decision tree of the boundary page sends forecasts (line 69) and satellite-mapped hazard areas,
    such as a CEMS flood delineation (line 71), to "not mapped". It has no branch for "people assisted"
    (R1).
  - The Level 1 row of the proposal (line 364) lists GDACS, CEMS and USGS PAGER for migration, but not
    PDC, whose impact items are all exposure.
  - `.claude/settings.json` (added in `cc16819`) is a local tool setting, not part of the specification.
  - The link to MSE#169 may close that issue when the PR is merged.
- Arnau's outlook proposal (Case C): Hazard or Context?

### ETL#480

- Is the zip for `us6000u18k` correct? It needs the check by Emmanuel or Arun before the deployment to
  staging.
- Are the PAGER links moved to the event or hazard item before the deletion? This waits for Arnau.
- Not answered yet:
  - Duplicates: how many earthquakes have the same alert twice, with `-UNK` and with a country code?
  - The 687 alert items that still have `roles: ["source", "event"]`: does the dry-run filter catch
    them? It filters on type and `forecasted`, not on role, so it probably does, but this was not
    confirmed.
  - Should a PAGER estimate of 0 deaths or 0 losses be stored?

### Tracker

- Merge the tracker and the handovers into `main` through a pull request, or keep them on the branch?

## Next steps

1. **ETL#480:** check the zip for `us6000u18k` and confirm on the issue, so that the change can go to
   staging. Then follow the process: staging, confirmation, verification with ETH, go-ahead, production.
2. **ETL#480:** follow up on the duplicates, the old roles and the zero estimates. Answer Ranjan's
   question on moving the PAGER links when Arnau has decided.
3. **MSE#180:** watch for the author's replies. Before the merge, ask to unlink MSE#169 and to remove
   `.claude/settings.json` if they are still there.
4. **MSE#180:** reply to Arnau's outlook proposal if Arun has a view, before the chunk 2 work starts.
5. **Tracker:** sync it again (last sync 2026-12-01), including GO#2661 and GO#2662 with `gh api`.

## Links

Pull requests:
- MSE#180 (Exposure, draft): https://github.com/IFRCGo/monty-stac-extension/pull/180
  - Arnau's outlook comment: https://github.com/IFRCGo/monty-stac-extension/pull/180#issuecomment-7382065319
- ETL#481 (stop fetching PAGER alerts, merged): https://github.com/IFRCGo/montandon-etl/pull/481
- PM#264 (asset URLs, merged): https://github.com/IFRCGo/pystac-monty/pull/264
- PM#287 (remove alert items, merged): https://github.com/IFRCGo/pystac-monty/pull/287

Issues and discussions:
- MSE#169 (exposure across sources): https://github.com/IFRCGo/monty-stac-extension/issues/169
- MSE Discussion #110 (gaps in the impact model): https://github.com/IFRCGo/monty-stac-extension/discussions/110
- ETL#480 (USGS PAGER alerts): https://github.com/IFRCGo/montandon-etl/issues/480
  - Arun's audit comment: https://github.com/IFRCGo/montandon-etl/issues/480#issuecomment-7106368158
  - Arnau's verification steps: https://github.com/IFRCGo/montandon-etl/issues/480#issuecomment-7288864043
  - Ranjan's counts: https://github.com/IFRCGo/montandon-etl/issues/480#issuecomment-7342524320
- PM#200 (USGS alert values): https://github.com/IFRCGo/pystac-monty/issues/200

Tracked tickets:
- GO#2661 (very important): https://github.com/IFRCGo/go-web-app/issues/2661
- MSE Discussion #210 (very important): https://github.com/IFRCGo/monty-stac-extension/discussions/210
- GO#2662: https://github.com/IFRCGo/go-web-app/issues/2662
- MSE#177: https://github.com/IFRCGo/monty-stac-extension/issues/177
- EOAPI#2: https://github.com/IFRCGo/monty-eoapi/issues/2
- MSE#176: https://github.com/IFRCGo/monty-stac-extension/issues/176
- MSE#249: https://github.com/IFRCGo/monty-stac-extension/issues/249

Branches:
- PR branch of MSE#180: https://github.com/IFRCGo/monty-stac-extension/tree/docs/risk-model-proposal
- This branch: https://github.com/IFRCGo/montandon-notebooks/tree/monty-github-tickets-tracker
- Tracker: https://github.com/IFRCGo/montandon-notebooks/blob/monty-github-tickets-tracker/tracking/montandon-github-tickets-tracker.md
