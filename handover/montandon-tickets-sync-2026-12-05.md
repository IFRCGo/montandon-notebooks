# Handover: tracking the Montandon GitHub tickets

Written 2026-12-05 from a Claude Code cloud session that ran 2026-12-01 to 2026-12-05. Ticket state was last read on 2026-12-05.

> **Companion file.** A second session pushed [`montandon-tickets-tracker.md`](montandon-tickets-tracker.md) to this branch the same day (commit `8434ed2`). That file covers the `go-web-app` side. It read #2661 and #2662 through a public web fetch, which this session could not do, and it summarises both tickets. This file covers what that one lacks: the ticket activity from 2026-12-01 to 2026-12-03 on #176, #249 and discussion #210. Where the two disagree on whether `go-web-app` was read, the companion is right. This session's `gh api` calls to that repo were refused, and I did not verify the companion's summary of the two issues.

## Goal

The user asked Claude to keep track of a set of Montandon GitHub tickets and their associated tickets, because they will add analysis and comments to them over time. They asked for a markdown file, and asked whether it would be available in other chats for this cloud environment.

Tickets named by the user. Two they marked "very important" (go-web-app #2661, discussion #210):

- go-web-app #2661: redesign of Montandon Notebooks / GO landing page (very important)
- monty-stac-extension discussion #210: generative AI in Montandon (very important)
- go-web-app #2662: how Montandon notebooks are offered
- monty-stac-extension #177: cookbook design and GO landing page
- monty-eoapi #2: notebooks epic and supporting tickets
- monty-stac-extension #176: continuing discussion on PDC data
- monty-stac-extension #249: Montandon schema and versioning

## What was done

1. Read the tickets and their comment threads with `gh api`. Also read the linked tickets that were reachable: #248, #232, #227, #72, #110, pystac-monty #300, #304, #307, monty-eoapi #8, montandon-etl #425, #478, #479.
2. Wrote a tracker, `tracking/montandon-github-tickets-tracker.md`, grouped into four themes: A notebooks and GO landing page, B PDC discrepancy, C schema and versioning, D generative AI. It has a log for the user's own analysis and comments.
3. Saved a short reference note to the user's Claude memory with the seven ticket links and the user's priority labels. It holds links only, not ticket state.
4. Committed the tracker to a new branch `monty-github-tickets-tracker` in this repo, created from `main`, and pushed it. No pull request was opened.
5. Wrote this handover (this file) to the same branch.
6. Checked the `claude/adoring-carson-4jqdl6` branch in all five session repos. None has a commit ahead of its base branch and none has uncommitted changes, so nothing needed pushing.

## Decisions made and why

Decisions for this tracking work:

- **Where the tracker lives:** the user chose this repo and the branch name `monty-github-tickets-tracker`. It sits in its own `tracking/` folder so it stays out of the `book/` content.
- **Visibility:** this repo is public. The tracker only summarises public tickets and its log was empty when committed. The user was told that anything they add to the log later will also be public.
- **No pull request:** none was asked for, so `main` is untouched.
- **Durability:** the container is ephemeral and a new chat does not see its files. The branch is the durable copy. Memory carries only the ticket list.
- **go-web-app not read:** attaching `IFRCGo/go-web-app` with credentials was denied twice by the auto-mode permission check, and the user's later environment change did not apply to the running session. The entries for #2661 and #2662 in the tracker are therefore second-hand, rebuilt from what #177 and monty-eoapi #2 say about them. The tracker says so.
- **Empty claude branches not pushed:** pushing branches with no commits would only create meaningless branches on public repos.

Decisions recorded in the tickets (made by the project, not by this session):

- **PDC items:** observed hazards only for now, warnings skipped (temporary rule, emmanuelmathot, monty-stac-extension #232 and pystac-monty #307), pending discussion #110.
- **PDC societal events:** on 2026-12-02 arnauroviramuntada proposed including `CIVILUNREST`, `POLITICALCONFLICT`, `ACTIVESHOOTER` and `TERRORISM`, mapped to the existing Societal (`SO`) codes. Users filter them with the `SO` prefix. `BIOMEDICAL` is added now. A "Scope" section goes in the Monty Model page, in one PR reviewed by emmanuelmathot. subinasr agreed the same day. The four types enter the extraction once that is recorded.
- **PDC 2023 gap explained (2026-12-03):** PDC has 37,890 hazards in 2023. The 15 fetched types total 30,970, matching the ETL run. The remaining PDC points moved to monty-stac-extension #257.
- **Versioning:** #249 stays the umbrella. The data release version moved to #248. On 2026-12-02 emmanuelmathot proposed a new **Monty version** (SemVer) for the ontology and taxonomy as a whole, shown on the API catalog and collections through the STAC `version` extension. Items keep `processing:version`. This is a proposal, not yet agreed.
- **Generative AI (#210):** the direction is broadly supported. The firm line is that no model generates data. Disclosed, advisory review models are allowed, accountability sits with the PR author, and tickets and PRs should start with a `tl;dr`.

## Current status

- Tracker and this handover are on branch `monty-github-tickets-tracker`. They are not merged to `main`.
- **The tracker is stale.** It was synced on 2026-12-01. Changes since then, summarised under "What was done" and "Decisions" above:
  - monty-stac-extension #176: 3 new comments (2026-12-02, 2026-12-03)
  - #249: 2 new comments (wrynearson 2026-12-01, emmanuelmathot 2026-12-02)
  - discussion #210: 1 new reply (wrynearson, 2026-12-01)
  - #177, #248 and monty-eoapi #2: no change
- go-web-app #2661 and #2662 were unreadable through `gh api` from this session. The companion handover summarises both from a public web fetch (logged-out view, no comments visible). That summary is unverified here, and the tracker file still shows them as "not synced".
- The user's memory note lists the seven tickets. It may not have propagated yet to every later chat.

## Open questions

- PDC scope: who records the final decision, and when does the "Scope" section land in the Monty Model page? Is IDMC conflict displacement to be decided the same way?
- Versioning: is the proposed Monty version accepted? Which revision-history option (A keep latest, B keep earlier versions, C keep some) applies to revised events (#248)?
- Which `pystac-monty` version runs in production? The ETL `develop` branch pins 0.4.0 (asked in #249 on 2026-12-01).
- Are the PDC hazard types with no 2025 code (eight types) to be recovered (pystac-monty #304)?
- What do go-web-app #2661 and #2662 actually say now? The tracker's entries are unverified.
- Does the user want to keep the log of their own analysis public in this repo, or move it somewhere private?

## Next steps

1. Get `go-web-app` into a session that can read it through the API. Either start a new chat in the environment where it is now configured, or add a permission rule for `mcp__claude-code-remote__add_repo` and retry. Then read #2661 and #2662, check for comments only visible when signed in, and replace the second-hand entries. The companion handover has the web-fetch summary to compare against.
2. Re-sync the tracker. Say "sync the Montandon tracker". It should add the 2026-12-02 and 2026-12-03 developments above, the new tickets #251, #257 and #243 (referenced in comments, not read here), and push to the same branch.
3. Add the user's own analysis and comments to the log table in the tracker as they write them.
4. Decide whether to open a pull request for the tracker, or keep it on the branch.
5. Optionally, record the tracked-ticket state somewhere private if the log will hold sensitive analysis.

## Links

Tickets (state read 2026-12-05):

- go-web-app #2661: https://github.com/IFRCGo/go-web-app/issues/2661 (not read)
- go-web-app #2662: https://github.com/IFRCGo/go-web-app/issues/2662 (not read)
- monty-stac-extension #176: https://github.com/IFRCGo/monty-stac-extension/issues/176
- monty-stac-extension #177: https://github.com/IFRCGo/monty-stac-extension/issues/177
- monty-stac-extension #248: https://github.com/IFRCGo/monty-stac-extension/issues/248
- monty-stac-extension #249: https://github.com/IFRCGo/monty-stac-extension/issues/249
- monty-stac-extension discussion #210: https://github.com/IFRCGo/monty-stac-extension/discussions/210
- monty-stac-extension discussion #110: https://github.com/IFRCGo/monty-stac-extension/discussions/110
- monty-stac-extension #232: https://github.com/IFRCGo/monty-stac-extension/issues/232
- monty-stac-extension #257: https://github.com/IFRCGo/monty-stac-extension/issues/257
- monty-eoapi #2: https://github.com/IFRCGo/monty-eoapi/issues/2
- pystac-monty #300: https://github.com/IFRCGo/pystac-monty/issues/300
- pystac-monty #304: https://github.com/IFRCGo/pystac-monty/issues/304
- pystac-monty #307: https://github.com/IFRCGo/pystac-monty/pull/307

Branches and files:

- Branch `monty-github-tickets-tracker` in IFRCGo/montandon-notebooks: https://github.com/IFRCGo/montandon-notebooks/tree/monty-github-tickets-tracker
- Tracker: `tracking/montandon-github-tickets-tracker.md` on that branch
- This handover: `handover/montandon-tickets-sync-2026-12-05.md` on that branch
- Companion handover from a second session: `handover/montandon-tickets-tracker.md` on that branch (commit `8434ed2`)
- Branches `claude/adoring-carson-4jqdl6` in pystac-monty, monty-stac-extension, montandon-etl, monty-eoapi, montandon-notebooks: local only, no commits ahead of base, nothing to push
