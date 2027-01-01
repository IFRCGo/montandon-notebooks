"""Link each built notebook page to Google Colab.

Adds scripts/notebook_launch.js to every built index.html. In the browser the
script puts an "Open in Colab" rocket button in each notebook page header and
points the top-bar "Open in Colab" action at that page's notebook. It also shows
MyST's power button on the recipes in LITE_NOTEBOOKS, whose code runs on the page.
"""

from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path


LAUNCH_SCRIPT = Path(__file__).with_name("notebook_launch.js").read_text(encoding="utf-8")

# Recipes whose code runs on the page. Only these show MyST's power button.
# Listed as Recipes 1 to 9 in order: the number at the start of a file name is not the recipe number.
LITE_NOTEBOOKS = [
    "01_Getting_Started_Montandon_STAC_API.ipynb",
    "08_Queryables_Deep_Dive.ipynb",
    "02_Montandon_data_analysis.ipynb",
    "03_Time_Series_Analysis.ipynb",
    "09_EMDAT_Impact_Analysis.ipynb",
    "04_Recent_Cyclone_Tracking.ipynb",
    "05_Earthquakes_visualization.ipynb",
    "06_Snow_Cold_Wave_Impact_Analysis.ipynb",
    "07_cascading_impacts_analysis.ipynb",
]

# Goes into <head> so that it applies from the first paint. It cannot live in
# book/_static/custom.css, which MyST does not load. It hides the run toolbar
# (except where notebook_launch.js allows it) and MyST's two launch buttons, which
# lead nowhere on this site, and makes error output readable in both themes.
HEAD_STYLE = """<style data-cookbook-runner="true">
  html:not([data-cookbook-lite]) .myst-jp-nb-toolbar, .myst-jp-btn-launch { display: none !important; }
  button.myst-fm-launch-button { visibility: hidden; }
  .jp-OutputArea-output[data-mime-type="application/vnd.jupyter.stderr"] pre,
  .jp-OutputArea-output[data-mime-type="application/vnd.jupyter.stderr"] pre * {
    color: #1a1a1a !important; background-color: transparent !important;
    white-space: pre-wrap !important; overflow-wrap: anywhere;
  }
</style>"""


def inject_launcher(
    content: str, repo: str, ref: str, notebooks: dict[str, str], lite_pages: list[str]
) -> tuple[str, bool]:
    """Install on all entry pages so client-side navigation also gets the launcher."""
    if "</head>" not in content or "</body>" not in content:
        return content, False
    script = (
        '<script data-cookbook-launch="true" '
        f'data-notebooks="{html.escape(json.dumps(notebooks), quote=True)}" '
        f'data-lite="{html.escape(json.dumps(lite_pages), quote=True)}" '
        f'data-repo="{html.escape(repo, quote=True)}" '
        f'data-ref="{html.escape(ref, quote=True)}">'
        f'{LAUNCH_SCRIPT}</script>'
    )
    updated = content
    for block, pattern, end in (
        (HEAD_STYLE, r'<style data-cookbook-runner="true">.*?</style>', "</head>"),
        (script, r'<script data-cookbook-launch="true".*?</script>', "</body>"),
    ):
        existing = re.compile(pattern, re.DOTALL)
        if existing.search(updated):
            updated = existing.sub(lambda _: block, updated, count=1)
        else:
            updated = updated.replace(end, block + end, 1)
    return updated, updated != content


def iter_index_files(build_dir: Path) -> list[Path]:
    return sorted(build_dir.glob("**/index.html"))


def main() -> int:
    parser = argparse.ArgumentParser(description="Link each notebook page to Google Colab")
    parser.add_argument("--build-dir", required=True, help="Path to built HTML directory, e.g. book/_build/html")
    parser.add_argument("--repo", required=True, help="GitHub repo in owner/name format")
    parser.add_argument("--ref", default="main", help="Git ref/branch that Colab opens")
    parser.add_argument("--dry-run", action="store_true", help="Report files that would change without writing")
    args = parser.parse_args()

    build_dir = Path(args.build_dir)
    if not build_dir.exists():
        raise SystemExit(f"Build directory not found: {build_dir}")

    updated_files = 0
    scanned_files = 0

    # MyST stores the original notebook path alongside each rendered page.
    notebooks = {}
    for page in build_dir.glob("*.json"):
        if not (build_dir / page.stem / "index.html").is_file():
            continue
        metadata = json.loads(page.read_text(encoding="utf-8"))
        location = metadata.get("location", "").lstrip("/")
        if re.fullmatch(r"notebooks/[A-Za-z0-9_.-]+[.]ipynb", location):
            notebooks[page.stem] = "/book/" + location

    pages = {location.rsplit("/", 1)[1]: slug for slug, location in notebooks.items()}
    missing = [name for name in LITE_NOTEBOOKS if name not in pages]
    if missing:
        raise SystemExit(
            f"No built page for {', '.join(missing)}. "
            "Check LITE_NOTEBOOKS in scripts/link_colab.py against the toc in book/myst.yml."
        )
    lite_pages = [pages[name] for name in LITE_NOTEBOOKS]

    for html_file in iter_index_files(build_dir):
        scanned_files += 1
        original = html_file.read_text(encoding="utf-8")
        updated, changed = inject_launcher(
            original, repo=args.repo, ref=args.ref, notebooks=notebooks, lite_pages=lite_pages
        )

        if not changed:
            continue

        updated_files += 1
        if not args.dry_run:
            html_file.write_text(updated, encoding="utf-8")

    mode = "DRY RUN" if args.dry_run else "WRITE"
    print(f"[{mode}] scanned={scanned_files} updated={updated_files}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
