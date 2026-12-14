"""Non-blocking static-site audit. Run after assembling the Pages artifact."""
import sys
import os
import re
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

root = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
if not root.is_dir():
    raise SystemExit(f"Missing build directory: {root}")
BASE = "/slepzof-portfolio/"
files = [p for p in root.rglob("*") if p.is_file()]
groups = defaultdict(int)
for p in files:
    groups[p.suffix.lower() or "(none)"] += p.stat().st_size

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.ids = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.ids.add(a["id"])
        for key in ("href", "src", "data-src", "poster"):
            if a.get(key):
                self.links.append((tag, a[key]))
        for value in (a.get("srcset") or "").split(","):
            if value.strip():
                self.links.append((tag, value.strip().split()[0]))
    handle_startendtag = handle_starttag

pages = {}
for p in root.rglob("*.html"):
    parser = Links()
    parser.feed(p.read_text(encoding="utf-8"))
    pages[p.resolve()] = parser

missing = set()
for page, parser in pages.items():
    for tag, url in parser.links:
        try:
            u = urlsplit(url)
        except ValueError:
            continue
        if u.scheme or u.netloc:
            continue
        path = unquote(u.path)
        if path.startswith(BASE):
            target = root / path[len(BASE):]
        elif path.startswith("/"):
            continue  # host-root paths are outside this project Pages artifact
        else:
            target = page.parent / path if path else page
        target = target.resolve()
        if not target.is_relative_to(root):
            continue
        if target.is_dir() or path.endswith("/"):
            target = target / "index.html"
        if not target.is_file():
            missing.add((str(page.relative_to(root)), url))
        elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
            missing.add((str(page.relative_to(root)), url + " (fragment)"))

lines = [
    "## Static artifact audit",
    "",
    f"- Files: {len(files)}; HTML pages: {len(pages)}",
    f"- Total size: {sum(groups.values()) / 1048576:.2f} MiB",
    f"- Unresolved static HTML references: {len(missing)}",
    "",
    "### Size by file type",
    "| Extension | MiB |",
    "|---|---:|",
]
lines += [f"| {ext} | {size / 1048576:.2f} |" for ext, size in sorted(groups.items(), key=lambda x: -x[1])]
lines += ["", "### Largest 25 files", "| File | KiB |", "|---|---:|"]
lines += [f"| `{p.relative_to(root)}` | {p.stat().st_size / 1024:.0f} |" for p in sorted(files, key=lambda p: -p.stat().st_size)[:25]]
lines += ["", "### Unresolved static references (review, not a deploy gate)"]
lines += [f"- `{page}`: `{url}`" for page, url in sorted(missing)] or ["- None found."]
lines += ["", "Scope: static HTML only; dynamically generated JS/CSS references, network requests, runtime behavior and Core Web Vitals require a separate audit."]
report = "\n".join(lines) + "\n"
print(report)
if os.environ.get("GITHUB_STEP_SUMMARY"):
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
        f.write(report)
