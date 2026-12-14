#!/usr/bin/env python3
"""Check internal links in the built site.

Usage: python3 scripts/check_links.py build

Finds every href and src in the generated HTML files and checks that
internal targets exist. External links are skipped, so the check is fast
and does not fail because another website is down. Exits with 1 if any
internal link is broken, so CI fails.
"""
import re
import sys
from pathlib import Path
from urllib.parse import urlparse, unquote

LINK = re.compile(r'(?:href|src)="([^"#?]+)')


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    root = Path(sys.argv[1])
    html_files = list(root.rglob("*.html"))
    if not html_files:
        print(f"No HTML files found in {root}. Run the build first.")
        return 2

    # Find the base URL prefix (for example /orbitly-docs/) from the stylesheet path.
    home = (root / "index.html").read_text(encoding="utf-8", errors="ignore")
    match = re.search(r'href="(/[^"]*?)assets/css/', home)
    base = match.group(1) if match else "/"

    failed = 0
    for page in html_files:
        text = page.read_text(encoding="utf-8", errors="ignore")
        for link in set(LINK.findall(text)):
            url = urlparse(link)
            if url.scheme or link.startswith("//") or link.startswith("data:"):
                continue  # external or inline
            path = unquote(url.path)
            if path.startswith("/"):
                if not path.startswith(base):
                    continue
                target = root / path[len(base):]
            else:
                target = page.parent / path
            candidates = [target, target / "index.html", target.with_suffix(".html")]
            if not any(c.exists() for c in candidates):
                print(f"{page.relative_to(root)}: broken link -> {link}")
                failed += 1

    print(f"Checked {len(html_files)} pages. Broken internal links: {failed}.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
