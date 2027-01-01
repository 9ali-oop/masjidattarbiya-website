"""Build the site's search index: assets/search.json, and assets/drafts/search.json.

The search box (js/main.js) looks things up in a plain file made here, so nothing is
sent anywhere when someone searches. Each entry is one part of a page: its heading
(t), the page it is on (s), where it is (u), the words under it (x) and, for a whole
page, other words people might type for it (k).

Two files, because a page can carry draft wording beside its published wording
(data-drafts, see CLAUDE.md): search.json is the site as everyone sees it, and
drafts/search.json is the site as a preview shows it.

    python scripts/build_search.py           write both files
    python scripts/build_search.py --check   fail if either is out of date

Run it after changing a page's words, an event, a milestone or a lesson; the checks
run it with --check, so a forgotten rebuild fails there and not on the site.
"""
import io, json, os, re, sys
from html.parser import HTMLParser

PAGES_EXTRA = ["portal"]          # linked from every page, though left out of the sitemap
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
SKIP_TAGS = {"script", "style", "nav", "noscript", "svg", "template", "dialog", "form", "figure", "video", "iframe"}
SKIP_CLASSES = {"visually-hidden", "crumbs", "tbc", "hero-actions", "btn-row", "class-share", "notices",
                "prayer-loading", "feed-empty", "section-link", "links-row", "ar", "new-chip"}
# A line set above its heading (a weekly class's day and time): it belongs to the heading after it.
ABOVE = "weekly-when"
# Boxes whose words are a stand-in until the script fills them from a file.
SKIP_IDS = {"madrasah-classes", "prayer-times", "prayer-week", "home-events", "home-talks"}
TEXT_MAX = 420

# Other words for a page: what people call it, and how they spell it.
KEYWORDS = {
    "/": "home masjid mosque attarbiya attarbiyah atarbiya tarbiya tarbiyah nechells birmingham",
    "prayer-times": "salah salat namaz prayer times timetable fajr dhuhr zuhr asr maghrib isha jumuah jummah friday khutbah iqamah jamaat sunrise calendar pdf month",
    "madrasah": "madrasa madrassa furqan children kids classes quran qaidah school evening weekend groups timetable teachers",
    "portal": "register registration enrol enroll sign up join child place waiting list fees portal parent login",
    "events": "events classes lessons talks whats on weekly programme sisters youth conference recordings youtube",
    "graduation-2026": "graduation ceremony photos photographs pictures gallery film video certificates students madrasah",
    "seerah": "seerah sirah sira prophet muhammad life biography tuesday lessons clips quiz ustadh anas",
    "aqeedah": "aqeedah aqidah creed belief sisters women saturday wasitiyyah tahawiyyah",
    "names": "names of allah asma husna sisters women thursday",
    "hifdh": "hifdh hifz tahfiz memorise memorize memorising memorisation quran tajweed sisters women thursday",
    "donate": "donate donation give sadaqah sadaqa charity direct debit monthly support",
    "about": "about trustees charity who we are number",
    "visit": "visit visiting parking wudu entrance sisters brothers opening hours open first time directions inside",
    "history": "history our story garrison lane revesby walk timeline founded",
    "contact": "contact phone number email address whatsapp map directions message find us location",
    "safeguarding": "safeguarding child protection worried concern report policy dbs",
    "privacy": "privacy data cookies photo removal photographs",
}


def norm(text):
    return re.sub(r"\s+", " ", text).strip()


class Page(HTMLParser):
    """Splits <main> into parts at each heading (and each FAQ question), in one state:
    drafts False reads the published wording, True the draft wording."""

    def __init__(self, drafts):
        super().__init__(convert_charrefs=True)
        self.drafts = drafts
        self.stack = []            # (tag, id)
        self.skip_at = None        # stack depth at which a skipped element opened
        self.in_main = False
        self.h1 = ""
        self.lede = ""
        self.parts = []            # {t, id, x}
        self.cur = None
        self.heading = None        # (tag, id) while reading a heading's words
        self.buf = []
        self.in_lede = False
        self.above = False         # reading a line that is set above its heading
        self.held = ""             # that line, until its heading comes
        self.ar = []               # the page's Arabic (titles, names), matched but not shown
        self.ar_at = None

    def _skipped(self, tag, a):
        if tag in SKIP_TAGS:
            return True
        cls = set((a.get("class") or "").split())
        if a.get("id") in SKIP_IDS:
            return True
        if cls & SKIP_CLASSES or a.get("aria-hidden") == "true":
            return True
        d = a.get("data-drafts")
        if d:
            return (d == "hide") if self.drafts else (d == "show")
        return "hidden" in a      # data-from, and anything else written hidden

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "main":
            self.in_main = True
        if tag not in VOID:
            self.stack.append((tag, a.get("id")))
        if not self.in_main or self.skip_at is not None:
            return
        if self.ar_at is None and tag not in VOID and (a.get("lang") == "ar" or "ar" in (a.get("class") or "").split()) \
                and "hidden" not in a and a.get("data-drafts") != ("hide" if self.drafts else "show"):
            self.ar_at = len(self.stack)
        if tag not in VOID and self._skipped(tag, a):
            self.skip_at = len(self.stack)
            return
        if tag in ("h1", "h2", "h3", "summary"):
            anchor = a.get("id") or next((i for t, i in reversed(self.stack[:-1]) if i and t != "main"), None)
            self.heading, self.buf = (tag, anchor), []
        elif tag == "p" and "lede" in (a.get("class") or "").split():
            self.in_lede, self.buf = True, []
        elif tag == "p" and ABOVE in (a.get("class") or "").split():
            self.above, self.buf = True, []
        elif tag in ("p", "li", "dt", "dd", "br", "div", "td", "th") and self.cur is not None and self.heading is None:
            self.cur["x"].append(" ")

    def handle_endtag(self, tag):
        if self.in_main and self.skip_at is None:
            if self.heading and tag == self.heading[0]:
                text = norm("".join(self.buf))
                if tag == "h1":
                    self.h1 = text
                elif text:
                    self.cur = {"t": text, "id": self.heading[1], "x": [self.held + ". "] if self.held else []}
                    self.parts.append(self.cur)
                    self.held = ""
                self.heading = None
            elif self.in_lede and tag == "p":
                self.lede, self.in_lede = norm("".join(self.buf)), False
            elif self.above and tag == "p":
                self.held, self.above = norm("".join(self.buf)), False
        # Close back to the matching tag; the pages pass the tag-balance check.
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                if self.skip_at is not None and i < self.skip_at:
                    self.skip_at = None
                if self.ar_at is not None and i < self.ar_at:
                    self.ar_at = None
                del self.stack[i:]
                break
        if tag == "main":
            self.in_main = False

    def handle_data(self, data):
        if self.in_main and self.ar_at is not None:
            self.ar.append(data + " ")
        if not self.in_main or self.skip_at is not None:
            return
        if self.heading or self.in_lede or self.above:
            self.buf.append(data)
        elif self.cur is not None:
            self.cur["x"].append(data)


def clip(text):
    text = norm(text)
    if len(text) <= TEXT_MAX:
        return text
    cut = text[:TEXT_MAX]
    return cut[:cut.rfind(" ")].rstrip(",;:") + " ..."


def load(path):
    with io.open(path, encoding="utf-8") as f:
        return json.load(f)


def build(drafts):
    pages = re.findall(r"<loc>https://masjidattarbiya\.org/([^<]*)</loc>", io.open("sitemap.xml", encoding="utf-8").read())
    pages = [p or "/" for p in pages] + PAGES_EXTRA
    entries = []
    names = {}
    for page in pages:
        html = io.open(("index" if page == "/" else page) + ".html", encoding="utf-8").read()
        p = Page(drafts)
        p.feed(html)
        name = p.h1 or page
        names[page] = name
        meta = re.search(r'<meta name="description" content="([^"]*)"', html)
        about = p.lede or (meta.group(1) if meta else "")
        arabic = []
        for w in re.findall(r"[\u0600-\u06ff]+", " ".join(p.ar)):
            if w not in arabic:
                arabic.append(w)
        entries.append({"t": name, "s": "", "u": page, "x": clip(about),
                        "k": norm(KEYWORDS.get(page, "") + " " + " ".join(arabic))})
        seen = set()
        for part in p.parts:
            text = clip("".join(part["x"]))
            url = page + ("#" + part["id"] if part["id"] else "")
            if (part["t"], url) in seen or (not text and not part["id"]):
                continue
            seen.add((part["t"], url))
            entries.append({"t": part["t"], "s": name, "u": url, "x": text})

    # What the pages draw from files, so it is not in their markup.
    for ev in load("assets/events.json")["events"]:
        when = ev.get("start", "")[:4]
        entries.append({"t": ev["title"] + (" (" + when + ")" if when else ""), "s": names.get("events", "Events"),
                        "u": ev.get("page") or "events", "x": clip(ev.get("summary", ""))})
    for m in load("assets/history.json")["milestones"]:
        if m.get("status") == "unknown" or not m.get("body"):
            continue
        entries.append({"t": m["title"] + (" (" + str(m["year"]) + ")" if m.get("year") else ""),
                        "s": names.get("history", "Our Story"), "u": "history#m-" + m["id"], "x": clip(m["body"])})
    madrasah = "assets/madrasah.json"
    for g in load(madrasah).get("groups", []):
        who = g.get("who", "")
        entries.append({"t": g.get("name", "") + (": " + who if who else ""), "s": names.get("madrasah", "Madrasah"),
                        "u": "madrasah#learning", "x": clip("; ".join(g.get("sessions", []))),
                        "k": "class times timetable days hours when"})
    for path in sorted(os.listdir("assets/classes")):
        if not path.endswith(".json"):
            continue
        cid = path[:-5]
        draft = os.path.join("assets", "drafts", path)
        data = load(draft if drafts and os.path.isfile(draft) else os.path.join("assets", "classes", path))
        for ses in data.get("sessions", []):
            if not (ses.get("title") or ses.get("summary")):
                continue
            n = ses.get("lesson")
            has = [w for w, k in (("key points", "points"), ("short clips", "films"), ("a quiz", "quiz")) if ses.get(k)]
            entries.append({"t": ("Lesson %s: " % n if n else "") + ses.get("title", ""), "s": data.get("title", cid),
                            "u": cid + ("#lesson-%s" % n if n else ""),
                            "x": clip(ses.get("summary", "") + " " + " ".join(ses.get("points", []))),
                            # Matched but not shown: every key point, and the names of its clips.
                            "k": norm(" ".join(has + ses.get("points", []) + [f.get("title", "") for f in ses.get("films", [])]))})
    return {"_how": "Made by scripts/build_search.py from the pages and their data. Do not edit by hand.", "entries": entries}


def dump(data):
    return json.dumps(data, ensure_ascii=False, indent=1) + "\n"


targets = [("assets/search.json", False), (os.path.join("assets", "drafts", "search.json").replace("\\", "/"), True)]
stale = []
for path, drafts in targets:
    text = dump(build(drafts))
    if "--check" in sys.argv:
        old = io.open(path, encoding="utf-8").read() if os.path.isfile(path) else ""
        if old != text:
            stale.append(path)
    else:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        io.open(path, "w", encoding="utf-8", newline="\n").write(text)
        print("%s: %d entries, %d KB" % (path, text.count('"t":'), len(text.encode("utf-8")) // 1024))
if stale:
    print("FAIL: out of date: " + ", ".join(stale) + ". Run: python scripts/build_search.py")
    sys.exit(1)
if "--check" in sys.argv:
    print("The search index is up to date.")
