#!/usr/bin/env python3
"""Check the static pages, archive redirects, navigation and served assets."""

import argparse
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ALIASES = {
    "/waves/": "/research/",
    "/network/": "/about/",
    "/evidence/": "/proof-bank/",
    "/receipts/": "/proof-bank/",
    "/ts-os/": "/projects/ts-core/",
}
REQUIRED = {
    "/", "/projects/", "/research/", "/publications/", "/lab/", "/about/",
    "/contact/", "/archive/", "/proof-bank/", "/lineage/", "/enthusia/",
    "/docs/", "/blog/", "/latest/", "/roadmap/", "/run-ts-reasoner/",
} | {
    f"/work/{slug}/" for slug in [
        "prime", "thinking-system", "adaptive-state", "enthusia", "swarm",
        "photo-registry", "boggersos", "database", "remote",
    ]
} | ALIASES.keys()


class Document(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.h1 = 0
        self.title = False
        self.canonical = None
        self.description = False
        self.refresh = None
        self.ids = set()
        self.links = []
        self.assets = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if values.get("id"):
            self.ids.add(values["id"])
        if tag == "h1":
            self.h1 += 1
        if tag == "title":
            self.title = True
        if tag == "a" and values.get("href"):
            self.links.append(values["href"])
        if tag in {"script", "video", "source", "img"}:
            self.assets.extend(values[key] for key in ("src", "poster") if values.get(key))
            if values.get("srcset"):
                self.assets.extend(candidate.split()[0] for candidate in values["srcset"].split(",") if candidate.strip())
        if tag == "link" and values.get("href"):
            if values.get("rel") == "canonical":
                self.canonical = values["href"]
            if values.get("rel") in {"preload", "stylesheet", "icon", "shortcut icon", "manifest"}:
                self.assets.append(values["href"])
        if tag == "meta":
            if values.get("name") == "description":
                self.description = bool(values.get("content"))
            if values.get("http-equiv", "").lower() == "refresh":
                rule = re.fullmatch(r"0;\s*url=(.+)", values.get("content", ""), flags=re.I)
                self.refresh = rule.group(1) if rule else ""


def route_for(root, file):
    relative = file.relative_to(root).as_posix()
    return "/" + relative.removesuffix("index.html")


def file_for(root, route):
    location = root / route.strip("/")
    return location / "index.html" if location.is_dir() or not Path(route).suffix else location


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", nargs="?", type=Path, default=Path("out"))
    parser.add_argument("prefix", nargs="?", default="")
    parser.add_argument("--baseline", type=Path)
    args = parser.parse_args()
    root, prefix = args.root.resolve(), args.prefix.rstrip("/")
    docs = {file: Document(file) for file in root.rglob("*.html")}
    errors = []
    checked = {"links": 0, "assets": 0, "aliases": 0}
    required = set(REQUIRED)
    if args.baseline:
        required.update(route_for(args.baseline, file) for file in args.baseline.rglob("index.html"))

    for route in sorted(required):
        if file_for(root, route) not in docs:
            errors.append(f"Missing route {route}")

    for file, doc in docs.items():
        route = route_for(root, file)
        if route in ALIASES:
            target = ALIASES[route]
            if doc.refresh != prefix + target or file_for(root, target) not in docs:
                errors.append(f"{route}: expected redirect to {prefix}{target}, got {doc.refresh}")
            else:
                checked["aliases"] += 1
        elif route not in {"/404.html", "/404/"}:
            if doc.h1 != 1:
                errors.append(f"{route}: expected one h1, got {doc.h1}")
            if not (doc.title and doc.description and doc.canonical):
                errors.append(f"{route}: missing title, description or canonical")

        for kind, urls in (("links", doc.links), ("assets", doc.assets)):
            for url in urls:
                if url.startswith(("data:", "blob:")):
                    continue
                parsed = urlsplit(urljoin(prefix + route, url))
                if parsed.scheme or parsed.netloc:
                    continue
                if prefix and not parsed.path.startswith(prefix + "/"):
                    errors.append(f"{route}: {kind} escape the base path: {url}")
                    continue
                target = file_for(root, unquote(parsed.path.removeprefix(prefix)))
                checked[kind] += 1
                if not target.is_file():
                    errors.append(f"{route}: missing {kind[:-1]} {url}")
                elif parsed.fragment and target in docs and unquote(parsed.fragment) not in docs[target].ids:
                    errors.append(f"{route}: missing fragment {url}")

    sitemap = root / "sitemap.xml"
    if not sitemap.is_file():
        errors.append("Missing sitemap")
    else:
        for loc in ET.parse(sitemap).iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
            route = urlsplit(loc.text).path
            if not file_for(root, route).is_file():
                errors.append(f"Sitemap route missing: {route}")

    print(json.dumps({"pages": len(docs), **checked, "errors": errors}, indent=2))
    return bool(errors)


if __name__ == "__main__":
    raise SystemExit(main())
