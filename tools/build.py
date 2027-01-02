"""Build the site's pages from the lists in _src/.

    python3 tools/build.py          write the pages
    python3 tools/build.py check    before a commit: are they up to date, and is every picture and page there?

_src/games.json, more.json and books.json hold the cards, and _src/pages/ the words around them.
This writes the pages at the top of the repo, data.js (for the search and the shuffle) and bar.js (the slim bar
that the games' own pages load). trailers.html is made by Trailerwright, which uses _src/nav.html too.
"""
import html, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, SITE = ROOT / "_src", "https://2600.retroverse.studio/"
load = lambda f: json.loads((SRC / f).read_text(encoding="utf-8"))
games, more, books = load("games.json"), load("more.json"), load("books.json")
CATS = ["Adventures", "Arcade", "Build and manage", "Puzzles", "Game of Life", "Hands-on labs", "Fortune Machines", "Keepers", "Your own cartridge"]
NUMBERS = "no one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split()
PAGES = {  # page: its title, and what search engines and shared links say
    "index": ("RetroVerse 2600: games and tools for the Atari 2600", "New games for the Atari 2600 that play in your browser, free tools for making your own, and books about playing and making them."),
    "games": ("Games: RetroVerse 2600", "Every RetroVerse game for the Atari 2600, with a search, and categories from adventures to fortune machines. They play in your browser."),
    "listen": ("Watch and listen: RetroVerse 2600", "A radio station, old films as 2600 pictures, singalong cartridges, songs about the games, and their trailers."),
    "change": ("Change an old cartridge: RetroVerse 2600", "Give an old Atari 2600 game a title screen, play Combat against the computer, or change the colours of one of ours, in your browser."),
    "make": ("Make your own: RetroVerse 2600", "Free tools for making an Atari 2600 game, and for putting a photo, a film or a song on a cartridge."),
    "books": ("Books and guides: RetroVerse 2600", "Beginner's books, strategy guides and hint books for the RetroVerse games, and a book about making a 2600 game with AI."),
}
esc = lambda s, quote=True: html.escape(s, quote).replace("&#x27;", "'")
wrong = []

for g in games:
    for c in g["cats"]:
        if c not in CATS: wrong.append(f'{g["name"]}: no category called {c}')
    if not g["cats"]: wrong.append(f'{g["name"]}: needs a category')
    if g["status"] not in ("now", "early", "soon"): wrong.append(f'{g["name"]}: status is now, early or soon')


def card(c):
    """A card. Switchbox reads the ones on games.html, with their data, to fill its shelves."""
    data = "".join(f' data-{k}="{esc(" ".join(c[k]) if isinstance(c[k], list) else c[k])}"' for k in ("genre", "players", "status", "extras", "tags") if k in c)
    w, h = c.get("size", (640, 424))
    pic = f'\n            <img src="{c["img"]}" width="{w}" height="{h}" alt="" loading="lazy">' if c.get("img") else ""
    soon = " soon" if c.get("soon") or c.get("status") == "soon" else ""
    return f'''          <a class="game{soon}" href="{esc(c["href"])}"{data}>{pic}
            <span class="game-name">{esc(c["name"], False)}</span>
            <span class="game-line">{esc(c["line"], False)}</span>
          </a>'''


def book(b):
    return f'''          <a class="cover" href="{esc(b["href"])}"><img src="{b["img"]}" alt="" loading="lazy"><b>{esc(b["title"], False)}</b><span>{esc(b["game"], False)}</span></a>'''


def pick(g):
    return f'''          <a class="pick" href="{esc(g["href"])}"><img src="{g["img"]}" width="640" height="424" alt=""><span class="pick-name">{esc(g["name"], False)}</span><span class="pick-line">{esc(re.split(r"(?<=[.!?]) ", g["line"])[0], False)}</span></a>'''


make_page = (SRC / "pages" / "make.html").read_text(encoding="utf-8")
tools = []  # the big tool cards are written out on the page; the search reads them from there
for a in re.findall(r'<article class="tool">.*?</article>', make_page, re.S):
    text = lambda p: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", re.search(p, a, re.S)[1]))).strip()
    tools.append({"name": text(r"<h3>(.*?)</h3>"), "line": text(r"</h3>\s*<p>(.*?)</p>"), "href": re.search(r'class="btn" href="([^"]+)"', a)[1], "img": re.search(r'<img src="([^"]+)"', a)[1]})

pools = {
    "games": [g["img"] for g in games if g["status"] != "soon"],
    "listen": [m["img"] for m in more if m["page"] == "listen"],
    "change": [m["img"] for m in more if m["page"] == "change"],
    "make": [m["img"] for m in more if m["page"] == "make"] + [t["img"] for t in tools],
    "books": [b["img"] for b in books if b["shelf"] in ("beginner", "played")],
}
KIND = {"listen": "Watch and listen", "change": "Change an old cartridge", "make": "Make your own", "soon": "Coming soon"}
names, tags = {g["name"] for g in games}, {g["name"]: g["tags"] for g in games}
others = [{"name": m["name"], "line": m["line"], "href": m["href"], "img": m.get("img", ""), "kind": KIND[m["page"]], "tags": m.get("tags", "")} for m in more if m["name"] not in names]
others += [dict(t, kind="Make your own", tags="") for t in tools]
others += [{"name": b["title"], "line": b["game"], "href": b["href"], "img": b["img"], "kind": {"beginner": "Beginner's book", "hint": "Hint book"}.get(b["shelf"], "Strategy guide"), "tags": "book guide read " + tags.get(b["game"], "")} for b in books]
others += load("search.json")


def fill(slot):
    what, *rest = slot.split()
    if what == "cards": return "\n".join(card(c) for c in (games if rest == ["games"] else [m for m in more if m["page"] == rest[0]]))
    if what == "books" and rest[1:] == ["count"]: return str(sum(b["shelf"] in ((rest[0], "played") if rest[0] == "guide" else rest) for b in books))
    if what == "books": return "\n".join(book(b) for b in books if b["shelf"] == rest[0])
    if what == "pics": return f'<span class="door-pic {"covers" if rest[0] == "books" else "four"}" data-pool="{rest[0]}">' + "".join(f'<img src="{p}" alt="">' for p in pools[rest[0]][:4]) + "</span>"
    if what == "picks": return "\n".join(pick(g) for g in games if g["name"] in ("Last Spur", "Wake Diver", "County Seat", "Lot & Block"))
    if what == "games": return str(len(games))
    if what == "reports": n = sum("report" in g["extras"] and "Fortune Machines" not in g["cats"] for g in games); return NUMBERS[n] if n < len(NUMBERS) else str(n)
    raise SystemExit(f"no slot called {slot}")


# Places on the old one-page site, and where they went.
MOVED = {"games": "games.html", "fortune-machines": "games.html#cat=Fortune+Machines", "surprise": "games.html", "listen": "listen.html", "switchbox": "listen.html", "tools": "make.html", "converters": "make.html#converters", "fit": "make.html", "reports": "games.html#reports", "read": "books.html"}
out = {}
nav, footer = (SRC / "nav.html").read_text(encoding="utf-8").strip(), (SRC / "footer.html").read_text(encoding="utf-8").strip()
for name, (title, about) in PAGES.items():
    body = re.sub(r"\{\{([a-z ]+)\}\}", lambda m: fill(m[1]), (SRC / "pages" / f"{name}.html").read_text(encoding="utf-8").strip())
    url = SITE + ("" if name == "index" else f"{name}.html")
    moved = f"\n  <script>(function () {{ var to = {json.dumps(MOVED)}[location.hash.slice(1)]; if (to) location.replace(to); }})();</script>" if name == "index" else ""
    out[f"{name}.html"] = f'''<!DOCTYPE html>
<!-- Made by tools/build.py from _src/. Change it there. -->
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title}</title>
  <meta name="description" content="{esc(about)}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{esc(about)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITE}img/hero.jpg">
  <link rel="canonical" href="{url}">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">{moved}
</head>
<body>
  <div class="stripe" aria-hidden="true"></div>

  {nav.replace(f'href="{name}.html"', f'href="{name}.html" aria-current="page"')}

  {body}

  {footer}
  {'<script src="data.js"></script>' + chr(10) + '  <script src="site.js"></script>' if name in ("index", "games") else ""}
</body>
</html>
'''
J = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
slim = [{k: v for k, v in g.items() if k not in ("genre", "size")} for g in games]
out["data.js"] = "// Made by tools/build.py from _src/.\n" + "".join(f"window.{k} = {J(v)};\n" for k, v in (("RV_GAMES", slim), ("RV_OTHERS", others), ("RV_CATS", CATS), ("RV_POOLS", pools)))
around = [[m["href"], [m["page"]]] for m in more + [dict(t, page="make") for t in tools] + load("bar.json") if m["page"] in ("listen", "change", "make", "worlds") and ".retroverse.studio/" in m["href"]]
out["bar.js"] = "// Made by tools/build.py from _src/bar.js and the lists in _src/.\n" + (SRC / "bar.js").read_text(encoding="utf-8").replace("/*GAMES*/[]", J([[g["href"], g["cats"], *([1] if g["status"] == "soon" else [])] for g in games])).replace("/*OTHERS*/[]", J(around))
out["sitemap.xml"] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{SITE}{p}</loc></url>\n" for p in ["", *(f"{n}.html" for n in PAGES if n != "index"), "trailers.html"]) + "</urlset>\n"

if sys.argv[1:] == ["check"]:
    wrong += [f"{f} is not up to date: run tools/build.py" for f, t in out.items() if not (ROOT / f).exists() or (ROOT / f).read_text(encoding="utf-8") != t]
else:
    for f, t in out.items(): (ROOT / f).write_text(t, encoding="utf-8")
ids = {f: set(re.findall(r'\bid="([^"]+)"', t)) for f, t in out.items() if f.endswith(".html")}
if (ROOT / "trailers.html").exists(): out["trailers.html"] = (ROOT / "trailers.html").read_text(encoding="utf-8"); ids["trailers.html"] = set(re.findall(r'\bid="([^"]+)"', out["trailers.html"]))
if nav.replace('href="listen.html"', 'href="listen.html" aria-current="page"') not in out.get("trailers.html", ""): wrong.append("trailers.html has another menu: run tools/gallery.py in Trailerwright")
for f, t in out.items():
    if not f.endswith(".html"): continue
    for link in re.findall(r'(?:href|src)="([^"]+)"', t):
        path, _, place = html.unescape(link).partition("#")
        if re.match(r"[a-z]+:", path): continue
        target = "index.html" if path in ("", "./") and (path or f == "index.html") else path or f
        if not (ROOT / target).exists(): wrong.append(f"{f}: nothing at {path}")
        elif place and "=" not in place and target in ids and place not in ids[target]: wrong.append(f"{f}: no place #{place} on {target}")
for p in {o["img"] for o in others if o["img"]}:
    if not (ROOT / p).exists(): wrong.append(f"data.js: no picture at {p}")
print("\n".join(dict.fromkeys(wrong)) or f"ok: {len(games)} games, {len(others)} other things, {len(PAGES)} pages")
sys.exit(1 if wrong else 0)
