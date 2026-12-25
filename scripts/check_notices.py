"""Fail if assets/notices.json is malformed, or a notice carries contact or bank details.

Notices show on the homepage and the prayer times page while current, or as a bar across
the top of every page when they carry a "banner" name (see js/main.js).
They are written by hand, so this catches a mistyped date before it hides a notice, and
the same things check_events.py blocks in event copy: bank details and phone numbers do
not belong on a page next to a donate button.
"""
import json, os, re, sys

problems = []
try:
    data = json.load(open("assets/notices.json", encoding="utf-8"))
except Exception as e:  # noqa: BLE001
    print(f"FAIL: assets/notices.json does not parse: {e}")
    sys.exit(1)

notices = data.get("notices")
if not isinstance(notices, list):
    problems.append('"notices" must be a list')
    notices = []

DATE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
BLOCKED = [
    (re.compile(r"\b\d{2}-\d{2}-\d{2}\b"), "looks like a sort code"),
    (re.compile(r"\b\d{8}\b"), "looks like an account number"),
    (re.compile(r"(?:\+44|\b0)\s?\d[\d\s]{8,}"), "looks like a phone number - link to the contact page instead"),
    (re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+"), "email address - link to the contact page instead"),
]

for i, n in enumerate(notices):
    where = f"notice {i + 1}"
    if not isinstance(n, dict) or not n.get("title"):
        problems.append(f"{where}: needs a title")
        continue
    for key in ("from", "until"):
        if key in n and not DATE.match(str(n[key])):
            problems.append(f"{where}: {key} must be YYYY-MM-DD, got {n[key]!r}")
    if n.get("from") and n.get("until") and n["from"] > n["until"]:
        problems.append(f"{where}: from is after until")
    if "until" not in n:
        problems.append(f"{where}: needs an until date, so it cannot linger for ever")
    text = " ".join(str(n.get(k, "")) for k in ("title", "text"))
    for rx, why in BLOCKED:
        if rx.search(text):
            problems.append(f"{where}: {why}")
    if len(str(n.get("text", ""))) > 280:
        problems.append(f"{where}: text over 280 characters - link to a page instead")
    # "New on the site": a name to remember it by, a page of this site to go to, a local picture.
    if "new" in n:
        if not re.match(r"^[a-z0-9-]{1,40}$", str(n["new"])):
            problems.append(f"{where}: new must be a short name like graduation-2026, got {n['new']!r}")
        link = str(n.get("link", ""))
        page = re.split(r"[?#]", link)[0]
        if not link or "/" in link or ":" in link or not os.path.isfile((page or "index") + ".html"):
            problems.append(f"{where}: a new notice needs a link to a page of this site, got {link!r}")
        if "banner" in n:
            problems.append(f"{where}: a notice is either a banner or new, not both")
        img = n.get("image")
        if img is not None and not (str(img).startswith("assets/") and os.path.isfile(str(img))):
            problems.append(f"{where}: image must be a file under assets/, got {img!r}")
        if len(str(n.get("title", ""))) > 48 or len(str(n.get("text", ""))) > 70:
            problems.append(f"{where}: a new notice is a small card: title up to 48 characters, text up to 70")
    if "draft" in n and (n["draft"] is not True or "new" not in n):
        problems.append(f"{where}: draft is only for a new notice, and only ever true")
    # A banner's name is the key that remembers it was closed, so keep it a plain slug.
    if "banner" in n and not re.match(r"^[a-z0-9-]{1,40}$", str(n["banner"])):
        problems.append(f"{where}: banner must be a short name like clocks-2026-10, got {n['banner']!r}")

live = [n for n in notices if isinstance(n, dict) and n.get("title")]
for p in problems:
    print("FAIL: " + p)
print(f"assets/notices.json: {len(live)} notice(s), well formed." if not problems else f"\n{len(problems)} problem(s).")
sys.exit(1 if problems else 0)
