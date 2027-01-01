"""Validate assets/events.json, assets/youtube.json and assets/classes/ before they reach the site.

The events file is the one part of this site where a person types free text that
gets published, so it is the one most likely to carry a mistake. These checks are
deliberately blunt:

  - every event must say how we know it happened (the 'evidence' field), because
    the rule for this site is that nothing unverifiable gets published;
  - dates must parse, agree with their stated precision, and run forwards;
  - contact details must not be copied in. Social media captions for this masjid
    contain the charity's sort code and account number and a volunteer's mobile
    number. On Instagram that is the masjid's own choice. Mirrored onto a public
    website next to a donate page it becomes a fraud risk, so it is blocked here.

    python scripts/check_events.py
"""

import glob
import json
import os
import re
import sys
from datetime import date, timedelta

EVENTS = "assets/events.json"
VIDEOS = "assets/youtube.json"
CLASSES = "assets/classes"

REQUIRED = ("id", "title", "kind", "start", "summary", "evidence")
TEXT_FIELDS = ("title", "summary", "time", "credit", "kind")

# Things that must never appear in published event copy.
BANNED = [
    (re.compile(r"\b(sort\s*code|account\s*number|iban|swift)\b", re.I),
     "bank details do not belong on this page - link to the donate page instead"),
    (re.compile(r"\b0\d{4}\s?\d{3}\s?\d{3,4}\b"),
     "a phone number - the site has one contact number, in the footer"),
    (re.compile(r"\+44\s?\d[\d\s]{8,}"),
     "an international phone number"),
    (re.compile(r"[\w.+-]+@[\w.-]+\.\w+"),
     "an email address - the site has one, in the footer"),
]

problems = []


def parse_start(value, precision):
    """Return a date, or None if the value does not match its stated precision."""
    bits = str(value).split("-")
    try:
        if precision == "month":
            if len(bits) != 2:
                return None
            return date(int(bits[0]), int(bits[1]), 1)
        if len(bits) != 3:
            return None
        return date(int(bits[0]), int(bits[1]), int(bits[2]))
    except ValueError:
        return None


def check_events():
    try:
        data = json.load(open(EVENTS, encoding="utf-8"))
    except (OSError, ValueError) as e:
        problems.append(f"{EVENTS}: cannot be read - {e}")
        return

    events = data.get("events")
    if not isinstance(events, list):
        problems.append(f"{EVENTS}: no 'events' list")
        return

    seen = set()
    for i, ev in enumerate(events):
        where = f"{EVENTS}[{i}] {ev.get('id') or ev.get('title') or '?'}"

        for field in REQUIRED:
            if not ev.get(field):
                problems.append(f"{where}: missing '{field}'")
        if not ev.get("id"):
            continue

        if ev["id"] in seen:
            problems.append(f"{where}: duplicate id")
        seen.add(ev["id"])

        precision = ev.get("precision", "day")
        if precision not in ("day", "month"):
            problems.append(f"{where}: precision must be 'day' or 'month'")
            continue

        start = parse_start(ev.get("start"), precision)
        if start is None:
            problems.append(f"{where}: start {ev.get('start')!r} does not match precision {precision!r}")
            continue

        if ev.get("end"):
            end = parse_start(ev["end"], precision)
            if end is None:
                problems.append(f"{where}: end {ev['end']!r} does not match precision {precision!r}")
            elif end < start:
                problems.append(f"{where}: ends before it starts")

        # A typo in the year is the easy mistake, and it silently pins the event
        # to the top of the page forever under "Coming up".
        if start.year > date.today().year + 2:
            problems.append(f"{where}: starts in {start.year}, which looks like a typo")
        if start.year < 2000:
            problems.append(f"{where}: starts in {start.year}, which looks like a typo")

        # Posters are copied into the repo, never hotlinked: Instagram image links
        # expire within hours, and hotlinking would contact a third party.
        if ev.get("image"):
            img = str(ev["image"])
            if not img.startswith("assets/events/"):
                problems.append(f"{where}: image must live in assets/events/, not {img}")
            elif not os.path.exists(img):
                problems.append(f"{where}: image {img} does not exist")
            if not ev.get("image_alt"):
                problems.append(f"{where}: an image needs 'image_alt' describing it")

        # An event with a page of its own names it by its clean address, and the
        # page has to be there: a dead link from the events list is worse than none.
        if ev.get("page"):
            page = str(ev["page"])
            if "/" in page or "." in page or not os.path.exists(page + ".html"):
                problems.append(f"{where}: page {page!r} must be the clean address of a page in the site's root")
            if not ev.get("page_label"):
                problems.append(f"{where}: a page needs 'page_label', the words of the link to it")

        for field in TEXT_FIELDS + ("image_alt", "page_label"):
            value = ev.get(field)
            if not isinstance(value, str):
                continue
            for pattern, why in BANNED:
                if pattern.search(value):
                    problems.append(f"{where}: '{field}' contains {why}")


def check_videos():
    try:
        data = json.load(open(VIDEOS, encoding="utf-8"))
    except OSError:
        return  # not fetched yet; the page degrades to a link
    except ValueError as e:
        problems.append(f"{VIDEOS}: cannot be read - {e}")
        return

    videos = data.get("videos") or []
    if not videos:
        problems.append(f"{VIDEOS}: no videos - the nightly job should never write an empty list")
        return

    for v in videos:
        if not (v.get("id") and v.get("title") and v.get("published") and v.get("url")):
            problems.append(f"{VIDEOS}: incomplete entry {v.get('id') or v}")
        # Thumbnails must be local files. Hotlinking would make this the only page
        # on the site that contacts a third party, which the privacy notice denies.
        thumb = v.get("thumb")
        if thumb and not str(thumb).startswith("assets/"):
            problems.append(f"{VIDEOS}: {v.get('id')} thumbnail is not served from this site: {thumb}")
        if "description" in v:
            problems.append(f"{VIDEOS}: {v.get('id')} carries a description - "
                            "these contain the charity's bank details and must not be published")



def iso_day(value):
    try:
        return date.fromisoformat(str(value))
    except ValueError:
        return None


def check_classes():
    """Weekly classes with a page of their own (seerah.html, aqeedah.html,
    names.html, hifdh.html), one file each in assets/classes/. The page works out the next
    class from 'weekday', 'start' and 'off', and shows 'time' or that evening's
    Isha. A wrong date or time here would send people to the masjid on the wrong
    night."""
    days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    # A class's draft (assets/drafts/<id>.json) is checked like the published file it stands in for.
    # (Not a class: assets/drafts/search.json, the preview's search index, which build_search.py checks.)
    drafts = sorted(p for p in glob.glob(os.path.join("assets", "drafts", "*.json")) if os.path.basename(p) != "search.json")
    files = sorted(glob.glob(os.path.join(CLASSES, "*.json"))) + drafts
    if not files:
        problems.append(f"{CLASSES}: no class files - seerah.html, aqeedah.html, names.html and hifdh.html read them")
    for path in files:
        cid = os.path.basename(path)[:-5]
        try:
            data = json.load(open(path, encoding="utf-8"))
        except ValueError as e:
            problems.append(f"{path}: cannot be read - {e}")
            continue

        if not os.path.isfile(cid + ".html"):
            problems.append(f"{path}: there is no {cid}.html for it")
        if path in drafts:
            # A draft may differ from the published file only in what it shares from the lessons.
            try:
                live = json.load(open(os.path.join(CLASSES, cid + ".json"), encoding="utf-8"))
            except (OSError, ValueError):
                live = None
            if live is None:
                problems.append(f"{path}: there is no published {cid}.json for this draft")
            else:
                for key in sorted(set(live) | set(data)):
                    if key != "sessions" and live.get(key) != data.get(key):
                        problems.append(f"{path}: '{key}' differs from the published file; only 'sessions' may")
        if not data.get("title"):
            problems.append(f"{path}: no title")
        # The title is shown on the page and the whole file is public, its note included.
        for field in ("title", "note"):
            for pattern, why in BANNED:
                if pattern.search(str(data.get(field) or "")):
                    problems.append(f"{path}: '{field}' contains {why}")
        weekday = data.get("weekday")
        if weekday not in days:
            problems.append(f"{path}: weekday {weekday!r} is not a day of the week")
            continue
        # A class follows Isha, or starts at a time of its own: one or the other.
        if (data.get("after") == "isha") == bool(data.get("time")):
            problems.append(f"{path}: give either \"after\": \"isha\" or a \"time\", not both or neither")
        if data.get("after") not in (None, "isha"):
            problems.append(f"{path}: after {data.get('after')!r} - only \"isha\" is understood")
        if data.get("time") and not re.fullmatch(r"([01]\d|2[0-3]):[0-5]\d", str(data["time"])):
            problems.append(f"{path}: time {data.get('time')!r} is not HH:MM, 24-hour")

        start = None
        if "start" in data:
            start = iso_day(data["start"])
            if not start:
                problems.append(f"{path}: start {data.get('start')!r} is not a YYYY-MM-DD date")
            # A start still to come is shown as the first class, so it must fall on
            # the class's day. One already past is never shown: the class may have
            # met on another day back then.
            elif days[start.weekday()] != weekday and start >= date.today():
                problems.append(f"{path}: start {start} is a {days[start.weekday()]}, not a {weekday}")
        end = data.get("end")
        if end is not None:
            last = iso_day(end)
            if not last or (start and last < start):
                problems.append(f"{path}: end {end!r} is not a date on or after the start")
            elif days[last.weekday()] != weekday:
                problems.append(f"{path}: end {last} is a {days[last.weekday()]}, not a {weekday}: the card names it as the last class")
        elif data.get("end_note") or data.get("ended"):
            problems.append(f"{path}: 'end_note' and 'ended' need an 'end' date")
        if data.get("end_note") and "{date}" not in data["end_note"]:
            problems.append(f"{path}: end_note has no {{date}} for the end date to go in")

        def text_ok(where, field, value):
            for pattern, why in BANNED:
                if pattern.search(str(value)):
                    problems.append(f"{path}: {where} '{field}' contains {why}")

        if data.get("end_note"):
            text_ok("the class", "end_note", data["end_note"])
        # Live questions during the class: a Slido link, and the day its event ends,
        # after which the box and /seerah/ask stay closed.
        q = data.get("questions")
        if q is not None:
            if not str(q.get("url", "")).startswith("https://app.sli.do/event/"):
                problems.append(f"{path}: questions.url {q.get('url')!r} is not a Slido participant link (https://app.sli.do/event/...)")
            if not iso_day(q.get("until")):
                problems.append(f"{path}: questions.until {q.get('until')!r} is not the YYYY-MM-DD day the Slido event ends")
        lessons = [x.get("lesson") for x in data.get("sessions") or [] if x.get("lesson") is not None]
        if len(lessons) != len(set(lessons)):
            problems.append(f"{path}: a lesson number is listed twice")
        # "numbered": the page counts every class from the start, weeks off left out,
        # as Lesson 1, 2, 3... and lists each one by itself.
        numbered = data.get("numbered")
        if numbered is not None and not isinstance(numbered, bool):
            problems.append(f"{path}: numbered must be true or false")
        if numbered and not start:
            problems.append(f"{path}: numbered needs a start date to count the lessons from")
        for field, value in (data.get("ended") or {}).items():
            if field not in ("title", "note"):
                problems.append(f"{path}: ended.{field} is not understood - use 'title' and 'note'")
            text_ok("ended", field, value)

        seen = set()
        for o in data.get("off") or []:
            d = iso_day(o.get("date"))
            if not d:
                problems.append(f"{path}: a week off has no YYYY-MM-DD date: {o}")
                continue
            if days[d.weekday()] != weekday or (start and d < start):
                problems.append(f"{path}: week off {d} is not a {weekday} of the class")
            if d in seen:
                problems.append(f"{path}: week off {d} is listed twice")
            seen.add(d)
            if o.get("note"):
                text_ok(f"week off {d}", "note", o["note"])

        for x in data.get("sessions") or []:
            d = iso_day(x.get("date"))
            where = f"session {x.get('date')}"
            if not d:
                problems.append(f"{path}: {where} has no YYYY-MM-DD date")
                continue
            if (start and d < start) or d > date.today():
                problems.append(f"{path}: {where} is before the start or still to come - list a class once it has happened")
            if not x.get("pending") and not any(x.get(k) for k in ("title", "summary", "points", "quiz", "recording", "clips", "films", "notes")):
                problems.append(f"{path}: {where} shares nothing: give it a title, summary, key points, a quiz, clips or notes, or mark it pending")
            lesson = x.get("lesson")
            if lesson is not None and (not isinstance(lesson, int) or isinstance(lesson, bool) or lesson < 1):
                problems.append(f"{path}: {where} lesson {lesson!r} is not a lesson number")
            # The page lists the lessons by counting the classes: a session must be
            # one of them, and carry the number the count gives it.
            if numbered and start:
                if days[d.weekday()] != weekday or d in seen:
                    problems.append(f"{path}: {where} is not a class: it is a {days[d.weekday()]}"
                                    + (" listed as a week off" if d in seen else ""))
                elif d >= start:
                    first = start + timedelta(days=(days.index(weekday) - start.weekday()) % 7)
                    count = sum(1 for k in range(0, (d - first).days + 1, 7)
                                if first + timedelta(days=k) not in seen)
                    if lesson is not None and lesson != count:
                        problems.append(f"{path}: {where} is lesson {count} by the count of classes since {start}, "
                                        f"not {lesson}: is a week off missing from 'off'?")
            if "pending" in x and not isinstance(x["pending"], bool):
                problems.append(f"{path}: {where} pending must be true or false")
            for clip in x.get("clips") or []:
                if not re.match(r"https://(www\.)?(youtube\.com|youtu\.be)/", str(clip)):
                    problems.append(f"{path}: {where} clip is not a YouTube link: {clip}")
            # The lesson's own short clips, kept on this site: a title, an MP4 and its poster.
            for n, film in enumerate(x.get("films") or [], 1):
                spot = f"{where} film {n}"
                if not isinstance(film, dict) or not all(isinstance(film.get(k), str) and film.get(k) for k in ("title", "src", "poster")):
                    problems.append(f"{path}: {spot} needs a title, src and poster")
                    continue
                text_ok(spot, "title", film["title"])
                for k, ends in (("src", (".mp4",)), ("poster", (".jpg", ".jpeg"))):
                    if not film[k].startswith("assets/seerah/") or not film[k].endswith(ends):
                        problems.append(f"{path}: {spot} {k} must be a {ends[0]} file under assets/seerah/: {film[k]}")
                    elif not os.path.isfile(film[k]):
                        problems.append(f"{path}: {spot} {k} is missing: {film[k]}")
                    elif os.path.getsize(film[k]) > 95 * 1024 * 1024:
                        problems.append(f"{path}: {spot} {k} is over 95 MB, and GitHub refuses files over 100 MB: {film[k]}")
                if film.get("length") and not re.fullmatch(r"\d{1,2}:\d{2}", str(film["length"])):
                    problems.append(f"{path}: {spot} length should look like 2:07: {film['length']}")
            for field in ("title", "summary"):
                if x.get(field):
                    text_ok(where, field, x[field])
            # The lesson's key points: a list of plain sentences.
            points = x.get("points")
            if points is not None:
                if not isinstance(points, list) or not points or not all(isinstance(t, str) and t.strip() for t in points):
                    problems.append(f"{path}: {where} points must be a list of sentences")
                else:
                    for t in points:
                        text_ok(where, "points", t)
            # Its quiz: each question has 3 or 4 different answers, 'answer' says
            # which is right (0 is the first), and 'source' says how we know: the
            # page shuffles questions and answers, so no answer may lean on its
            # place ("all of the above").
            quiz = x.get("quiz")
            if quiz is not None:
                if not isinstance(quiz, list) or not quiz:
                    problems.append(f"{path}: {where} quiz must be a list of questions")
                    quiz = []
                asked = set()
                for n, item in enumerate(quiz, 1):
                    q = f"{where} quiz question {n}"
                    if not isinstance(item, dict) or not str(item.get("q", "")).strip():
                        problems.append(f"{path}: {q} has no 'q'")
                        continue
                    if item["q"] in asked:
                        problems.append(f"{path}: {q} is asked twice")
                    asked.add(item["q"])
                    options = item.get("options")
                    if (not isinstance(options, list) or not 3 <= len(options) <= 4
                            or not all(isinstance(o, str) and o.strip() for o in options)):
                        problems.append(f"{path}: {q} needs 3 or 4 answers in 'options'")
                        continue
                    if len(set(o.strip().lower() for o in options)) != len(options):
                        problems.append(f"{path}: {q} gives the same answer twice")
                    answer = item.get("answer")
                    if not isinstance(answer, int) or isinstance(answer, bool) or not 0 <= answer < len(options):
                        problems.append(f"{path}: {q} 'answer' must be the place of the right answer, 0 to {len(options) - 1}")
                    if not str(item.get("source", "")).strip():
                        problems.append(f"{path}: {q} has no 'source': say where the answer was checked")
                    for o in options:
                        if re.search(r"\b(all|none|both) of the (above|below)\b|\bthe above\b", o, re.I):
                            problems.append(f"{path}: {q} has an answer that depends on the order ({o!r}); the page shuffles them")
                    for field in ("q", "why", "source"):
                        if item.get(field):
                            text_ok(q, field, item[field])
                    for o in options:
                        text_ok(q, "options", o)
                    for field in item:
                        if field not in ("q", "options", "answer", "why", "source"):
                            problems.append(f"{path}: {q} '{field}' is not understood")
            rec = x.get("recording")
            if rec and not re.match(r"https://(www\.)?(youtube\.com|youtu\.be)/", rec):
                problems.append(f"{path}: {where} recording is not a YouTube link: {rec}")
            notes = x.get("notes")
            if notes:
                if not str(notes).startswith(f"assets/{cid}/"):
                    problems.append(f"{path}: {where} notes must be a file in assets/{cid}/, not {notes}")
                elif not os.path.isfile(notes):
                    problems.append(f"{path}: {where} notes file {notes} does not exist")


check_events()
check_videos()
check_classes()

for p in problems:
    print("FAIL: " + p)
print("Events and recordings are valid." if not problems else f"\n{len(problems)} problem(s).")
sys.exit(1 if problems else 0)
