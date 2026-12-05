# Handover: Montandon GitHub tickets tracker

Written 2026-12-05. Covers the chat sessions that built the tracker and tried to sync the two `go-web-app` tickets.

Shorthand: `MSE` = IFRCGo/monty-stac-extension, `EOAPI` = IFRCGo/monty-eoapi, `GO` = IFRCGo/go-web-app.

> This repository is public. This file holds only information that is already public in the tickets.

## Goal

Keep one place to follow the Montandon tickets the user asked to be tracked: the notebooks and GO landing page redesign, generative AI in Montandon, PDC data, and schema versioning. The user adds their own analysis and comments over time. The tracker holds the latest state of each ticket and a log for that analysis.

Tracked tickets, in the user's stated priority order:

| Priority | Ticket |
|---|---|
| Very important | GO#2661 (landing page redesign) |
| Very important | MSE Discussion #210 (generative AI) |
| High | GO#2662, MSE#177, EOAPI#2, MSE#176, MSE#249 |

## What was done

1. An earlier chat read the MSE and EOAPI tickets with `gh api` and wrote the tracker. It was pushed to the branch `monty-github-tickets-tracker`, created from `main`, as commit `5a4bda7`. The file is `tracking/montandon-github-tickets-tracker.md`. No pull request was opened.
2. This chat confirmed the tracker is readable from the branch (14,149 bytes, public repo).
3. It tried to read GO#2661 and GO#2662:
   - `go-web-app` was attached for git-level read access only. That does not cover issues or comments.
   - Direct `curl` and `gh` calls returned 403 from the session proxy.
   - A request to attach `go-web-app` with credentials (`add_repo` with `access: "push"`) was denied by the permission classifier. It was also denied once in the earlier chat.
   - A web fetch of the two public issue pages worked.
4. The content of both issues was summarised to the user (see Current status).
5. The user could not open the tracker, because the container copy had been removed. A fresh copy was written to the working directory and sent to the user as a file. A direct link to the file on the branch was also given.
6. This handover was written and pushed to the same branch.

## Decisions made and why

- **The tracker lives in its own `tracking/` folder.** This keeps it out of the `book/` content, which is the published cookbook.
- **The tracker lives on a branch with no pull request.** `main` stays untouched, and the user decides if and when it is merged.
- **The log section is left empty.** The repo is public, so nothing of the user's own analysis was exposed. Anything the user adds there will be visible to everyone.
- **The credentialed attach of `go-web-app` was not retried or worked around** after the denial. The public web fetch was used instead, because the issues are public and it needs no extra access.
- **The tracker was not updated with the GO details yet.** The user had not approved that change. It is listed under next steps.
- **No `claude/...` branches were pushed.** The `claude/ecstatic-carson-1erlop` branches in the five cloned repos point at the same commit as `main` or `develop`. They hold no work of their own, so there was nothing to push.

## Current status

- The tracker on the branch is the 2026-12-01 version.
- The entries for GO#2661 and GO#2662 still say "not synced" and carry a "Sync gap" note, although both issues have now been read.
- What the web fetch found (logged-out view, summarised, not verbatim):
  - **GO#2661**: open, opened 2026-12-01 by arnauroviramuntada. Type Task, labels Design and documentation. Assignees arnauroviramuntada, mariam-yu, tovari, arunissun. Part A redesigns the GO page as the entry point for National Societies. Part B trims the cookbook to recipes only. Notebook hosting, token and login changes, and STAC browser embedding are out of scope.
  - **GO#2662**: open, in the Backlog column, opened 2026-12-01 by the same author, with the same labels and assignees. It is a decision task. Option A is a GO address that forwards to the notebook site. Option B shows notebook pages inside GO's layout.
  - No comments were visible on either page.
- This differs from the tracker: it says GO#2661 is linked from project board `IFRCGo/projects/28`, but the issue page shows no project.
- Nothing is open as a pull request. The `monty-github-tickets-tracker` branch is the only change.

## Open questions

- Are there comments on GO#2661 or GO#2662 that only a signed-in user can see? The web fetch could not show them.
- Is the board link `IFRCGo/projects/28` still correct for GO#2661, given the issue shows no project?
- The web fetch report named a repo "developmentseq/esa-montandon" for epic #42. This is probably a typo for `developmentseed`. It has not been checked.
- Does the user want the tracker merged into `main` through a pull request, or kept on the branch?
- Does the user want `go-web-app` attached with credentials in a future session, so the tickets can be read with `gh api` and verbatim? That needs a permission rule for `mcp__claude-code-remote__add_repo` in their settings.
- Pending decisions recorded in the tracker, which need an IFRC product-owner call: the PDC conflict and security hazard types (MSE#176), and the revision-history Option A/B/C (MSE#248).

## Next steps

1. With the user's approval, replace the "not synced" entries for GO#2661 and GO#2662 in the tracker with the details above. Remove the "Sync gap" note, and mark the board link as unconfirmed.
2. Re-sync the other tickets, because the last sync was 2026-12-01. MSE#176, MSE#249 and MSE Discussion #210 were still moving that day.
3. Check whether the two GO issues have comments visible only when signed in.
4. Decide whether to open a pull request for the tracker and handover files.
5. Fill the analysis log as the user adds comments to the tickets.

To refresh, ask Claude to "sync the Montandon tracker". It re-reads each ticket and updates the state sections.

## Links

Branch and files:
- Branch: https://github.com/IFRCGo/montandon-notebooks/tree/monty-github-tickets-tracker
- Tracker: https://github.com/IFRCGo/montandon-notebooks/blob/monty-github-tickets-tracker/tracking/montandon-github-tickets-tracker.md
- Tracker commit: `5a4bda7`
- This handover: https://github.com/IFRCGo/montandon-notebooks/blob/monty-github-tickets-tracker/handover/montandon-tickets-tracker.md

Pull requests: none open.

Tracked tickets:
- GO#2661: https://github.com/IFRCGo/go-web-app/issues/2661
- GO#2662: https://github.com/IFRCGo/go-web-app/issues/2662
- MSE Discussion #210: https://github.com/IFRCGo/monty-stac-extension/discussions/210
- MSE#177: https://github.com/IFRCGo/monty-stac-extension/issues/177
- MSE#176: https://github.com/IFRCGo/monty-stac-extension/issues/176
- MSE#249: https://github.com/IFRCGo/monty-stac-extension/issues/249
- MSE#248: https://github.com/IFRCGo/monty-stac-extension/issues/248
- EOAPI#2: https://github.com/IFRCGo/monty-eoapi/issues/2
