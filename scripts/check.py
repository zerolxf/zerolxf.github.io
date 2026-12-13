"""Validate a built GitHub Pages site using the Python standard library."""
from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET

class Index(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.entries = []
        self.links = []
        self.in_list = False
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "ol" and attrs.get("id") == "entries":
            self.in_list = True
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
            if self.in_list:
                self.entries.append(attrs["href"])

    def handle_endtag(self, tag):
        if tag == "ol":
            self.in_list = False

root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site")
legacy = {entry.findtext("url") for entry in ET.parse(root / "search.xml").getroot()}
home = Index(root / "index.html")
assert len(legacy) == 63, "Unexpected size of the original blog archive"
assert legacy <= set(home.entries), "Missing blog posts in the knowledge base"
assert len(set(home.entries)) == len(home.entries), "Duplicate URLs"
assert "/blog/" in home.links
for url in home.entries:
    path = unquote(urlsplit(url).path).strip("/")
    assert (root / path / "index.html").is_file(), url
for path in (root / "notes").glob("*/index.html"):
    assert "/notes/" + path.parent.name + "/" in {unquote(u) for u in home.entries}, path
assert "/page/2/" in Index(root / "blog/index.html").links
for n in range(2, 8):
    page = Index(root / f"page/{n}/index.html")
    assert "/blog/" in page.links, n
print(f"Checked {len(home.entries)} entries, including {len(legacy)} original URLs and 7 blog pages.")

series = "/ai-agents/"
assert series in home.links
directory = Index(root / series.strip("/") / "index.html")
articles = {series + path.parent.name + "/" for path in (root / series.strip("/")).glob("*/index.html")}
assert articles and articles == set(directory.entries) and len(articles) == len(directory.entries)
for url in articles:
    page = Index(root / url.strip("/") / "index.html")
    assert series in page.links and articles.intersection(page.links) - {url}, url
    for link in page.links:
        path = urlsplit(link).path
        if path.startswith(series):
            assert path == series or path in articles, link
print(f"Checked {len(articles)} AI articles and their reading links.")
