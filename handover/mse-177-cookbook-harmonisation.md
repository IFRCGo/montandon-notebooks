# Handover: MSE#177, what the issue asks of the cookbook

Written 2026-12-05. Covers one chat session (started 2026-11-26), in which the user asked for an explanation of IFRCGo/monty-stac-extension#177 and of what it expects from them.

Shorthand: `MSE` = IFRCGo/monty-stac-extension, `GO` = IFRCGo/go-web-app.

> This repository is public. This file holds only information that is already public in the tickets and in this repo.

## Goal

Understand [MSE#177](https://github.com/IFRCGo/monty-stac-extension/issues/177), "Harmonise Montandon IFRC landing pages, documentation and user access": what Arnau (arnauroviramuntada) says in his comments, and what is expected of the user, arunissun, one of the four assignees and the maintainer of this cookbook.

## What was done

1. Read the issue body and its three comments of 2026-11-17 through the GitHub API.
2. Confirmed the user's GitHub login is `arunissun`, which is on the assignee list (with arnauroviramuntada, mariam-yu and tovari). The issue's last action item names the user directly: "Agree on necessary improvements and implementation responsibilities with Mariam and Arun."
3. Read `book/intro.md` and `book/getting-started.md` in this repo at commit `c856a16` (`main`), and mapped Arnau's criteria onto them, section by section. The notebooks themselves were not opened.
4. Gave the user a written explanation (summarised below). No files were changed in that part of the chat.
5. On 2026-12-05, re-read the issue before writing this handover. A fourth comment had been added on 2026-12-01 (see Current status).
6. Wrote this handover and pushed it to the `monty-github-tickets-tracker` branch, alongside the existing tracker and its handover.

### Arnau's three comments, in short

- **Comment 1:** make the cookbook a recipe-only resource. The introduction, data context, access and token guidance and resource links move to the GO Montandon landing page, written for National Societies. The overview video stays on GO. His criteria:
  - The cookbook opens with a short purpose statement, a link to GO and the recipe index.
  - Project descriptions, source lists and token-generation steps leave the cookbook.
  - Every recipe stays usable when opened directly.
  - Extended technical reference is linked, not copied.
  - Existing recipe URLs and shared anchors keep working.
  - GO and the cookbook link to each other.
- **Comment 2:** a screenshot of a section of the cookbook home page that should move to GO. The image could not be viewed in the session. From comment 1, it is most likely the "What Is Montandon?" section.
- **Comment 3:** the proposed set of resources, with a request to tovari to confirm it:

| Resource | Role |
|---|---|
| [montandondata.org](https://montandondata.org/) | Public site for the wider initiative: partners, funders, governance, use cases |
| [GO landing page](https://go.ifrc.org/montandon-landing) | Entry point for National Societies: value, video, data context, account and token guidance, support |
| [Montandon Data Cookbook](https://ifrcgo.org/montandon-notebooks/) | For analysts: recipe index, notebooks, essential setup, a minimal intro pointing to GO |
| [Technical documentation](https://ifrcgo.org/monty-stac-extension/) | Shared reference: data model, taxonomies, correlation, source mappings, API |

### How the criteria map onto this repo

| File and section | Proposed action |
|---|---|
| `book/intro.md`, "About This Cookbook" | Keep, shortened into the purpose statement |
| `book/intro.md`, new | Add a link to the GO landing page near the top |
| `book/intro.md`, "What Is Montandon?" (with the Event, Hazard and Impact table) | Move to GO or the technical docs. Keep a one-line stub with the same heading that points to GO (see Decisions) |
| `book/intro.md`, "Cookbook at a Glance" | Keep; this is the recipe index |
| `book/intro.md`, "Quick Start" | Keep the run instructions; point the token step to GO |
| `book/intro.md`, "Data Sources" | Move out (source lists are to be consolidated outside the cookbook) |
| `book/intro.md`, "Support & Resources" | Mostly move to GO; keep the link back to GO and to the technical docs |
| `book/getting-started.md`, Binder and Colab table, local setup, environment variables, troubleshooting | Keep; this is execution guidance |
| `book/getting-started.md`, "How to Get Your Token" | Replace with a link to the token guidance on GO |
| `book/getting-started.md`, "401 Unauthorized" troubleshooting | Point to the GO token guidance |
| `book/notebooks/*.ipynb` | Check each opens with enough context to run on its own. Link to the technical docs instead of repeating data-model text. Do not rename notebook files |

## Decisions made and why

- **No cookbook changes yet.** In the original chat, comment 3 was still a proposal waiting on tovari's confirmation, so deleting content early risked rework.
- **Keep a stub for the `#what-is-montandon` anchor.** The issue body itself links to `https://ifrcgo.org/montandon-notebooks/#what-is-montandon`. Removing the heading would break that link, against Arnau's "anchors stay usable" criterion.
- **Do not rename notebook files.** Their names make up the recipe URLs, which must keep working.
- **The GO page edits are not the cookbook maintainer's job by default.** GO is a separate codebase. The removed text should be handed over so it lands on GO rather than being lost, and the issue should say who adds it there.
- **No `claude/...` branches were pushed.** The `claude/trusting-hopper-agqghd` branch in each of the five cloned repos (montandon-etl, montandon-notebooks, monty-eoapi, monty-stac-extension, pystac-monty) already matches its remote branch, with no local commits, so there was nothing to push.

## Current status

- MSE#177 is open, with 4 comments. The fourth, on 2026-12-01 by arnauroviramuntada ([comment](https://github.com/IFRCGo/monty-stac-extension/issues/177#issuecomment-7303000523)), splits the GO side into two GO tickets and cc's mariam-yu, arunissun and tovari:
  - [GO#2661](https://github.com/IFRCGo/go-web-app/issues/2661): redesign of the GO landing page as the National Society entry point, **plus the cookbook revision**. Introduction, data sources, support and token steps live on GO and the cookbook links to them.
  - [GO#2662](https://github.com/IFRCGo/go-web-app/issues/2662): a decision on how the notebooks (this cookbook and DevSeed's use-case notebooks) are offered from GO, for example plain links or a GO address.
  - Neither changes anything about tokens or login.
  - MSE#177 stays the umbrella for keeping all Montandon resources consistent, including montandondata.org and the technical docs.
- The cookbook work described above is therefore now tracked under GO#2661, with MSE#177 as the umbrella.
- No reply from the user has been posted on MSE#177 as part of this session.
- `main` of this repo is unchanged at `c856a16`. No pull request exists for the cookbook revision.

## Open questions

- Has tovari confirmed the proposed set of resources? No confirmation was visible on MSE#177 as of 2026-12-05. It may sit on GO#2661 instead, which this session could not read with the API.
- Who adds the moved content to the GO landing page: mariam-yu, the GO team, or someone else?
- Where does the source list go: the GO page or the technical docs (`sources/` in MSE)?
- Does the short "Quick Start" stay on the cookbook home page, or does it all move to `getting-started.md`?
- What exactly does the screenshot in comment 2 show? It was assumed to be "What Is Montandon?".
- Do any notebooks, especially Recipe 1 and the Queryables Deep Dive, repeat intro or token text that should be linked instead? They were not checked.

## Next steps

1. Reply on MSE#177 (or GO#2661) to agree the split and to settle who edits the GO page.
2. Once agreed, make the cookbook changes on a branch from `main`, following the mapping table above. Open a pull request linked to GO#2661 and MSE#177.
3. Review each notebook for intro, token and data-model text that should become links.
4. Hand the removed text (intro, Event, Hazard and Impact table, data sources, token steps, support links) to whoever builds the GO page.
5. After both sides are live, check that the cookbook links to GO, GO links to the cookbook, and old recipe URLs and the `#what-is-montandon` anchor still resolve.
6. Update `tracking/montandon-github-tickets-tracker.md` with the outcome.

## Links

- Issue: [IFRCGo/monty-stac-extension#177](https://github.com/IFRCGo/monty-stac-extension/issues/177)
- Related GO tickets: [IFRCGo/go-web-app#2661](https://github.com/IFRCGo/go-web-app/issues/2661), [IFRCGo/go-web-app#2662](https://github.com/IFRCGo/go-web-app/issues/2662)
- Earlier epic: [IFRCGo/monty-eoapi#2](https://github.com/IFRCGo/monty-eoapi/issues/2)
- Files reviewed: [`book/intro.md`](https://github.com/IFRCGo/montandon-notebooks/blob/c856a164c587f2f389d83677a23e35f4f3942afc/book/intro.md), [`book/getting-started.md`](https://github.com/IFRCGo/montandon-notebooks/blob/c856a164c587f2f389d83677a23e35f4f3942afc/book/getting-started.md)
- Branch with this handover and the tracker: [`monty-github-tickets-tracker`](https://github.com/IFRCGo/montandon-notebooks/tree/monty-github-tickets-tracker)
- Related files on that branch: [`tracking/montandon-github-tickets-tracker.md`](https://github.com/IFRCGo/montandon-notebooks/blob/monty-github-tickets-tracker/tracking/montandon-github-tickets-tracker.md), [`handover/montandon-tickets-tracker.md`](https://github.com/IFRCGo/montandon-notebooks/blob/monty-github-tickets-tracker/handover/montandon-tickets-tracker.md)
- Session branches (no work of their own): `claude/trusting-hopper-agqghd` in IFRCGo/montandon-notebooks, IFRCGo/monty-stac-extension, IFRCGo/pystac-monty, IFRCGo/montandon-etl and IFRCGo/monty-eoapi
- Pull requests: none
