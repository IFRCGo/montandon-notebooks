from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path


LAUNCH_SCRIPT = Path(__file__).with_name("notebook_launch.js").read_text(encoding="utf-8")


def inject_button(
    content: str, binder_url: str, binder_repo: str, binder_ref: str, notebooks: dict[str, str]
) -> tuple[str, bool]:
    """Install on all entry pages so client-side navigation also gets the launcher."""
    if "</body>" not in content:
        return content, False
    script = (
        '<script data-cookbook-launch="true" '
        f'data-notebooks="{html.escape(json.dumps(notebooks), quote=True)}" '
        f'data-binder="{html.escape(binder_url.rstrip("/"), quote=True)}" '
        f'data-repo="{html.escape(binder_repo, quote=True)}" '
        f'data-ref="{html.escape(binder_ref, quote=True)}">'
        f'{LAUNCH_SCRIPT}</script>'
    )
    existing = re.compile(r'<script data-cookbook-launch="true".*?</script>', re.DOTALL)
    if existing.search(content):
        updated = existing.sub(lambda _: script, content, count=1)
    else:
        updated = content.replace("</body>", script + "</body>", 1)
    return updated, updated != content


def iter_index_files(build_dir: Path) -> list[Path]:
    return sorted(build_dir.glob("**/index.html"))


def main() -> int:
    parser = argparse.ArgumentParser(description="Add Colab and Binder shortcuts to the MyST launch menu")
    parser.add_argument("--build-dir", required=True, help="Path to built HTML directory, e.g. book/_build/html")
    parser.add_argument("--binder-url", required=True, help="BinderHub base URL, e.g. https://mybinder.org")
    parser.add_argument("--binder-repo", required=True, help="GitHub repo in owner/name format")
    parser.add_argument("--binder-ref", default="main", help="Git ref/branch for Binder")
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

    for html_file in iter_index_files(build_dir):
        scanned_files += 1
        original = html_file.read_text(encoding="utf-8")
        updated, changed = inject_button(
            original,
            binder_url=args.binder_url,
            binder_repo=args.binder_repo,
            binder_ref=args.binder_ref,
            notebooks=notebooks,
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
