# Attarbiya Masjid website - working notes

Official website for **Attarbiya Masjid & Kowneyn Community Centre**, a registered UK charity
in Nechells, Birmingham. Plain static HTML, CSS and JavaScript. No framework, no build step:
edit a file, commit, and it deploys.

Read this before changing anything.

## The facts, in one place

These appear in many files. If any of them changes, it changes **everywhere** - see "Duplication"
below. Never invent a value that is not on this list.

| Fact | Value |
|---|---|
| Name | Attarbiya Masjid & Kowneyn Community Centre |
| Registered name | Kowneyn Education and Cultural Centre (what donors see at GoCardless checkout) |
| Madrasah | **Madrasah Al Furqan** (مدرسة الفرقان), teaching at the masjid, **run by its own charity** (next row), not by the masjid's: so said Adam Ise, its chair, 7 and 18 November 2026. Until then the site called it the masjid's own madrasah |
| Madrasah's charity | **Furqan Help the Children Trust**, registered charity **1140799** (a trust, registered 11 March 2011, formerly Somali Help the Children Trust; register organisation number 4051142). Trustees on the register: Adan Ise (chair, appointed 1 June 2026), Mohmed Shafie (1 June 2026), Ahmed Omar Abdi (20 May 2026). Checked on the Charity Commission register, 20 November 2026 |
| Address | 2 Revesby Walk, Nechells, Birmingham B7 4LG |
| Charity number | 1142204 |
| Phone | 07929 242914 (`tel:+447929242914`, `wa.me/447929242914`), Malim Husain's mobile, chosen by Ali for the masjid 22 October 2026 |
| Email | info@masjidatarbiya.org (note: **one** 't', and that is correct - see below) |
| Website | masjidattarbiya.org (note: **two** t's) |
| Prayer times | **The masjid's printed monthly timetable** (the sheet given out at the masjid), typed into `scripts/timetable/YYYY-MM.txt`: "these are the proper times" (Ali, 27 October 2026). Masjidbox (https://masjidbox.com/prayer-times/masjid-attarbiya) only fills a day no typed month covers |
| Contact form | Formspree form `xqpzjjee` (`https://formspree.io/f/xqpzjjee`), delivering to info@masjidatarbiya.org; the masjid holds the Formspree login |
| Facebook | https://www.facebook.com/p/Attarbiya-Masjid-Kowneyn-Community-Center-100088731259188/ |
| Instagram | https://www.instagram.com/masjid.attarbiya/ |
| YouTube | https://www.youtube.com/@MasjidAttarbiyaBirmingham |
| Madrasah timetable | Five groups, six days a week, no classes on Friday. Group 1 Saturday 10:00 to 13:00 and Monday and Wednesday 17:00 to 19:00; Group 2 Sunday 10:00 to 13:00 and Tuesday and Thursday 17:00 to 19:00; Group 3 Saturday and Sunday 14:00 to 17:00; Group 4 (older boys; the site said "older boys and men", as Malim Husain confirmed on 9 October 2026, until 31 December 2026; Ali, 26 December 2026: "I don't think we have men") Monday and Wednesday 19:00 to 21:00; Group 5 (women) Sunday 14:00 to 18:00. Children learn the Qaidah, then the Qur'an, and tarbiyah. Confirmed by Malim Husain, the madrasah's management, 9 October 2026 |
| Seerah Nights | A weekly class on the life of the Prophet Muhammad ﷺ with **Ustadh Anas Tayib**, every **Tuesday after Isha**, from **Tuesday 8 December 2026**, **in English**, brothers and sisters welcome. From the masjid's final poster, published with Ali's go-ahead on 3 December 2026. Its page is **masjidattarbiya.org/seerah**, which is printed as a QR code on the poster: see "Seerah Nights" under Events. Never name the book the class is studying |
| Weekly class | Riyadh al-Salihin with **Macalin Abdullahi Hashi** (that spelling, corrected on 8 December 2026), every Saturday and Sunday after Maghrib, **taught in Somali only, for brothers and sisters** (Ali, 2 December 2026; until then the site said brothers only, as confirmed on 10 October 2026). **On Saturdays it ends at 17:30**, when the sisters' Aqeedah class starts; on Sundays it runs until Isha (Ali's brief, 8 December 2026; on the website only, not on any poster) |
| Aqeedah class | **Sisters only.** al-Aqidah al-Wasitiyyah (العقيدة الواسطية) of Shaykh al-Islam Ibn Taymiyyah, with Macalin Abdullahi Hashi, **every Saturday at 17:30**. Page: masjidattarbiya.org/aqeedah (on a poster's QR code). The class began on 1 August 2026 and **finishes this book on Saturday 26 December 2026**; **the next book is al-Aqidah al-Tahawiyyah (العقيدة الطحاوية)**, start date not yet given. It pauses for Ramadan (the teacher's dates, through Ali, 10 December 2026) |
| The Names of Allah | **Sisters only.** The beautiful names of Allah (الأسماء الحسنى), their meanings and how to live by them, with **Ustadha Fardowsa**, **every Thursday from 19:00**, no end time (19:30 until 31 December 2026, when the sisters' organiser moved it; her message, through Ali). Page: masjidattarbiya.org/names (on a poster's QR code). **The current series ends on Thursday 7 January 2027**; the class goes on after it in some form (it pauses for Ramadan), but what follows is not yet known. The teacher gave 26 July 2026 as its start, which was a Sunday; that date is shown nowhere (through Ali, 10 December 2026) |
| Hifdh class | **Sisters only, aged 18 and over.** A weekly Qur'an hifdh class (تحفيظ القرآن الكريم) with **Macalin Adhan** (spelt as the organiser wrote it; Ali was asked on 31 December 2026 to check it before the poster is shared or printed: the book payment page and the masjid's Instagram have a "Macalin Adam" and the maalims include an "Aden", and nobody has said whether any of them is the same man), **every Thursday from 19:30**, no end time, **first class Thursday 7 January 2027**. Sisters should know basic tajweed and have done hifdh before, and **have to sign up** (a Google form another sister is making; its link has not been given yet). Page: masjidattarbiya.org/hifdh (on the poster's QR code). All of it from the sisters' organiser's messages, through Ali, 31 December 2026, except two things that are ours: the Arabic line and the "Qur'an" in the poster's title (she called it "the hifdh class"), and that it meets at the masjid like the other sisters' classes (her messages name no place; asked through Ali the same day). **Not announced on the site yet**: see "The hifdh class" under Events |
| Sisters' WhatsApp group | **masjidattarbiya.org/sisters** forwards to the group's invite (on the sisters' poster's QR code). The invite link is written only in `sisters.html`: if the group's link is reset, change it there and nowhere else |
| Sisters | A sisters' prayer area with its own entrance: facing the masjid, sisters' entrance on the left, brothers' on the right (confirmed 7 October 2026) |
| Jumu'ah | One Jumu'ah each Friday; khutbah usually in Arabic and English, sometimes English only (confirmed 7 October 2026) |
| Opening | Open for Fajr and closed shortly after it; open again from Dhuhr until shortly after Isha. No fixed clock hours: they move with the prayer times (confirmed by Ali, 21 October 2026) |
| Access | Step-free entrance. No car park of the masjid's own; parking on the streets nearby (confirmed by Ali, 21 October 2026) |

**The email really does have one 't'.** `masjidatarbiya.org` has live Google Workspace mail
records, so that address works; our website domain `masjidattarbiya.org` has no mail records at
all. The two simply have different histories. Do not "correct" the email to match the website.
(If you ever want `info@masjidattarbiya.org` to work as well, Cloudflare Email Routing forwards
it free.)

**The phone number is settled: 07929 242914** (Ali, 22 October 2026). It is Malim Husain's
mobile (he runs the madrasah's management), and it is the number on the masjid's sign, its
Google listing and its printed monthly timetables, so the website now matches all three.
Until then the site carried 07908 854187, the number on the Charity Commission register,
which the masjid had confirmed on 7 October; the register still shows it, and the trustees
may want to update it there too. On 9 October 2026 Malim Husain sent the three maalims' names and mobiles for the site (Husain,
Aden, Shaafici); Ali holds them, they are not in this repo, and they go on the madrasah page only
once each maalim has agreed to be named. Until the facts table carries a number,
`check_facts.py` blocks it.

## Rules

1. **Never publish anything we cannot verify.** No invented opening hours, class times, fees,
   teacher names or facilities. If a fact is not in the table above or confirmed by the masjid,
   it does not go on the site. An earlier draft of this site published invented service
   descriptions and guessed opening hours; that is what most of the cleanup was about.
   **The one agreed exception** was the madrasah's timetable, term dates, group descriptions,
   places and resources (`assets/madrasah.json`), which the masjid asked for as placeholders in
   October 2026 so the page could be designed and reviewed, each with a visible "To be
   confirmed" label. **On the madrasah's pages that ended on 31 December 2026** (Ali, 26
   December: the labels are "annoying"): what the madrasah has not confirmed is now left out,
   not labelled, and the page says to ask on WhatsApp (see "Madrasah Al Furqan"). Elsewhere the
   widening of 7 October 2026 still stands: a detail a page genuinely needs, which the masjid
   has not yet confirmed, may appear as a **labelled** placeholder (the `.tbc` "To be
   confirmed" chip) so the page can be built and reviewed, provided it is also on the list of
   questions for the masjid (the "Questions for the masjid admins" doc). Never an unlabelled
   placeholder, never a made-up fee, name or phone number, and never anything a visitor could
   act on wrongly (a prayer time, an address, an opening hour).
2. **Never hardcode prayer times.** They go stale within a day and that is precisely what made
   the masjid's previous website a problem. The only times typed by hand are the masjid's own
   monthly sheets in `scripts/timetable/`, one file per named month, from which the site builds
   its week every night. See "Prayer times" below for how they actually work.
3. **Never break the donation flow.** See "Donations" below.
4. **Plain hyphens, not em dashes,** in all copy.
5. **British English** throughout.

## Prayer times

Prayer times are **not** an iframe any more, and are **not** hand-written into the HTML.

**The printed sheet is the truth (Ali, 27 October 2026).** The masjid gives out a printed
timetable each month, and Ali confirmed in person that its times are the proper ones: the site
had been showing Masjidbox's, which disagreed (Asr jama'at 2:30 for the sheet's 2:45 from 25
October, Jumu'ah 1:30 for 12:30 from 30 October, a Fajr jama'at of 5:00 on 1 November before
Fajr even began, Isha up to 25 minutes early from November). So:

- **Each month's sheet is typed into `scripts/timetable/YYYY-MM.txt`** (see its README: one line
  a day, checked against the sun by `timetable.py check`), with three lines for the website:
  `jumuah-from-<day>: <khutbah> <jama'at>` (October has two: 1:30 and 1:50 from the 1st, 12:30
  and 12:50 from the 30th), `hijri-months:` in Arabic and `hijri-year:`.
- `scripts/fetch_prayer_times.py` builds `assets/prayer-times.json` from those files: yesterday
  to a week ahead, start times, jama'at times, the hijri date as the sheet numbers it, and
  Jumu'ah as its own field (on a Friday the sheet's Dhuhr jama'at column is the khutbah; the
  script checks it against the `jumuah-from` line). Maghrib's jama'at is its start. Every day is
  marked `"from": "sheet"`. **Masjidbox is used only for a day no typed month covers**, marked
  `"from": "masjidbox"`.
- `.github/workflows/prayer-times.yml` runs that daily at 02:20 UTC, commits any change, then
  runs `check_data.py`, which **fails, and so emails the repository's owner, as soon as any day
  of the coming week would come from Masjidbox**: that is the reminder, a week before a month
  starts, to type the next month's sheet (ask the masjid for it, or photograph the one on the
  wall). It also fails if a day differs in any way from its sheet.
- **A day whose jama'at times differ from the day before carries `"was"`**: the time each
  changed prayer had before (`changed()` in the script). Fajr, Asr and Isha are compared with
  the day before, Dhuhr with the last day it was prayed in congregation (a Saturday looks back
  past Jumu'ah to Thursday), and Jumu'ah with the Friday before (`khutbah` and `jumuah`).
  Maghrib and the start times follow the sun and are never in it. The site writes its warning
  of a changed time from this (see "Notices"), and `check_data.py` checks it against the sheet.
- **The site no longer links to Masjidbox** (the card's "Live timetable on Masjidbox", the
  "Full-screen view", the week's link and the no-script fallbacks went on 27 October 2026), since
  it showed different times. Where the times cannot be shown, the page points to the month's
  printed timetable instead.
- `js/main.js` renders it into four places: today's card (`#prayer-times`, homepage and prayer
  times page), the week grid (`#prayer-week`), the "Next" line in the top bar of every page
  (`#topbar-next`) and the Jumu'ah note on the homepage (`#visit-jumuah`).
- **"Next" is measured against the iqamah**, not the start time, because that is when the
  congregation stands. A prayer that has begun but whose jama'ah has not is still next.
- **The two notes below are about Masjidbox**, which now only fills an untyped day.
- **A start time of exactly 00:00 is a placeholder, not a time.** Masjidbox once published an
  Isha of 00:00; the fetch script now drops such values, the page shows a dash for the start
  and still shows the iqamah, and `check_data.py` fails if one ever gets through.
- **The day the clocks change, Masjidbox's start times are an hour out.** On Sunday 25
  October 2026 it stamped every start time an hour late (Fajr 06:17 for 05:17, sunrise 07:52
  for 06:52) while the iqamah times were right, which would have told people Fajr lasted an
  hour past sunrise. `fetch_prayer_times.py` now reads a start time in the day's own offset
  whenever Masjidbox has stamped it with another (`start_hhmm`), and `check_data.py` fails on a
  start time after its iqamah or a Maghrib iqamah more than 20 minutes after Maghrib begins.
  Look again after the next spring change (Sunday 28 March 2027): the correction assumes
  Masjidbox makes the same mistake in the other direction, and the check will say if not.

Two things to respect:

- **Jumu'ah is its own field, not Friday's Dhuhr.** They are different times (13:30 vs 13:09).
  An earlier version relabelled Dhuhr and would have published the wrong khutbah time.
- **Failure must stay honest.** If the JSON is missing, or has no entry for today, the page says
  so and points to the month's printed timetable. It must never fall back to guessed or stale times.

To refresh by hand: `python scripts/fetch_prayer_times.py`. After typing a new month, run that,
then `python scripts/check_data.py`, and make its PDF (below).

**Printing the week.** The print stylesheet still leaves only the masjid's name, the week
table and a line on what the figures mean, if someone prints the page from the browser. The
"Print this week" button went on 22 October 2026 (Ali: no longer useful once the monthly PDF
was there), as did the "Where the times come from" note beside today's times and the
"updated every night" lines: visitors do not need to know. Masjidbox only embeds seven days in
its page, so a monthly table is not possible from it.

**And each month can be downloaded as a PDF, made from the masjid's own printed sheet** (Ali,
22 October 2026: "usually what you see is a button to click PDF to download", never a photo
of the paper; he approved the design the same day). `scripts/timetable/` types up each
month's printed timetable, checks it against the sun, and prints a one-page A4 PDF that looks
like the sheet, without its bank details or the printer's advert (see its README).
`assets/timetables.json` lists the PDFs in `assets/timetables/`; the prayer times page shows
a button for each month that has not ended yet, at most two, in its heading band where nobody
has to scroll for it (gold for this month, outlined for the next), so a month goes by itself
on the 1st of the next. A button opens the PDF in the browser's own viewer, in a new tab,
never as a straight download: Ali wanted people to see it first and use the viewer's download
button if they want the file. To add a month: make the PDF, drop it in, add a line to the list;
`check_data.py` fails on a missing file or a month out of order. The PDF and the site's live
times now come from the same typed sheet, so they cannot disagree. Masjidbox still disagrees
with the sheet (listed in the README); if the masjid uses it anywhere else (a screen, an app),
someone with its login should bring it into line with the sheet.

## Duplication, and the checks that police it

The header and footer are copy-pasted into every page. There is no templating, so a change to the
phone number, a nav item or a footer link means editing **every** page. This has already gone wrong
once: three pages kept an old footer carrying a stale "site rebuilt" note and hardcoded Jumu'ah times.

The fix is a single source of truth plus a checker:

- `partials/header.html` and `partials/footer.html` are canonical, and **every page carries
  them**, the madrasah's pages and the donate page included. The madrasah's pages once had a
  header of their own; the masjid found the switch between two headers and two palettes
  confusing, so since 7 October 2026 there is one header everywhere and the madrasah pages add
  a slim sub-navigation strip (`.subnav`, written into `madrasah.html` and `portal.html`)
  under it, with the madrasah's logo and its sections.
- `python scripts/sync_chrome.py` stamps them into every page, setting the active nav link
  (with `aria-current="page"`; `ACTIVE_AS` maps `portal.html` to the "Madrasah" item). New
  pages must be added to its page list.
- `python scripts/sync_chrome.py --check` reports drift without changing anything.

**Edit the partials, then run the sync. Never edit a header or footer inside a page.**
(`404.html` is excluded on purpose: GitHub Pages serves it for any missing path, so it needs
root-relative asset URLs that the other pages must not use.)

These checks run in CI on every push, and are worth running before you commit:

```bash
python scripts/sync_chrome.py --check   # header/footer identical across pages
python scripts/check_links.py           # no broken links or root-relative paths, balanced tags, one h1
python scripts/check_facts.py           # contact details consistent, no hardcoded prayer times (safeguarding numbers allowed on that page)
python scripts/check_data.py            # prayer times data valid, in order, and still current
python scripts/check_events.py          # events evidenced, posters local, no contact details in copy; the classes' dates and times
python scripts/check_madrasah.py        # madrasah data well formed; fails on a placeholder in a file that says it is final
python scripts/check_notices.py         # notices well formed, dated, and free of contact or bank details
python scripts/build_search.py --check  # the search index matches the pages (run without --check to rebuild)
```

`check_data.py` matters most of the four: `assets/prayer-times.json` is the only file that changes
on its own, written by a scheduled scrape of a third party, so it is the most likely thing to break
quietly. It catches missing prayers, times out of order, a Jumu'ah copied from Dhuhr, and data that
has gone stale because the daily job stopped.

This duplication is deliberate for now: a build step would add a toolchain that a volunteer
cannot debug, and the site is still only a dozen pages. **Revisit when news or blog posts are added** -
that is the point at which a static site generator (Eleventy) plus a git-based CMS earns its
keep, because a CMS writes markdown and markdown needs building into pages.

## Donations

**`donate.html` is a page of the site with the original amount card at its heart.** The page
came from the one-page donation site that was live on masjidattarbiya.org until 7 October
2026. On 8 October the masjid said it looked like a different site, so it now has the teal
heading band, a lede, and the site's own lists: the hadith as a plain quote, and "Giving
safely" (the charity number and the registered name a donor sees at checkout, GoCardless,
this is the only donation page) as a `.facts` list beside the card. The Visit card went; the
footer carries the address. **The amount card is still the original**: its tabs, amounts,
button and secure note are the original markup, its styles are scoped under `.donate-page`
(which now wraps only the card, so the site's stylesheet cannot restyle the card and the
card's colours cannot leak out), and the amounts and links live in the `LINKS` object in the
page's inline script. The `?thanks=` banner is shown by `js/main.js`, as on every page; the
page has no copy of that script, so a donor is never thanked twice. The quote is set in
`--gold-text`, which passes AA; the old 3.1:1 gold box is gone.

The donation page links directly to **GoCardless payment templates**. Treat these as live
financial infrastructure:

- Never edit, add or remove a `pay.gocardless.com/BRT...` link without checking the verified
  link map in `INTEGRATION.md` in the old donation repo (`9ali-oop/masjid-attarbiya`), and opening the page to confirm the amount
  and type (one-off vs recurring) it actually shows a donor.
- There are exactly **nine tiers on each tab**: £5, £10, £20, £50, £100, £250, £500, £1,000,
  £2,000. The old £1 and £2 tiers were retired by the masjid's management and must not return.
- Four one-off templates exist in GoCardless that wrongly bundle a recurring Direct Debit mandate
  into a "one-off" payment. They are not used here and must never be linked.
- **Do not add `target="_blank"`** to payment links. GoCardless returns the donor to this site
  with `?thanks=oneoff` or `?thanks=monthly`, and `js/main.js` shows a thank-you banner. Opening
  checkout in a new tab strands that redirect.

## Contact form

`contact.html` carries a form (name, email, optional phone, message) that posts to the
masjid's **Formspree** form, `https://formspree.io/f/xqpzjjee`, which emails each message to
the masjid's inbox. Formspree is the only thing on the site that a visitor's own words are
sent to, and nothing goes to it until they press Send; the privacy notice says so under "If
you contact us". Things to keep as they are:

- `js/main.js` sends the form in the background (`Accept: application/json`) and shows the
  result in place, hiding the form on success. Without script, or if the request fails, the
  browser posts the form itself and Formspree shows its own thank-you page. If the masjid
  wants visitors back on our page instead, set the form's "Thank You" redirect in Formspree
  to `https://masjidattarbiya.org/contact#sent`: the page shows the `#sent` message via
  `:target`.
- **reCAPTCHA must stay off** for this form (Formspree: form Settings > Spam protection).
  With it on, background sending is rejected and every visitor falls through to Formspree's
  page. Spam is caught by the hidden `_gotcha` honeypot (hidden by the `.gotcha` class, never
  removed) and Formspree's own filtering.
- The `email` field is the Reply-To, so the masjid can answer from its inbox; the hidden
  `subject` field sets the email's subject line. `contact?about=photo` (the privacy notice's
  photo removal link) sets it to "Photo removal request" and prompts for which photo.
- **The form ID is public** (it is in the HTML) and is not a secret. The Formspree account
  login is the masjid's and never goes in the repo, a commit or a chat message. The free plan
  allows 50 messages a month, keeps 30 days of history in Formspree's inbox, and notifies up
  to two addresses; if the masjid outgrows that, it is a paid plan, not a code change.
- `check_facts.py` still polices contact details on the page; the form's own copy must not
  carry a phone number or email beyond the masjid's.

## Safeguarding

`safeguarding.html` (in the footer's bottom line beside Privacy, and linked from the madrasah
page) says what to do if someone is worried about a child or an adult: 999 in an emergency, tell
a teacher, the madrasah's management or the masjid, and that nobody has to come to us first.
Then the public routes, each checked against the service's own site on 20 November 2026:
Birmingham Children's Trust 0121 303 1888 and out of hours 0121 675 4806, the LADO 0121 675
1669 (lscpbirmingham.org.uk), adult social care 0121 303 1234 and out of hours 0121 464 9001
(birmingham.gov.uk/safeguardingadults, updated 14 July 2026), NSPCC 0808 800 5000 and Childline
0800 1111 (gov.uk/report-child-abuse). `check_facts.py` allows exactly those tel links on that
page and nowhere else; check them again once a year, and before adding one.

**The policy is not published yet, on purpose.** Adam Ise sent the trustees' "Safeguarding
Children and Adults Policy and Procedures" on 18 November 2026: a draft for trustee adoption,
written for the masjid's charity, with the safeguarding lead, deputy and trustee names and the
chair's sign-off blank, and he asked for "some policy" before the website. A copy with the charity
changed to Furqan Help the Children Trust (and its adult out-of-hours number corrected from 0121
675 4806, the children's line, to the council's 0121 464 9001) went back to Ali the same day.
The page says the trustees are finalising it and that it will be published there with the names
of the safeguarding leads once adopted. **Do not publish the draft, and do not say teachers are
DBS checked until the madrasah confirms it**: the page says only that the policy covers safer
recruitment including DBS checks, which is what the draft says. Publish a lead's name only with
that person's agreement. Once adopted: add the policy as a PDF, the leads' names, and a line on
DBS checks if confirmed.

**The madrasah's safeguarding and staff folder (20 November 2026).** Adam asked for "a folder with
all the safeguarding policies" and forms the maalims can tick and sign. It is a Google Drive folder
in Ali's account, shared by him with the trustees:
https://drive.google.com/drive/folders/1ScQS3ABi5rgVS26gi-DIPqj2D-RUXR5I. It holds a start-here
guide (what the law requires and what is recommended), policies 01 to 09 (the safeguarding policy
above, code of conduct, safer recruitment and DBS, whistleblowing, complaints, health and safety,
online safety and photography, behaviour, data protection), forms 10 to 13 (the maalim agreement
and self-declaration, child registration and consent, record of concern, accident record), a
premises and safeguarding agreement between the two charities (14, which also covers the madrasah
photos already on this site), and an Apps Script (15) that makes the online agreement form and a
private green/amber/red Staff Checks Record in the madrasah's own Google account. All are drafts
for the trustees to adopt; nothing in them goes on the site until they are adopted. Built from
the DfE's out-of-school settings guidance (updated 9 February 2026), the Charity Commission's
trustee safeguarding guidance and the DBS eligibility guidance of 1 September 2026: every maalim
or volunteer who teaches or supervises children on more than 3 days in any 30, paid or unpaid,
supervised or not, needs an Enhanced DBS check with the Children's Barred List. On 20 November
Adam said he is "the main guy" and that his own DBS is clear; the site still says nothing about
DBS until the madrasah confirms every maalim's check.

## Notices

`assets/notices.json` holds short, dated announcements: an Eid prayer time, a changed iqamah,
a closure, a Ramadan programme. `js/main.js` shows up to three current ones in the `.notices`
box on the homepage and the prayer times page; each has `from` and `until` dates (inclusive,
UK), so a notice disappears by itself the day after. With nothing current the box is empty
and takes no space. Write them by hand, like events; `check_notices.py` fails on a bad date,
a missing `until`, or a phone number, email or bank detail in the text (link to the contact
or donate page instead). This is how the big masjid sites handle Eid and Ramadan: a dated
notice, not a rewrite of the page.

**A notice nobody should miss gets a `banner` name** (Ali, 24 October 2026, for the clocks
going back). The first time a device meets it, it opens as a pop-up over the page (a native
`<dialog>`, closed by "Got it", the cross, Escape or a tap outside), which then flies up into
a gold bar across the top of every page; Ali asked for exactly that: "a pop up banner
covering the screen, exited, then to the top". The bar stays until the visitor closes it
with its own cross. Both are remembered on that device (`localStorage`, `atb-seen-<name>`
and `atb-closed-<name>`), so neither comes back on every visit. A device without storage
gets only the bar, and a donor back from GoCardless (`?thanks=`) gets no pop-up. Notices
that share a name pop up and close together, which is how one banner can change its wording by
date: `clocks-2026-10` says "The clocks go back an hour tonight" on 24 October and "The
clocks went back an hour on Sunday" from 25 October to 1 November. Neither gives a time:
the times are on the prayer times page, which it links to. Use a new name for the next
change (`clocks-2027-03` for Sunday 28 March 2027), or people who closed this one will
never see it.

**"New on the site": a notice with a `new` name** (Ali, 25 December 2026: "a mini pop up /
notification, so that someone would know there is new activity... alertful but subtle"). It
says something has been added (a lesson's clips, an event's photographs) and needs a `link` to
a page of this site, with an optional `image` under `assets/`. It works like a notification,
in two parts, both made by `showNew` in `js/main.js`:
- **The card.** The first time a device meets a new thing, the current ones show together as
  one small white card in the bottom corner (`.whats-new`: a gold line on top, "New on the
  site", each item a thumbnail, a title and one short line), a moment after the page loads and
  never over a pop-up. Once per device for each item (`atb-seen-new-<name>`), not on every page.
- **Its home, "What's new".** While any are current, a "What's new" button sits in the top bar
  (on a phone, last in the menu, with the count on the menu button), with a small count of the
  items this device has not opened. It opens the same list, everything current, so a card closed
  by accident is not lost: under the button on a wide screen, at the bottom on a phone; Escape,
  the cross or a tap outside closes it. Closing the card, following a link, opening the list or
  opening an item's page counts as opened (`atb-closed-new-<name>`) and clears the count. With
  nothing current there is no button at all, and without script or storage no card and no count.
Keep it rare: three at most, a few weeks each (`until`), only for things added to the site; a
changed time is a banner. Titles under 48 characters, text under 70; `check_notices.py` checks
that, the link and the image. **`"draft": true` shows an item only in a preview** (see "Drafts,
and the preview link"). The first two were both drafts, because Ali asked for it "just [on the]
preview link". **The graduation page's item went to everyone on 31 December 2026**, so the card
and the "What's new" button are on the public site until it runs out (31 January 2027). The
Seerah Nights lesson 2 item is still a draft: delete its `draft` line only once lesson 2 itself
is published.

**A jama'at time that moves gets the same banner by itself** (Ali, 9 November 2026: "if a
prayer time is going to change the next day, add a little pop-up warning that the user can X").
Nobody writes it: `js/main.js` (`timesChange`) reads `"was"` from `assets/prayer-times.json`
(see "Prayer times") and, the day before a change and on the day itself, shows the pop-up and
then the bar, named `times-<the day>` so each change pops up once on a device and is closed
once. It says which jama'at moves, to what and from what ("From tomorrow, Monday 16 November,
Isha jama'at is at 18:30 instead of 19:30"), in the 24-hour figures the prayer times use, and
links to the prayer times page. The figures come from the same file as the times, so they
cannot disagree, and with no data for tomorrow it says nothing. In winter Fajr's jama'at steps
most Mondays, so expect one most weeks. If a hand-written banner is current as well (the
clocks), the two pop up one after the other and both bars show; old `times-` names are cleared
from the device once their day has passed. To correct a wrong warning, correct the month's
typed sheet: the warning follows.

## Events

`events.html` renders two lists, both from JSON, neither typed into the markup. The homepage
also shows the three most recent events and the newest talks from the same files.

**Posters.** An event can carry `image` and `image_alt`: the masjid's own poster, copied into
`assets/events/<event-id>.jpg` at about 560px wide. Never hotlink Instagram (links expire and it
would contact a third party), never use a poster that shows a phone number or bank details
(the Qur'an Intensive poster was cropped to remove a volunteer's mobile), and prefer posters
to photographs of people. `check_events.py` enforces the location and the alt text.

**Regular classes live in the markup of `events.html`, under "Every week", not in `events.json`,**
which is for dated events. Seerah Nights comes first (newest; it has its own page, below), then
Riyadh al-Salihin (facts table); a hairline separates them. Under them, **"For sisters"**
(`events#sisters`, a cream band) holds the two sisters-only classes that have been announced, each linking to its page,
with a "Join the sisters' WhatsApp group" button (`/sisters`). Its book cover,
`assets/riyadh-al-salihin.jpg`, is a Wikimedia Commons photograph of the Dar Ibn Kathir edition
by the Commons user أبو آسر, licensed CC BY-SA 4.0, stored here at its native 490px rather than
hotlinked (the site loads nothing from third parties). The licence requires a credit. Since
22 October 2026 (Ali: no masjid's site puts a caption like that under a picture) it is not under
the cover: the cover links to its Commons page with the credit as its title, and the privacy
notice ends with a "Credits" line naming the photographer and the licence. Keep both, or drop
the picture: never the credit alone. Wikimedia rate-limited
this session's downloads (HTTP 429); the file came through the images.weserv.nl proxy. The homepage's "What's on" and the
prayer times aside carry a one-line mention that links to `events#weekly`. Since 8 December 2026
the homepage's "What's on" is a ruled list of the week's classes in day order (`.week-list`),
with the sisters' WhatsApp group link beside its heading. **Every class's day and time is written
in four places**: that list, the events page, the prayer times aside and the class's own page
(and the facts table), so a change of time means all of them; a class whose poster was made
here has it in `scripts/poster/<id>.json` as well, and the poster needs rebuilding. **The Saturday Riyadh al-Salihin
cannot keep ending at 17:30 for long**: Maghrib in Birmingham passes 17:30 around the third
week of February, so it will need a new time before then (ask the masjid).

### An event with a page of its own (/graduation-2026)

Built and published on 25 December 2026 (pull request 68) for Ali, who asked for a photo
gallery of the madrasah's graduation (Saturday 19 December 2026), the highlights film on the
same page, and a way in from the events page, and gave the go-ahead to publish the same day.

- **An event links to its page with two new fields in `assets/events.json`:** `page` (the
  page's clean address, e.g. `graduation-2026`) and `page_label` (the link's words,
  "Photographs and film"). `eventHtml` then links the title, adds the labelled link under the
  summary and sends the poster to the page; the homepage's feed links the title.
  `check_events.py` checks the page exists. Events without `page` are unchanged.
- **`graduation-2026.html`** (in `sync_chrome.py` under Events, and in the sitemap): the teal
  heading band, links to the page's parts, 23 photographs in four parts (the hall, recitation
  and talks, certificates and prizes, completing the Qur'an), then the film. The photographs
  are in `assets/graduation-2026/` (long edge 1920 at most, never enlarged) with 960px copies
  in `g/`, no camera data. Rows are `.grad-row` with `.g` figures: each carries `--r`, its
  width over its height, so a row's pictures share a height and **nothing is cropped**; on a
  phone a row wraps. All 23 open in the viewer as one set (`data-lightbox="graduation"`).
- **Faces yes, names no** (Ali, 24 December 2026; he confirmed the parents' permission on 23
  December). Every certificate whose name could be read is blurred in the photograph itself,
  and each was checked close up. No student or teacher is named in the copy, the alt text or
  the file names. The page carries the "Ask us to remove a photo" line.
- **The film** is the masjid's own two-minute reel, `highlights.mp4` (720x1280, 29.5MB, with
  sound), with `highlights.jpg` as its poster: a plain `<video controls preload="none">`, so
  nothing downloads until a visitor presses play, and nothing comes from a third party. It is
  **the one video with sound on the site**, against "Clips are silent loops" below, because
  Ali asked for the film to be watched on the page.
- The facts on the page (12 students completed the Qur'an, over 40 completed the Qaidah) are
  Ali's, 23 December 2026. Say "completed the Qur'an", never "memorised" or "hafiz".
- The event's card `assets/events/graduation-2026.jpg` and the link preview `-og.jpg` are the
  ceremony's banner over the stage, with nobody in them.
- **Ali's decisions, 25 December 2026:** the film is the reel as it is, certificate names
  showing ("show cert names"); the photographs keep their name blurs. The prizes for Islamic
  Studies are in his own words to camera on the day.
- **Raised with Ali before publishing and left as they are:** the film carries one teacher's
  name tag (he has seen the reel and liked it) and nasheeds with no permission on record;
  teachers and volunteers, Ali included, appear in the photographs unnamed. If any of them
  asks, take the picture out (the file, its `g/` copy and its `<figure>`) or swap the film.

### Classes with a page of their own (/seerah, /aqeedah, /names, /hifdh)

Seerah Nights came first (below); the sisters' Aqeedah class (`aqeedah.html`) and the Names of
Allah (`names.html`) followed on 8 December 2026, and the sisters' hifdh class (`hifdh.html`)
on 31 December 2026, built the same way, each at the address on its poster's QR code: **never
rename, move or redirect any of the four, and never make a folder with one of their names.**
One script in `js/main.js` serves them all. Each class has a file in **`assets/classes/<id>.json`**
(`seerah`, `aqeedah`, `names`, `hifdh`): `title`, `page`, `weekday`, either `"after": "isha"` (Seerah
Nights: the card shows that evening's Isha jama'at) or a `"time"` of its own (`17:30`; with
`"open_ended": true` the card says "From 19:00" for a class with no end time), an optional
`start` and `end`, `off`, `sessions` and, for Seerah Nights, `youtube` (the word that picks
its recordings off the channel). In the markup, `data-next-class="<id>"` marks a "Next class"
card, `data-sessions="<id>"` a catch-up list, and `.class-share` a share button.
**A class without a `start` shows only its day and time** ("Weekly / Every Saturday / At
17:30"), never a date. With a `start` the card shows the date of the next class, "Today" or
"Tonight" on the day (until 90 minutes after a fixed time), and weeks off. A start already past
is never shown, so it need not fall on the class's day; one still to come must.
**When a book or a series finishes** (the teacher's dates for the two sisters' classes came on
10 December 2026): `end` is the last class; `end_note` is the card's line about it, with
`{date}` where the date goes ("This book finishes on {date}."); and `ended` (`title`, `note`) is
what the card says once that class is over, **with no date, because nobody has given one**
("al-Aqidah al-Tahawiyyah is next / The date it starts is still to be confirmed."). When the
masjid gives the new start: set `start` to it, take `end`, `end_note` and `ended` out, and
change the book wherever it is named (the class's page: description, lede and "Book"; the events
page; "What's on"; the facts table; and the poster). **Ramadan:** the Aqeedah class and the
Names of Allah both pause for it and their pages say so; add the weeks to `off` once the masjid
gives them (it moves with the moon, about 8 February to 9 March 2027). Whether the hifdh class
pauses is not known: see "The hifdh class".

**The sisters' pages** say "Sisters only", send sisters to the sisters' entrance (facts table),
and put "Join the sisters' WhatsApp group" first; they have no catch-up list. **Their posters
went up on 9 December 2026** (Ali's final versions): `assets/events/aqeedah.jpg` and
`names.jpg` (560px, the events page), `-large.jpg` (1200px, the class's page and the viewer)
and `-og.jpg` (1200x630, the link preview). Before that a **title plate** stood in for each
(`.title-plate`: the heading band's teal, the Arabic title in gold-light under one
eight-pointed star, the English title, "For sisters"); its styles stay for the next class whose
poster is late. A new poster goes in the same way: the three files, the image in place of the
plate (copy Seerah Nights' markup), the page's `og:image`, and a look for phone numbers and bank
details first. **The QR codes on all four posters were decoded on 9 December 2026** and point
at `https://masjidattarbiya.org/seerah`, `/aqeedah`, `/names` and `/sisters`, all live. The
sisters' WhatsApp group poster (`sisters-whatsapp.jpg`, `-large.jpg`) is the third entry under
"For sisters" on the events page, with its own line: "A space for the sisters of our masjid to
connect, share and stay informed." On the events page each class's Arabic title has a line of
its own under the English one (`.weekly-ar`), as Ali's brief asked.

**The Names of Allah poster's time was redrawn on 31 December 2026.** The class moved from
19:30 to 19:00, so on the site's three copies (`names.jpg`, `-large.jpg`, `-og.jpg`) the printed
"7:30 PM" became "7:00 PM", by moving the poster's own figures (its second "0" is a copy of its
first; nothing else in the picture changed). Ali's 1600px original, and anything printed or
already shared, still says 7:30 PM: the designer's file needs the same change before the poster
is printed or shared again.

**The Aqeedah class's second poster, and the switch on 27 December 2026.** Ali's poster for the
next book, al-Aqidah al-Tahawiyyah, came on 11 December 2026 ("Sisters only, our next book",
every Saturday 5:30 PM with Macalin Abdullahi Hashi, "Following al-Wasitiyyah", no date; its QR
code decodes to `/aqeedah`): `assets/events/aqeedah-tahawiyyah.jpg`, `-large.jpg` and
`-og.jpg`. It is the one being printed; the al-Wasitiyyah poster is for online use until that
book finishes. The page changed by date, with nobody touching it (`data-until="2026-12-26"`
and `data-from="2026-12-27"`, see "New things" below): until 26 December the al-Wasitiyyah
poster was the page's poster and the new one sat under it in a cream "Next book" band
(`#next-book`; its `.next-book` styles are kept for the next time); from 27 December the new
poster took its place on the page and on the events page, the band went, and the Arabic title in
the heading band and on the events page became العقيدة الطحاوية. The lines that name the book
say both ("al-Aqidah al-Wasitiyyah until 26 December 2026, then al-Aqidah al-Tahawiyyah"), so
they were right either side of the date.
**One thing could not switch by itself: the page's `og:image`** (the picture WhatsApp shows for
the link). It was changed by hand from `aqeedah-og.jpg` to `aqeedah-tahawiyyah-og.jpg` on 27
December 2026, with its `og:image:alt`. **The markup was tidied on 31 December 2026**: the old
poster, the old Arabic title and the band were deleted from `aqeedah.html` and `events.html`, and
the new ones lost their `data-from` and `hidden`, so the pages read the same with or without
script and the search index no longer lists a band nobody sees. The old poster's three files
(`aqeedah.jpg`, `-large.jpg`, `-og.jpg`) are still in `assets/events/`, linked from nowhere.
Still to do once the new book has started: name only the new book.
**Two things about that poster to settle with Ali, both raised with him on 11 December 2026:**
the cover on it is a commentary, Sharh al-Aqidah al-Tahawiyyah by Ibn Abi al-Izz (the al-Risalah
edition), while the teacher said only "العقيدة الطحاوية", so the site names the text and never
the commentary until she says which she is reading; and the cover photograph came from the
SifatuSafwa bookshop's website, set so that the shop's watermark falls outside the frame. It is
the shop's photograph: ask the shop, or photograph a copy of the book, and swap the image if
either changes it.

**The hifdh class (/hifdh), made on 31 December 2026.** The sisters' organiser asked, through
Ali, for a poster for a hifdh class starting Thursday 7 January 2027, to be published by Dhuhr
on Friday 1 January; her details are in the facts table. Three things were made:
- **The poster was made here, not by a designer**, in the style of the sisters' posters, so its
  source is in the repository: `scripts/poster/hifdh.json` holds every word on it, and
  `python scripts/poster/build.py scripts/poster/hifdh.json` redraws it, writes the site's three
  copies (`assets/events/hifdh.jpg`, `-large.jpg`, `-og.jpg`) and the 1600x2000 poster to share
  (not kept in the repository), and reads the QR code back off each. A changed time or name is a
  one-line edit and a rebuild, never pixel surgery like the Names of Allah poster needed. Its
  photograph is the masjid's own (`assets/tour/mushaf.jpg`), softened so the verses cannot be
  read on a poster that may be thrown away. "Qur'an Hifdh Class" and the Arabic line are our
  wording, not the organiser's: she called it "the hifdh class".
- **`hifdh.html`** (in `sync_chrome.py` under Events) and `assets/classes/hifdh.json`: built like
  the Names of Allah page, fixed time, no end time, with `start` 2027-01-07, so the card says
  "First class, Thursday 7 January 2027" and moves on by itself each week. **Never rename, move
  or redirect `hifdh.html`, and never make a `hifdh/` folder**: the address is on a printed QR
  code.
- **The QR code points at masjidattarbiya.org/hifdh, never at the Google form**, so the poster
  does not change when the form does (as with `/books` and `/sisters`). Until the form's link is
  given the page says so twice: in the lede, because the poster says "Scan to sign up" and a
  phone's first screen shows only the heading band, and under "Signing up". **When the link
  comes:** put a "Sign up" button in the heading band under the lede (`<div class="btn-row
  hero-actions">`, as on `portal.html`; the form opens in a new tab), and reword the lede's last
  sentence and "Signing up". **For the privacy notice, ask first**: open the form, and ask who
  sees the answers and how long they are kept; then write a paragraph under "If you contact us"
  from the answer, on the model of the Slido one (the button opens a Google form, a separate
  service), and re-read the notice's short version ("The site asks you for information in one
  place only"). Nobody has said who reads the answers: never write that down as a guess.
  `privacy.html` is in the search index, so rebuild it and update the page's `lastmod`.
- **The builder refuses to draw a wrong poster**: it stops if the QR code's address is not the
  one printed under it, if that page does not exist, or if the photograph, the logo or any of
  the seven typefaces did not load. The review of 1 January 2027 found the footer's first words
  at 3:1 against the photograph and the caption 7px from the QR card: the shade under the footer
  was deepened and the card raised, before the poster was shared.
- **The teacher's name is written in**: `cells` in `scripts/poster/hifdh.json` (then rebuild,
  and send the organisers the new 1600px poster), `hifdh.html` (description, `og:description`,
  lede, "Teacher", the poster's alt text) and the facts table. A corrected spelling means all
  of them.
**It is live but not announced**: `hifdh.html` is `noindex`, out of the sitemap and the search
index, and linked from nowhere, because Ali had asked only for the poster and the organisers
were publishing it themselves. **On Ali's go-ahead, announce it the usual way** ("How to add the
next event"): an entry under "For sisters" on the events page, a line in "What's on" and the
prayer times aside, the sitemap (with a `lastmod`, and new ones for each page changed), the
`noindex` line out of the page, a rebuild of the search index (its `KEYWORDS` are already in
`build_search.py`; the page joins the index when it joins the sitemap), and "Also for sisters"
on the other two sisters' pages. **The lines that count the sisters' classes change too**: "Two
weekly classes for sisters only" on the events page and in the prayer times aside, "two classes
for sisters only" in the Seerah page's "Also at the masjid", "the other weekly class for
sisters only" on the Aqeedah and Names of Allah pages, "the two sisters-only classes" in these
notes, and "Not announced on the site yet" in the facts table. They are true until the first
class, Thursday 7 January 2027: if the go-ahead has not come by then, take the numbers out.
**After 7 January 2027** tidy the page's dated wording, which is stale though not false: delete
the `data-until` span in "When", make the card's written fallback "Weekly / Every Thursday /
From 19:30." as on `names.html`, and take "starting Thursday 7 January 2027" out of the
description, `og:description`, the lede and the share text. **Not known: whether it pauses for
Ramadan, and how long it runs.** The page says nothing about either, but with `"off": []` the
card goes on naming the next Thursday through Ramadan, so ask the organiser, through Ali,
before 8 February 2027; if it pauses, add those Thursdays to `off` and say so under "When". On
Thursdays the Names of Allah class is at 19:00 (its series ends on 7 January 2027) and this one
at 19:30.

**`/sisters`** (`sisters.html`) is not a page of the site but a forward to the sisters'
WhatsApp group invite: a meta refresh, then a script, and a button for anyone whose browser
stops. It has no header, is `noindex`, is left out of the sitemap and `sync_chrome.py`, and is
the only file that holds the invite, so every link on the site goes to `sisters`, never to
WhatsApp directly. Anyone with the link can ask to join, as with any poster: the group's admins
should keep WhatsApp's "Approve new members" on.

### Seerah Nights (/seerah)

**Live questions: masjidattarbiya.org/seerah/ask (15 December 2026). Switched off on 22
December 2026** (Ali, after Lesson 3, with two weeks off ahead: "close off the [Slido]... we're
not using that anymore"): `questions` was taken out of `assets/classes/seerah.json`, so the box
never shows and `/ask` says "Questions aren't open at the moment." Everything below still works:
to bring it back, put `questions` (`url`, `until`) back with a live Slido. Ali asked during the
second class for a way for the room to send questions to Ustadh Anas. They go through **Slido**
(a live list with upvotes, anonymous by default, no account needed to ask), in an event Ali
created and runs from his phone; nobody else can sign in to it. **It opens by itself during each
class and is closed the rest of the week** (Ali, 15 December 2026, after the class: "turn off the
Q&A because the lesson's ended"; he chose automatic each Tuesday). The Slido link and the day its
event ends are `questions` (`url`, `until`) in `assets/classes/seerah.json`. The box on the Seerah
page (`data-ask="seerah"`, written `hidden`) shows, and **`ask.html`** (at `/ask`) forwards to the
Slido, only on the class's day, not in a week off, from 30 minutes before Isha's jama'at until
three hours after it (`LATE_AFTER_ISHA`: the class has no end time, and Ali asked for none to be
shown), and only up to `until`, so nobody is sent to a closed event; otherwise `/ask` says the
questions open during the class. `questionsOpen` in `js/main.js` and the script in `ask.html`
make the same decision: change both together. **Ali's first Slido ended on 17 December 2026**:
when he extends it (in Slido, the event's dates) or makes a new one, set `until` (and `url`). **`/seerah/ask`**, the address said aloud in the class, is not a file: `404.html`
sends it to `/ask` (the `SHORT` map in its first script), because a `seerah/` folder could stop
GitHub Pages serving `seerah.html` at `/seerah`, the poster's QR code. **Never create a
`seerah/` folder.** On the Seerah page a cream box under the next-class card ("A question for
Ustadh Anas?", `.ask-box`) has an "Ask a question" button to `ask`. The privacy notice says,
under "If you contact us", that what people type goes to Slido and the person passing the
questions on. Slido is opened by choice, like a WhatsApp link, so the site still loads nothing
from it.

Built on 3 December 2026, when Ali gave the go-ahead with the final poster. **`seerah.html` is
the class's own page, at masjidattarbiya.org/seerah, the address printed as a QR code on the
poster: never rename, move or redirect it.** It is the place people go after a class to keep
up: the next class, what the class is and where, a WhatsApp share button and a "Copy the link"
button (the phone's own share sheet where there is one), the poster (it opens full size in the
viewer), and "Catch up", which lists anything shared from past classes, newest first. Ali asked
for notes and recordings to be possible without being promised, so the page says only that
anything shared is listed there; until something is, it says when the first class is, or that
nothing has been shared yet. **Do not name the book the class is studying.**

- **No time is typed anywhere.** The class follows Isha, so the "Next class" card (on the page
  and in the homepage's feature) works out the next Tuesday and shows that evening's Isha
  jama'at from `assets/prayer-times.json`, which comes from the masjid's printed sheet: change
  the sheet and the class's time follows. "Tonight" holds until three hours after Isha's jama'at
  (`LATE_AFTER_ISHA` in `js/main.js`: the class has no end time), then the card moves to the next
  week. With no time for that day yet it says the time goes up on the prayer times page the week before.
- **The card shows the lesson's number** ("Next class" with a teal "Lesson 3" beside it) and
  **sets out a break week by week** (Ali, 22 December 2026, the night of Lesson 3: the break
  "needs to be somewhere visible"): weeks off straight after the next class go in a cream box,
  "After tonight, two weeks off", one row a week ("No class") down to the class it ends with
  ("Back for Lesson 4, in sha Allah"); during a break the same box says "On a break" over the
  weeks left and the class it ends with; any other week off within a month is a line of its own. All of it comes from `off`, on the page
  and in the homepage's feature, and goes by itself once the break is over.
- **`assets/classes/seerah.json`** (until 8 December 2026 `assets/seerah.json`) holds `start` (2026-12-08), `weekday`, an optional `end` (once the
  series finishes, the card says so), `off` (Tuesdays with no class: `date` and an optional
  short `note`; the card skips them and says so up to a month ahead; **29 December 2026 and 5
  January 2027 are off**, Ali, 15 December), `numbered` (below), `questions` (above) and
  `sessions`, what was shared from each lesson.
- **"The lessons"** (`#lessons`, which was "Catch up" until 15 December 2026) lists each lesson in
  order, "Lesson 1" and its date, each with its own link (`seerah#lesson-2`), so someone who
  missed a Tuesday can find it. **With `"numbered": true` the list builds itself** (since 22
  December 2026): every Tuesday from the start that is not in `off` is a lesson, numbered in
  order, down to the next one, which is marked with a gold "Tonight" (or "Tomorrow", or "Next
  class") and its time. **So a Tuesday with no class must go in `off`, or it is counted as a
  lesson** and every number after it is wrong. A session in `sessions` adds what was shared, by
  its `date`: `lesson` (its number, which `check_events.py` checks against the count), then any
  of `title`, `summary`, `clips` (YouTube links), `notes` (a PDF in `assets/seerah/`). A lesson
  with nothing shared says, in one plain line, "Short clips from this lesson are being edited
  and will be uploaded soon, in sha Allah." (Ali asked for that in place of the "Clips being
  edited" chip with its turning ring, which he found silly.) `pending` is no longer needed.
  **The masjid is not sharing full recordings of the lessons for now, only short clips, which
  are being edited** (Ali, 15 December 2026, after a sister asked when the recordings would be
  out); the section said so in a line until 25 December 2026, when Ali asked for that sentence to go; the clips are kept on this site (`films`, below).
- **"Bring a pen and paper"** (`#notes`), a cream band between the class and its lessons (Ali,
  22 December 2026): to take notes, since there is usually a short quiz at the end of the
  lesson. Under it, a saying on writing knowledge down, which Ali asked us to find (22 December
  2026): **Anas ibn Malik to his sons, "يا بني قيدوا العلم بالكتاب", "My sons, bind knowledge
  by writing it down"**, cited to Abu Khaythama's Kitab al-Ilm (no. 120, through his grandson
  Thumama ibn Abdullah ibn Anas; al-Mu'allimi: its narrators are trustworthy; al-Bayhaqi in
  al-Madkhal says the version raised to the Prophet ﷺ is the weak one, so it stands as Anas's
  own words). Two better-known lines were left out on purpose: "العلم صيد والكتابة قيده"
  ("knowledge is game and writing its fetter") is credited to al-Shafi'i, but no early source
  confirms the attribution; and the same words as Anas's credited to Umar ibn al-Khattab (al-Darimi
  514) have a weak chain. Never put a saying on the site under a name its sources don't support.
  Ali has transcripts of each lesson and will send them: the lesson titles and details stay off
  the page until then. **Next: an overview and a short interactive quiz for each lesson**, which
  Ali announced in the class (tonight's quiz questions on the site, and a live quiz from the next
  class "so brothers and sisters alike can take part", put together with Ustadh Anas); a
  lesson's space on the page has room for both. **A YouTube video with "Seerah" in its title
  (`"youtube": "seerah"`), published from the start date, files itself under the lesson its
  title names ("Lesson 2")**; one with no lesson number is listed after the lessons as "Posted"
  on the day it went up. `check_events.py` fails, for every class file, on a date that is
  not the class's weekday, a time that is not HH:MM, a class with both or neither of `after` and
  `time`, a session in the future or sharing nothing, a session that is not one of the class's
  Tuesdays or whose lesson number disagrees with the count, a recording that is not YouTube, a
  missing notes file, and phone numbers, emails or bank details in any text.
- **Drafts, and the preview link (25 December 2026).** Ali asked for a link on the masjid's own
  address that shows work waiting for approval, to send to the people reviewing it, while
  everyone else sees the page as published. `DRAFTS` at the top of `js/main.js` is true on a
  device that has opened any page once with `?preview=<the word written there>` (remembered in
  `localStorage` as `atb-drafts`; `?preview=off`, or the "Leave the preview" link in the cream
  line at the top, undoes it). In a preview a class page reads `assets/drafts/<id>.json` in
  place of `assets/classes/<id>.json` (and falls back to it where there is no draft), and any
  element marked `data-drafts="show"` (written `hidden`) is shown while `data-drafts="hide"` is
  hidden, so a sentence can have its published and its draft wording side by side in the markup.
  **It hides, it does not protect:** the draft file and its clips are public files in a public
  repository and the word is readable in the script, so nothing goes in a draft that must not
  be seen at all. This word is a different one from the maintenance notice's (`js/gate.js`).
  `check_events.py` checks a draft like a published class file and fails if it differs from
  the published one in anything but `sessions`. **To publish a draft:** move its `sessions`
  into the published file (for Seerah Nights, `DRAFT = False` in the lessons script, which
  is kept outside this repo), delete the draft, and make the `data-drafts="show"` wording
  the page's own. **Now in draft, and nothing else is:** Seerah Nights lessons 1 and 2
  (titles, summaries, key points, quizzes), lesson 2's six clips and its "What's new" item,
  waiting for Ustadh Anas's review and Ali's yes. The Seerah page's sentence about its lessons
  is the one `data-drafts` pair left in the markup.
- **Published from the preview on 31 December 2026.** Four things were preview-only from 26
  December 2026 until Ali said to publish everything except Seerah ("the what's new, the search
  tab, everything that we discussed except for the Sirah and anything related to that"). Each
  is now the site as everyone sees it:
  - **Registering without the portal.** Ali: the parent portal and login "won't be going ahead...
    for now, they will be registering their children the normal way". Every "Parent login" and
    "Parent portal" is "Register a child", and `portal.html` is the "Register a child" page
    (see "Registering a child" under Madrasah Al Furqan). What "the normal way" is beyond
    WhatsApp, phone and in person has not been confirmed: ask Ali before adding detail.
  - **View-only videos.** Ali: videos "should not be downloadable". Every `<video>` gets
    `controlslist="nodownload noremoteplayback"` and no picture-in-picture, and a right
    click, long press or drag on a video (or a clip's link) does nothing (the block after
    `DRAFTS` in `js/main.js`). **This removes the ordinary ways of saving a video; it cannot
    make saving impossible**, and Ali has been told so: the browser must be sent the file to
    play it, the address is in the page for anyone who looks, and this repository is public.
    Real protection means a paid streaming service with DRM (a third party, against "no third
    parties") and a private repository, and even then a screen can be recorded. Never describe
    the videos as impossible to download.
  - **Search.** "Search" in the top bar (the magnifier alone on a narrow bar; first in the menu
    at 800px and under; the "/" key) opens one box with results under it. It reads a plain
    file, so nothing typed is sent anywhere: `assets/search.json`, made by
    **`python scripts/build_search.py`** from the pages' headings and words, the events, Our
    Story's confirmed milestones, the madrasah's groups and the lessons (a lesson is also found
    by its key points and clip names). **Only a preview reads `assets/drafts/search.json`**,
    the site as the preview shows it: it holds the draft lessons, so the search block's `load`
    must never hand it to everyone. **Run the script after changing a page's words, an event, a
    milestone or a lesson**: `build_search.py --check` is one of the checks and fails on a
    stale file. **The index reads the markup as it is written, never the date**: something
    marked `data-until` stays in it after its day, and something written `hidden` for a
    `data-from` stays out, until the markup is tidied (a build that looked at today's date
    would go stale by itself). So delete expired markup. A line set above its heading (a
    weekly class's day and time, `.weekly-when`) is filed under the heading after it (`ABOVE`
    in the script); it was once filed under the class before, which gave the Aqeedah class
    the Names of Allah's Thursday. Other spellings ("jummah", "namaz", "madrassa") are the `SAME` list in
    `js/main.js`; other words for a page are `KEYWORDS` in the script.
    **Near misses and Arabic (Ali, 26 December 2026).** A word nothing on the site begins with
    is compared by how it sounds (`sound`) and by slips of a letter (`near`) with the words the
    site uses, and the list then says "Showing results for ...". A whole word that is close
    comes before the front of a longer one: "dhur" once found "Thursday" (it sounds like the
    start of it) and now finds Dhuhr. After touching `near`, try a list of misspellings. Arabic is folded like the
    English (no vowel marks, no "al-") and the common words are in `SAME` beside their English
    ("صلاة" finds what "prayer" finds); each page's Arabic titles are in its entry's keywords.
    **Choosing a result opens its page at the top and scrolls to the lines that matched**, lit
    for a moment (`seek`, `spot`, `land`; `.search-found`). The search is handed to the next
    page in the tab's `sessionStorage` (`atb-find`), never in the address.
  - **No "To be confirmed" labels on the madrasah page, and Group 4 is "Older boys"** (Ali, 26
    December 2026: the stickers are "annoying", and "I don't think we have men"). See "Madrasah
    Al Furqan": **nothing was newly confirmed**, the page just no longer labels what it does
    not know, and it still must not state it.
- **A lesson's key points and quiz (drafted 25 December 2026, DRAFT until Ustadh Anas has
  reviewed them and Ali says publish).** Ali, 25 December 2026: no full-length lecture goes
  online, because a long recording can be cut up and taken out of context; each lesson gets a
  title, what it covered, its key points, short clips and a short multiple-choice quiz whose
  order changes every time and which shows a score at the end. A session in `sessions` can
  carry `points` (a list of sentences, shown under a "Key points" link that opens in place)
  and `quiz`: a list of questions, each with `q`, `options` (3 or 4 answers), `answer` (the
  place of the right one, 0 for the first), `why` (a line shown once it is answered) and
  `source` (where the answer was checked; required, and shown under the answer). `quizRun` in
  `js/main.js` shuffles the questions and each question's answers on every start, shows one
  question at a time, marks the right answer in words as well as colour, and gives the score
  with "Try again". Nothing is stored or sent. The answers are in the JSON for anyone who
  looks: it is for learning, not for prizes. `check_events.py` checks the shape, refuses an
  answer that leans on its place ("all of the above") and a question with no source. A lesson
  with no clips still says its clips are being edited, whatever else it has. **A lesson's own
  short clips are `films`** (drafted 25 December 2026): a list of `title`, `src` (an MP4 under
  `assets/seerah/lesson-N/`), `poster` (a JPEG beside it) and `length` ("3:27"). They show as a
  row of upright videos that scrolls sideways (`.films`), each a plain `<video controls
  preload="none">`, so nothing downloads until a visitor presses play, and starting one pauses
  the others. They have sound, like the graduation film, because Ali asked for the clips to be
  watched on the page and not on YouTube. Each is 720x1280 and under 31 MB; `check_events.py`
  checks the files exist and refuses one over 95 MB (GitHub refuses 100 MB). **Every quiz
  answer and key point is checked against a named source (the Qur'an, a hadith collection by
  number, or Ibn Hisham's Seerah) before it goes in**; the lesson text is written from the
  masjid's own transcript of the lesson, which is not in this repo.
- **The address works however it is typed.** GitHub Pages serves `seerah.html` at `/seerah`
  only; `/seerah/`, `/Seerah` and `/SEERAH/` (and the same for `/aqeedah`, `/names`, `/hifdh` and
  `/sisters`) reach `404.html`, whose first script retries the
  address without the slash at the end and in lower case, then gives up (see "Addresses are
  clean"). Checked live on the day.
- **The poster** is in `assets/events/`: `seerah-nights.jpg` (560px, the thumbnails),
  `seerah-nights-large.jpg` (1200px, the page and the viewer) and `seerah-nights-og.jpg`
  (1200x630, the poster on a blurred copy of itself, for the link preview WhatsApp shows). It
  shows no phone number or bank details. Its alt text gives no clock time, on purpose: the time
  on the poster (6:30pm) moves with Isha, and `check_facts.py` blocks a prayer time in copy.
- **Where it is announced:** the homepage's feature (below), "What's on", the events page's
  "Every week", the prayer times aside, and a "New" label beside Events in the menu.

**New things, and how they go away by themselves.** Anything with `data-until="YYYY-MM-DD"` is
removed by `js/main.js` after that day (Birmingham time), and anything with
`data-from="YYYY-MM-DD"` (written into the page with `hidden`) appears on that day; a pair of
them swaps one thing for another on a date, as the Aqeedah class's posters did; **once
a date has passed, delete what has gone from the markup and take `data-from` and `hidden` off
what has come**, because the page without script and the search index both read the markup. Marked
`data-until`: the "New" label beside Events
(`.nav-new`, in `partials/header.html`), the one on the events page (`.new-chip`) and the
homepage's feature (`.feature`), all set to **2027-01-31** for Seerah Nights. The feature sits
under today's prayer times: the poster, what the class is, and the live next class with a
"Find out more" button; it is white and still, nothing pops up or moves, as Ali asked ("not an
announcement... not so distracting"). To feature the next new thing, change its contents and
date; to keep Seerah Nights featured longer, change the dates. Without script the labels and
the feature stay, so delete them from the markup once their date has passed.

**How to add the next event.** A one-off, dated event (a conference, a youth night, Eid) is an
entry in `assets/events.json`, with its poster at `assets/events/<id>.jpg` about 560px wide
(see "Posters"); the events page and the homepage list it by themselves. A new weekly class is
an `<article class="weekly-class">` under "Every week" (or "For sisters") in `events.html`
(copy one that is there), plus a line in "What's on" and the prayer times aside, and a row in
the facts table. A class that needs a page of its own starts from a copy of `aqeedah.html`
(fixed time) or `seerah.html` (after Isha, with catch-up) and a new `assets/classes/<id>.json`;
the script needs nothing new. Add the page to `sync_chrome.py` (and `ACTIVE_AS`) and to
`sitemap.xml`. A short address for a poster that points somewhere else, like `/sisters`, is a
copy of `sisters.html`.

**`assets/events.json` is written by hand and reviewed before it is published.** That is
deliberate and should stay that way. Everything on it carries an `evidence` field saying how we
know the event happened; `scripts/check_events.py` fails the build if one is missing.

Where the current entries came from, so nobody has to re-derive it:

- Most are quoted from the masjid's own Instagram announcements, now pulled through the API into
  `staging/instagram.json`.
- **One** is transcribed from a poster by the volunteer who built the first version of this site:
  the December 2023 Winter Conference. It predates the Instagram account, whose first post is 18
  March 2024, so there is no second source for it. Two others that rested on transcriptions - the
  January 2025 Winter Conference and the February 2025 Objectives of Fasting - have since been
  confirmed against the masjid's own posts, which also proved the transcriptions were accurate.
- Eid entries carry a month and no day where the announcement gave prayer times but never a
  calendar date. Do not fill those in by calculating Eid yourself - it moves with the sighting
  and with what the masjid decided that year. Eid al-Fitr 2026 now has its day because the
  masjid's own poster in that post states it: Friday 20 March 2026.

**Three traps, all of which have already been hit once:**

1. **A post's date is not the event's date.** Captions say "Saturday 11th April" with no year, and
   some give a time and no date at all. Nothing about this is machine-readable, which is the main
   reason the events list is not automated.
2. **A third of the best event posts come from a different account that is still the masjid's.**
   Both Youth Nights and the January community evening were posted by **Al Kissaii**, which is not
   an outside partner: the masjid runs it as its programme for teens and older children. Treat
   the two as one organisation under different names, credit the right one, and never describe
   them as a partnership. **Al Furqan** was treated the same way until November 2026; it is now
   the madrasah of its own charity (see "Madrasah Al Furqan"), so credit it by name. The events
   that came from those accounts carry a `credit` line saying which programme ran them.
   Note this also means the Instagram API, which returns only the masjid's own account's media,
   will miss anything posted under the Al Kissaii or Al Furqan accounts.
3. **Captions contain things that must not be republished here.** The summer course post carries a
   volunteer's mobile number and the Ramadan appeal carries the charity's sort code and account
   number. On the masjid's own Instagram that is its choice. Mirrored onto this site, next to a
   donate page and indexed by search engines, it becomes a fraud risk. `check_events.py` blocks
   bank details, phone numbers and email addresses in event copy.

### Recordings from YouTube

The site calls these "recordings", not "talks": the channel carries recitations and prayers
(a Tahajjud recording, for one) as well as lectures, and labelling a prayer a talk was wrong.

`assets/youtube.json` and `assets/youtube/*.jpg` are refreshed nightly by
`scripts/fetch_youtube.py` (`.github/workflows/youtube.yml`, 03:40 UTC). **This needs no API key,
no login and no secret** - the channel's Atom feed is public. Channel `UCHTSGHCZzLQVVjYPDMlnMlg`.

Four things that script is careful about, each for a reason worth keeping:

- It **accumulates by video id**. The feed only returns the newest 15, so a wholesale overwrite
  would silently drop older talks once the channel grows past fifteen.
- It sorts on `published`, never `updated` - `updated` changes whenever YouTube touches metadata.
- It **downloads thumbnails into the repo**. Hotlinking `i.ytimg.com` would make this the only
  page that contacts a third party, which the privacy notice explicitly denies. Note that YouTube
  answers a missing thumbnail size with HTTP 404 *and* a grey JPEG body, so the script checks the
  status code and the byte size.
- It **drops video descriptions entirely**, for the same bank-details reason as above.
- Do not move the cron into 09:00-12:00 UTC: Google's feed endpoint has been throwing intermittent
  404s and 500s in that window since late 2025.

### Instagram sync

`scripts/fetch_instagram.py` + `.github/workflows/instagram.yml` (04:10 UTC) pull the masjid's own
posts into **`staging/instagram.json`**. `_config.yml` excludes `staging/` from the built site and
`events.html` never reads it, so **this publishes nothing**. A person moves an entry into
`assets/events.json`, with a real event date, to publish it. That gate is the whole point: the API
returns when a post was made, never when the event happened, and captions say things like
"Saturday 11th April" with no year.

Needs one secret, `IG_TOKEN`, with scope `instagram_business_basic` (read-only). App
`1536463652013581`, account `17841465709272542`, unpublished, the account holds the Instagram
Tester role. The token is long-lived but finite: the job calls `refresh_access_token` each night,
prints the days remaining, and **deliberately fails when under 14 days** so the failure email
arrives while there is still time to replace it. If Meta ever returns a *different* token string,
the job says so - it cannot write a new value into the secret by itself.

Captions are redacted on the way in (sort codes, account numbers, phone numbers) and
`check_events.py` blocks the same things on the way out.

Images are downloaded immediately because Instagram's `media_url` links expire within hours.

### What was deliberately not automated, and why

Researched properly in September 2026; do not redo this without reading it.

Confirmed from Meta's documentation in September 2026: **"Instagram API with Instagram Login"
does not require a Facebook Page to be linked to the account.** Nobody needs to create a Facebook
account or link Pages to make this work, and nobody should create a throwaway one to try.

| Route | Verdict |
|---|---|
| YouTube Atom feed | **Built.** No credentials, nothing expires. |
| Facebook Page | **Rejected on content, not plumbing.** The Page has 7 followers and 5 public items, the newest from May 2023, and not one is an event. A never-expiring Page token is genuinely obtainable, so revisit only if the masjid starts posting there. Also: a *second* Facebook page for the masjid ranks higher in search - somebody should work out which one is real. |
| Instagram API with Instagram Login | **Built, staged not published** - see the Instagram sync above. Confirmed in practice: the dashboard token is long-lived (the first run reported 59 days left) and no App Review, Page or business verification was needed. **Known problem:** each nightly refresh returns a *different* token string, and the job cannot write that back into the repository secret, so the stored token still dies on its original 60-day clock. Either add a fine-grained PAT with Secrets write so the job can rotate it, or replace the token by hand when the job starts failing at 14 days. |
| Scraping Instagram with a login | **Rejected outright.** Anonymous requests for this account already return HTTP 429, instaloader's own issue tracker shows logged-in sessions hitting 429s and `feedback_required` blocks, and Meta's terms make automated collection grounds for disabling the account. The masjid's account is worth more than the feature. |

**Never accept a password for any of these.** If a token is ever needed it is created by the
account owner and pasted by them into the repo's Settings > Secrets and variables > Actions. It
does not go in a file, a commit, or a chat message.

## Our Story (the history timeline)

`history.html` renders `assets/history.json`. It is **in the nav and the sitemap** as "Our
Story", modelled on Green Lane Masjid's two-part history (the building, then the mosque), with
each milestone tagged by strand (`charity`, `building`, `learning`, `community`) and filter
buttons for each.

**A written history, read in one direction** (rebuilt 21 October 2026 at Ali's request; he
found the timeline with its gold spine, dots, rolling year and sticky rail looked like every
AI-made timeline, and that it jumped about in time). It is laid out the way a local history
would be printed, after East London Mosque's history of the London Muslim Centre and Green
Lane's history of its building: the year in the margin, a short account, an archive
photograph at its own shape with its caption, the source in small type, hairlines between
entries. **No spine, no dots, no cards, no strand pills, no rail, and nothing moves.** The
heading band is unchanged (Ali likes it). Under it, a line of links to the three chapters and
the strand filters as quiet text buttons (the current one in bold with a gold underline, as in
the main menu).

**Three chapters, in the order things happened:** Garrison Lane (الجذور, the roots), Revesby
Walk (الدار, the house) and Today (اليوم). They live in `chapters` in `history.json`, each
milestone names its `chapter`, and **the file keeps the milestones in date order**: the page
renders them in that order, so keep new ones in their place. Chapters are labelled by the year
they start ("From 2004", "From 2019", "From 2023"), never with an end year: nothing on record
says when Garrison Lane ended (the accounts give it as the principal office until March 2022,
and the move and the last prayer there are open questions). Each chapter opens with its Arabic
name over its English one, as in the heading bands, its introduction, and its photograph
beside them on a wide screen.

**Asides.** A milestone with `"aside": "<line>"` is set apart in a plain white box under that
line, and consecutive milestones with the same line share the box. Two runs use it: the
building's own past ("On Revesby Walk, before it was ours": the unknown years before the club,
and the Vauxhall Sports and Social Club from October 2007), placed at 2007 in the Garrison Lane
chapter; and "Looking back at Garrison Lane" (the "To 2022" entry that closes the Revesby Walk
chapter). They are how the page tells the building's story and looks back without jumping
about. One line was trimmed in the rebuild ("This is the turning point of the whole story.",
dramatic copy); every other word, ask and source is as it was.

Milestones and chapters can be linked to directly: `history#m-madrasah`, `history#revesby`.
One with no known chapter still shows, in a group at the end.

**Only what is known is shown** (Ali, 22 October 2026). Milestones with `"status": "unknown"`
stay in `history.json` with their `asks`, but the page leaves them out until the people who
were there have answered: the plan is to sit down with the original teachers (an interview
sheet in date order, with a request for old photos and permission to use them, was written
for that). The page used to show them as dashed "unfinished page" cards with their questions
and an "I remember this" button, and every entry ended with its source; Ali found both
cluttered. Now each entry is a year, a heading, a paragraph and sometimes a picture, one line
under the story says where the dates come from, and the single "Were you there?" band at the
end does the asking. `source` and `asks` are still required in the file: they are how we know,
and what to ask. To publish an answered one, give it a year, a `source`, set `status` to
`confirmed` and delete its `asks` list.

**What is evidenced.** Researched properly on 7 October 2026 from official records. Read this
before redoing it.

- Declaration of Trust dated 3 September 2006, as the Somali Education and Cultural Centre
  (Charity Commission register). Registered 2 June 2011, number 1142204. Governing document
  amended 5 March 2021. **The registered name today is Kowneyn Education and Cultural Centre**;
  an earlier draft wrongly said 2021 renamed it "Attarbiya Masjid and Kowneyn Community Centre".
- The governing document's area of benefit is **Bordesley Green**. The charity's own accounts
  (downloadable from the register) give its principal office as **The Garrison Centre, 106
  Garrison Lane, B9** up to 2021/22, and 2 Revesby Walk from 2022/23.
- **The building was the Vauxhall Sports and Social Club, not a pub.** Companies House has a
  "Vauxhall Sports and Social Club Community Interest Company" (06409217) with its registered
  office at 2 Revesby Walk, incorporated October 2007, dissolved June 2010. The masjid's own
  earlier website (kowneyn.org) says the same.
- **The pub was a different building.** The Ashted Hamlet stood on Revesby Walk from 1966 to
  1997 and was demolished around 2007, replaced by a community resource centre
  (closedpubs.co.uk, Birmingham History Forum). That is where the "it used to be a pub" memory
  comes from. A 2005 forum post also places the East Birmingham Constitutional Club ("the
  Conservative club") "at the top of Revesby Walk"; whether that was the same building as the
  Vauxhall club is an open question on the page, not a fact.
- **June 2019: the charity acquired 2 Revesby Walk.** HM Land Registry's price paid data records
  a sale of 2 Revesby Walk on 14 June 2019, and every balance sheet from 2020/21 lists "land and
  buildings" at exactly that price. The site does not publish the price.
- The accounts show heavy spending on "premises repairs and renewals" in each year from
  2020/21 to 2022/23: the conversion into a masjid.
- Registered activities: after-school club and supplementary education. Policies on file include
  safeguarding, complaints, and bullying and harassment. Not recognised by HMRC for Gift Aid, so
  never mention Gift Aid on the donate page.
- The Winter Conference of December 2023 (poster), the Instagram and YouTube accounts in March
  2024, the summer Qur'an Intensive of 2025 (Instagram).

**Three loose ends for the trustees, found along the way, none of them published:**

1. The register's governance page says the charity "does not own and/or lease land or
   property", which contradicts its own accounts. The next annual return should correct it.
2. The accounts call the building "freehold"; Land Registry records the 2019 sale as leasehold.
3. A separate company, Kowneyn Community CIC (15241519, incorporated 27 October 2023), is
   registered at 2 Revesby Walk. The site does not mention it; worth knowing it exists.

The accounts also show the building was partly funded by loans from members, still being
repaid. That is the community's business, not the website's.

**The masjid's own archive (13 October 2026).** The vicarage gave the masjid an external
drive: 133GB of backups from the Garrison Lane years, 2004 to 2024. Ali holds the copy
on his own computer (`Documents\Attarbiya archive\`, with a catalogue and a private
`findings.md`). **None of it is in this repo, and none of it ever goes in**: it holds pupil
registers, fee and donor lists, bank details, other people's private papers and hundreds
of photos of identifiable children. What it established, now on Our Story:

- **The madrasah came first.** Madrasah Al Furqan moved into the Garrison Centre, 106
  Garrison Lane, Bordesley Green B9 4BS, in December 2004 with about 50 children.
- **The masjid opened there in January 2007** as Masjid Dar al-Tarbiya (SOS Education
  Organisation's description of the centre; the masjid's own 2012 appeal leaves the year
  blank, so the page asks whether it is right).
- **Where "Attarbiya" comes from:** the charity's letterhead gives its Arabic name as
  دار التربية والثقافة الصومالية, Dar al-Tarbiya wal-Thaqafa al-Somaliya.
- From April 2007 the charity used the Garrison Centre under a licence from SOS Education
  Organisation, which held the lease from Birmingham City Council.
- First youth conference 16 April 2011; **Al Furqan and the masjid's own school became one
  school on 1 July 2012**; Ramadan tafsir, iftar, tarawih and i'tikaf; Eid prayers in
  Garrison Lane park; "Al-Kownayn Centre" (Masjid Dar-Attarbiyah & Madrassa Al-Furqan) by
  June 2014, the earliest use of the Kowneyn name found.

**Never published from the archive:** rents, lease terms and negotiations, the takeover and
purchase figures, fundraising amounts and appeal targets (they would reveal the 2019
price), loans, pupil numbers claimed in appeals (800, 900, "largest in Europe"), and the
Garrison Centre building's age (the archive contradicts itself). An archive source is cited
on the page as "in the masjid's archive", never by file path. One 2014 letterhead misprints
the charity number as 11442204; never copy a number from the archive. Photos of children from
the archive stay held back: the opt-out approach in "Photographs" covers the October 2026 shoot,
where the children took part knowingly, not pictures taken years ago.

**Archive pictures on the site** (`assets/history/`, resized, camera data stripped): the
Garrison Centre outside (chapter one; the original has a damaged strip along the bottom,
cropped off), the Al-Kownayn logo (2014) and an earlier Al Furqan logo, the logos shown whole
(`image_fit: "contain"`). The prayer hall and a corridor (November 2012) and a still from the
January 2014 film were taken off on 22 October 2026 as too low in quality; they are in git
history and the archive, and better photos of the Garrison Lane years are one of the things to
ask the original teachers for. **Held back on purpose:** two class photos of
children seen from behind (wait for a parent's written yes), a 2010 whiteboard lesson whose
content is not right for the masjid's public site, a 2010 poster for an SOS Education
Organisation event (not the masjid's, and it carries phone numbers), and pages of a
2012 fire engineers' report (a third party's photographs).

**Nothing on the page animates, on purpose.** Earlier versions revealed cards on scroll, tilted
them in depth, lit the chapter introductions word by word and filled a spine with gold; every
one of those had to be made to fail visible, and together they were what made the page look
templated. If motion ever comes back, the old rule stands: never start anything at
`opacity: 0` waiting for an observer. The rendering is a few dozen lines in `js/main.js`; no
animation library (it would load from a third party, which the privacy notice rules out).

**Photographs:** use Street View history for research only. Publishing Google imagery breaks
their terms, and embedding it live would break the site's no-third-parties promise.

## Madrasah Al Furqan

`madrasah.html` is the madrasah's home, and `portal.html` its "Register a child" page (until 31
December 2026 the front door to a parent portal, which is not going ahead for now).
Both carry the site's shared header and footer, plus the madrasah's sub-navigation strip (its
logo, which links to `madrasah.html`, and its sections). **Their pages use the masjid's teal
like every other page**; the madrasah's own colour appears only in its logo. An earlier version
gave the madrasah brown heading bands and its own header, and the masjid found the jump from
teal to brown and back confusing.

**It is run by its own charity, Furqan Help the Children Trust (1140799), and teaches at the
masjid** (Adam Ise, the trust's chair, 7 and 18 November 2026; checked on the register). Until
then the masjid had asked for it to read as part of the masjid, "not a separate organisation",
and the site said so; that went on 20 November 2026. The pages now say it has a charity of its
own and holds its classes in the masjid's building: the madrasah page's "Under one roof"
section ("A charity of its own, at the masjid", with the register link), the homepage's
madrasah band, the Visit page, the portal's description, the privacy notice (the trust is
responsible for what parents give the madrasah) and the footer's madrasah column. Never call it
a partner, and never say it is the masjid's own madrasah. The design stays the same: one header,
the masjid's teal. **The trust's entry on the register still gives an old address in Small
Heath, a hotmail address and a mobile** as its contact details, and declares no policies; none of
them go on the site, and the trustees should update them. History is unchanged: Al Furqan and
the masjid's school did become one school in July 2012.

- **The name** is Madrasah Al Furqan (مدرسة الفرقان), taken from its logo. Use "Al Furqan" as
  the short form.
- **Confirmed by the madrasah (9 October 2026, Malim Husain):** five groups, six days a week,
  **no classes on Friday**; the timetable in the facts table above. Children learn the Qaidah,
  then the Qur'an, and tarbiyah. The minimum age of 6 was confirmed on 7 October.
- **What the classes cover (Ali, 22 October 2026):** the older children are doing fiqh and Ali's
  class adab and akhlaq. The madrasah draws on a published tarbiyah curriculum with five
  subjects (iman and tazkiyah, the Qur'an and its meaning, fiqh and worship, adab and akhlaq,
  and the sirah and stories) and means to cover all five in time, but not yet. **Never name the
  curriculum or its publisher**, and do not list the five subjects as if they were all taught
  now; keep it general ("lessons in fiqh and in adab and akhlaq as well").
- **Still unknown, and so left out** (see Rule 1): which ages go in Groups 1 to 3, the term
  dates, places and fees. Until 31 December 2026 each was a flagged placeholder in
  `assets/madrasah.json` with a "To be confirmed" label, and the page carried a draft notice;
  Ali found the labels "annoying" (26 December 2026), so the flags, the labels and the notice
  went. The file now has no placeholder flags and `"provisional": false`: Groups 1 to 3 say
  "Children", places "Ask us which groups have places.", fees "Ask us on WhatsApp.", and the
  term list is empty, so the page asks parents to ask on WhatsApp. **Nothing was newly
  confirmed, and the page must still not state any of them**: no age, date or fee goes in until
  the madrasah gives it. **Term dates and resources are never shown as placeholders** (Ali, 22
  October 2026, before the site opened): the sample term dates put a half term in the coming
  week, which a parent could have acted on, and the sample resources did not exist. The script
  would still put a "To be confirmed" label on an item marked `"placeholder": true`, and
  `check_madrasah.py` fails on one while the file says it is final: do not add one, leave the
  detail out. There is no draft of the file any more; the script, the check and the search
  index read only `assets/madrasah.json`.
- **The logos** are in `assets/furqan/`: `madrasah-al-furqan-brown.png` (Arabic with "MADRASAH
  AL FURQAN" underneath) and `madrasah-al-furqan-navy.png` (bold, Arabic only). They were cut out
  of screenshots onto transparent backgrounds, and are small (175 and 507 pixels wide), which
  made them blurry on phones. **The CSS now uses `.svg` files traced from those PNGs** (potrace,
  8x and 4x upscaled, then smoothed), which stay sharp at any size; the PNGs are kept as the
  source. If the madrasah has the original artwork (a real SVG or a large PNG), replace the SVGs
  with it at the same names, which is still worth asking for. They are used as CSS masks
  (`.furqan-logo-brown`, `.furqan-logo-navy`), so one file gives every colour. Under the navy
  logo the English name is set in type, because that logo has none. Mask widths are fixed in
  pixels on purpose: the logo sits in a shrink-to-fit box where a percentage width resolves to
  nothing and the logo silently disappears. The arch's padding is in pixels for a similar
  reason: percentage padding resolves against the grid column, not the arch, and once pushed
  the logo off centre.
- **Brown or navy is undecided.** The choice now affects only the logo: `--furqan` colours the
  logo mask (brown on `:root`, navy on `:root[data-furqan="navy"]`). Add `?furqan=navy` or
  `?furqan=brown` to any page address to preview: a switch appears and the choice sticks for
  the visit. Once the trustees choose, delete the other logo, the switch (top of `js/main.js`)
  and the `.colour-preview` styles.

### Registering a child (`portal.html`, at /portal)

**There is no parent portal for now** (Ali, 26 December 2026: the portal and login "won't be
going ahead... for now, they will be registering their children the normal way"; published 31
December 2026). `portal.html` keeps its address, since links, the top bar and old messages
point at `/portal`, but it is the "Register a child" page: WhatsApp and phone buttons in the
heading band, "How it works" in two steps (register your child, we confirm a place), one card
for new families and one for enrolled ones (a question about your child goes to WhatsApp or the
masjid), then a `details`/`summary` FAQ ("Questions parents ask") and a "Have these ready"
list. The page uses the masjid's teal, at the masjid's request, so it reads as part of the
masjid's site. It states no fee: the answer is to ask on WhatsApp. The privacy notice has a
matching section, `privacy#registering`: parents register by WhatsApp, phone or in person, so
the site collects nothing, and the trust is responsible for what parents give the madrasah.
What "the normal way" is beyond WhatsApp, phone and in person has not been confirmed: ask Ali
before adding detail (a form, a fee, a day to come in). **Who at the madrasah sees a
registration, and how long it is kept, is not on record either**: the page's answer ("What
happens to my family's details?") and the privacy notice say only what the details are used
for and that they are never sold or shared for marketing. The page once said "Only the
madrasah's staff"; nobody had confirmed that, and it went on 31 December 2026. Ask the trust's
chair before saying more. `portal.html` is still `noindex`, out of the sitemap and without
link-preview tags, as it was when it was the portal's front door: whether the Register a child
page should be listed by search engines is Ali's call, asked 31 December 2026.

**Teach 'n Go is parked, not rejected.** It was chosen in October 2026 (best rated for ease of
use, and already used by Green Lane's madrasah), and until 31 December 2026 this page was its
front door, with "Opening soon" lines for the online form and the login. The reasoning, the
runner-up (e-Maktab) and the switch-on steps are still in **`PORTAL.md`**, and the old page is
in git history (the commit before "Publish the preview"). If the madrasah takes it up again,
the privacy notice needs its portal section back before anything is switched on. A self-built
Supabase portal existed briefly before that; it is in git history at `42ed7b3`.

### Book payment pages: /books and /pay (November 2026)

For the weekend classes' books (Adab & Akhlaq Level 1, £4 a child, kept until July), at Ali's
request on 2 November 2026. A poster's QR code points at `masjidattarbiya.org/books`, so the
poster never changes when the form or the payment links do.

- **`books/index.html`** is the payment page itself (since 8 November 2026): a small
  standalone page (no site header, the two logos, the site's teal and gold) with Ali's bank
  details for the book money (name, sort code, account number, each with a Copy button),
  "Reference: your child's name", the amounts for 1 to 4 children, cash at the door, the
  "speak to Macalin Adam" line, sponsors (reference SPONSOR) and Ali's number. The details
  are written once each, in the three `<code>` elements. The Google Form and the Revolut
  buttons were dropped: parents without Revolut got stuck at the Revolut screen, and the
  reference does the matching the form did. Bank details are allowed on this page only,
  because it is the payment page, Ali's own account and `noindex`; never copy them anywhere
  else on the site.
- **`pay/index.html`** forwards to `../books/`, so the old link still works.
- Both are `noindex`, linked from nowhere on the site and left out of `sitemap.xml`. They sit
  in folders, so the checks (which read the top-level pages) do not look at them: check them
  by hand. Use `../` for assets, never `/`.
- **The book's cover is not used**: it carries the curriculum publisher's logo, which the
  site never names (see "What the classes cover"). Take the pages down once the term's books
  are paid for.

## Design

**Light and simple, on purpose.** In October 2026 the site was briefly redesigned around dark
"night" bands, rows of small arches and a star lattice. The masjid preferred the original look
and asked for it back, so the site now uses the original style with the new pages restyled to
match. **Do not reintroduce dark bands or heavy decoration without asking first.** What the
masjid liked, in its own words: the building's photograph at the top, and a light background,
"not dark green".

- **Homepage:** the building photograph at the top with the name over it, and today's prayer
  times in a white card overlapping it. Below that, light sections alternating with pale teal
  (`.section-alt`), a gold "donate" panel, and the visit details.
- **Inner pages:** a teal heading band (`.page-hero`), centred, with a breadcrumb and the page's
  name in Arabic above its English title.
- **Header and footer:** a slim teal top bar (next prayer, the madrasah, "Register a child", and Search and "What's new" when the script adds them) above a
  white header, and a teal footer with the logo on a white chip.
- **Buttons are pills.** Cards are white with a hairline border and a soft shadow.
- **The madrasah** uses the same teal; its logo (the only place its brown appears) sits inside
  the pointed arch of the masjid's windows, white, on the homepage and the madrasah's heading
  band, and links to the madrasah's page. Every logo on the site links to its home: the
  masjid's in the header and footer to `index.html`, the madrasah's to `madrasah.html`.
- **A faint lattice** of eight-pointed stars (`--lattice`, 7% white) lies over the teal heading
  bands and the footer, and nowhere text is read on a light background. It is the one
  pattern the site has; keep it that faint.
- **Lists and photographs, not rows of icon cards.** On 8 October 2026 the masjid said the
  homepage's three-card panels (an icon in a circle, a heading, three lines, an arrow link,
  an eyebrow label over every centred heading) looked like every templated site, and it was
  right. The homepage and the About page now set prose beside a photograph, the three strands
  (`.strands`), the visiting facts (`.facts`) and the trustees (`.people`) as plain lists
  with hairlines, and the contact page a list without icons. `.card` is for real things
  only: a class, an event, a step. Links say what they link to and are underlined, with no
  arrow. An eyebrow label stays only where it says something the heading does not (the
  hero's "Nechells, Birmingham", "Under one roof", "Also run by the masjid"). Do not bring the icon-card rows back. On 21 October 2026 the same went
for the last rows of equal boxes: the madrasah page's "Under one roof" facts (`.one-roof`) and
its four summary facts (`.furqan-facts`; their "To be confirmed" chips went on 31 December 2026) are ruled
lists now, and the homepage's Our story band sets its five years in a ruled row with no dots
and no line through them (`.mini-line`; on a phone, year and words side by side). Decorative
dots, spines and gold rails are on Ali's list of things that give away an AI-made site.

The palette and type are sampled from the masjid's logo and shared with the donation page.

| Token | Value | Use |
|---|---|---|
| `--green` | `#42bac5` | fills and borders - **never text on a light background** |
| `--green-text` | `#17808a` | large teal text on white (4.68:1) |
| `--green-dark` | `#1a7078` | headings, links, solid buttons, the top bar and footer |
| `--green-ink` | `#0e4a50` | darkest teal |
| `--green-light` | `#e9f7f9` | pale teal sections and panels |
| `--gold` | `#d4ae61` | fills and gold buttons (with dark text) |
| `--gold-deep` | `#b08d3f` | deeper gold |
| `--gold-text` | `#7a5c1f` | the only gold safe as text on white (6.22:1) |
| `--gold-light` | `#f8f0e0` | cream panels; also small gold-tinted text on the teal bands (5:1) |
| `--furqan` | `#52322e` brown, or `#003060` navy | Madrasah Al Furqan's logo colour, sampled from its two logo files; brown is the default until the trustees choose. Used for the logo only |

**Contrast traps, all hit once already:** white text fails on `--green` and on `--gold`, so the
teal heading band keeps its gradient between `--green-dark` and `--green-text` wherever text can
sit (the bright teal is only a glow in the corner), and the gold donate panel uses dark text.
Gold text on the teal bands fails too: use `--gold-light` there.

Headings use **Marcellus**, body uses **Inter**, and Arabic display lettering uses **Reem Kufi**
(its geometric Kufi echoes the logo's Arabic). Running Arabic text, such as the hijri date, is
left to system fonts.

**The typefaces are served from this site, not from Google.** `css/fonts.css` and
`assets/fonts/` are generated by `python scripts/fetch_fonts.py`; edit that script, not the
generated CSS. Only the subsets and weights actually used are downloaded (Inter 400/600/700
latin, Marcellus 400 latin, Reem Kufi 500 arabic), about 165KB. If content ever needs accented
characters - macrons in transliteration, say - add `latin-ext` to the family's entry in `SUBSETS`
in that script and re-run it.

The result is that **no third party is contacted on any page except the Google map on the
contact page, and Formspree when a visitor presses Send on the contact form**. The "Register a child" page does not change that: `portal.html` only links to
WhatsApp and the phone. That is worth protecting:
the privacy notice says so in as many words.

**What the site keeps in a visitor's own browser.** No cookies, but since "What's new" and
search went public (31 December 2026) every visitor's browser holds a few small notes
(`localStorage`: which banners and new items have been seen or closed; `sessionStorage`: the
search being handed to the next page). Nothing is sent anywhere. The privacy notice says so
under "What happens when you visit": keep that paragraph true if the site ever remembers
anything else on a device.

## Accessibility, don't regress it

Every page has one `<h1>`, a `<main id="main">` landmark, a skip link, and visible focus styles.
Tap targets are at least 44px. The site respects `prefers-reduced-motion`. Keep all of that.

Teachers and parents will use the madrasah pages and the portal regularly, often on a phone, so
navigation there matters most. The phone menu repeats the links the top bar carries on a wide
screen (Register a child, Prayer times), opening it moves focus to the first link, Escape closes it
and returns focus to the button, and a tap outside closes it. The current page is marked with
`aria-current` and a gold bar, never colour alone. Wide tables scroll inside their own
`position: relative` box, so nothing makes the page scroll sideways at 390px.

## Photographs

**Never render a photo larger than it actually is.** The source pictures are phone photographs
around 900px wide; stretched across the 1140px container one both dominates the page and goes
visibly soft. `.photo-figure` is capped at 680px for that reason. Check a new image at desktop
width, not just on a phone - a portrait photo at full container width can run to one and a half
screen heights.

Prefer landscape crops. Text sits better beside them and they do not push the rest of the page
off the screen.

**Children in photographs (decided by Ali for the masjid, 21 October 2026).** The earlier
rule (children only from behind, a parent's written yes first) no longer applies to the
October 2026 shoot. The children were asked and wanted to take part, so their photos and clips
are used, and **any parent who objects gets their child's picture removed straight away, no
questions asked.** To remove one: delete the file from `assets/photos/`, `assets/tour/` or `assets/video/`
(with its `tour/g/` copy, its crop in `assets/photos/strip/` if it has one, and a clip's poster), remove every
reference (`grep -rn <name> .`), commit, and take it off the Google Business Profile too.
**How a parent asks** (Ali, 22 October 2026: the madrasah has no time to message every parent,
so the site offers the way, quietly): "Photo removal" in the footer's bottom line, next to
Privacy, and one small line under the madrasah page's pictures, both lead to the privacy
notice's Photographs section (`privacy#photos`), which says the children were asked and
offers WhatsApp (message already started) or the contact form (`contact?about=photo`). Keep
it that small: it is for a parent, not something every visitor should notice. Older archive
photos of children are not covered (see "Our Story").

**The photo shoot** was Saturday 10 October 2026 (Tayseer, Sony FX30): 62 edited photographs
(6192x4128, about 20MB each) and 46 clips (4K, 25fps, 2 to 8 seconds, with sound). The camera
data dates every frame: the madrasah classes from 12:08, the empty prayer hall about 12:40,
**Dhuhr in congregation at 13:31** (so those pictures can be called Dhuhr), the large hall
and the one-to-one reading from 13:51, the exterior at 14:08, dusk at 18:31. The originals
are Ali's to keep and are **not in this repo**.

**Which class is which, because it was once got wrong:** the **red-carpet class** (boys
sitting round the walls and round their teacher, who wears a black jacket and cap and reads
to them from a book; clips C9791 to C9811) is **Ali's colleague's**, and it was calm and
attentive, so **it leads** wherever the madrasah is shown: the homepage's madrasah band, the
madrasah page, About and the Visit page. The **blue-carpet large hall** (a teacher in a white
headscarf with a microphone, children with their hands up; C9812 to C9824) is **Ali's own
class**, which was lively that day, so it plays a supporting part and stays off the Google
listing's film. The one-to-one reading at a table (from 13:51, the same teacher) counts as
Ali's too: its close-ups (`mushaf`, `reader`) do not show which class they are
from, so they can be used, but never described as the red-carpet class. Neither teacher is
named anywhere until they agree (see the facts table).

**Where the madrasah's pictures go (Ali, 21 October 2026):** the homepage carries only a sneak
peek, in the Madrasah Al Furqan band under its buttons ("maybe backshots": three small
pictures with no child's face); the madrasah page is where the rest of them are. The homepage's "Inside the
masjid" strip shows the building, prayer and the library, and no children from the madrasah.

**Left out on purpose, and deleted:** the wide classroom shots that show the state of the
rooms (Ali, 21 October 2026: "avoid any picture that shows a classroom in poor condition"):
`circle`, `one-to-one`, `big-hall`, `sisters`, `sisters-teacher`, the empty `hall` with its
peeling left wall, and the clips `madrasah-class`, `sisters-teacher`, `sisters-wide` and
`hands-up` (cluttered background). They are in git history and among Ali's originals. About's
first clip, `class-circle`, shows the same kind of room; it stays because Ali asked for About
to be left as it is, but it is the next candidate if he wants one more swapped.

| In `assets/` | What | Where |
|---|---|---|
| `photos/*.jpg` (1360; `exterior.jpg` 1920) | the first selection | Homepage hero and About figure, About, contact, portal, donate, Our Story |
| `photos/ruku-wide.jpg`, `photos/qiyam-wide.jpg` (1600 wide, about 3:1) | the rows at Dhuhr, cut below the ceiling | Prayer times; Our Story's "Today" |
| `photos/strip/<name>.jpg` (600px tall: 4:5, square or 2:1) | crops for the homepage strip | "Inside the masjid" on the homepage |
| `tour/<name>.jpg` (1920x1280) | the selection, 18 photographs | The viewer (every picture opens its full file) |
| `tour/g/<name>.jpg` (960x640) | smaller copies | The Visit page, the madrasah set, the homepage |
| `video/<name>.mp4` + `.jpg` poster (1280x720) | silent loops | About, the madrasah page, the Visit page |

The clips: `class-circle` (the red-carpet class, wide; About only), `class-teacher` (the teacher
reading, half speed; it leads the madrasah page and the Visit page's madrasah),
`class-white` (About), `sign` (the sign, half speed; the Visit page) and
`sisters-notes` (About, the Visit page). A clip plays in the viewer only over
its own poster: a still of a different moment never opens a clip. The portrait cuts (`-p`
files) were deleted with the old tour on 21 October 2026.

**Things hidden before anything was published, and they must stay hidden in any new crop:**
the green information screens in the prayer hall (one cycles through the **masjid's bank
account details**, another shows a day's prayer times, which must never look like current
times), and the number plates of parked cars outside. The sign's number (07929 242914) was
hidden too, when it was thought to be Malim Husain's alone; it has been the masjid's public
number since 22 October 2026, so hiding it no longer matters, but there is no need to undo
it. The sign's close-ups (`tour/sign-night`, the `sign` clip)
are cropped so the number is out of frame (and blurred under the crop as
well). By day the number panel is blurred in the wide shots. **At night the lit number line at
the bottom left of the sign was found unblurred** (21 October 2026: a few pixels, but readable
when the viewer's full file is zoomed), so it has been painted out from the surrounding colours
in `photos/entrance-night.jpg` (and in the night shots since deleted with the old tour).
Check any new night shot of the building for it. The teal line at the top left of the sign is
the charity's registered name, not a number. Every hall photo was checked at full size for the
screens; the lower prayer-times board in the hall is unblurred but illegible, so crop it out
where you can.

**Clips are silent loops, never video with sound.** Each is cut to a few seconds, colour graded
to match the photographs (`eq=contrast=1.12:brightness=0.015:saturation=1.18:gamma=0.97`),
H.264 with no audio track, crossfaded end to start so the loop has no jump, and about 300 to
600KB. Some are slowed to half speed with motion interpolation (ffmpeg `minterpolate`), which
reads as slow motion rather than as stutter; the camera shot 25fps, so plain half speed would
judder. `js/main.js` loads a clip only when it nears the screen, plays it only while visible,
and pauses it when it leaves or the tab is hidden; with reduced motion or Save-Data the
video is never downloaded and the poster stands in. Full-length video belongs on the YouTube
channel, linked, never embedded.

**Captions only where the picture cannot speak for itself** (Ali, 21 October 2026). Lines
such as "The prayer hall. The marble wall frames the mihrab and minbar" or "Revesby Walk at
dusk. Facing the building, ..." describe what anyone can see, and read as written by an AI;
no masjid's site does it. They were all removed. A caption stays only when it adds what the
picture cannot show: a date and place on an archive photograph in Our Story. (The Riyadh
al-Salihin cover's licence credit moved to the privacy notice's Credits line.) Alt text is a different thing and stays. **The same goes for the viewer**: it shows
a caption only when a link has `data-caption`, and no longer falls back to the alt text (which
put the same descriptions back under every picture). A clip in the viewer takes its label for
screen readers from the link's hidden text.

**Vary the frame.** Rounded corners and a soft shadow are fine, but on every picture they
get plain. They stay only where one photograph sits beside prose (Home's and About's, which
Ali asked to keep). Groups of pictures are unframed, with square corners and a few pixels
between them. The homepage's Visiting photograph is square, unframed, as tall as the list
beside it, and runs off the right-hand edge of the page (`.visit-section` clips it, so nothing
scrolls sideways); on a phone it runs edge to edge.

**Groups of pictures, never rows of equal tiles.** On 21 October 2026 Ali said the photographs
all sat in the same frame and the site looked templated, "too AI", and then that the homepage's
photo essay ("One Saturday in October") dominated the page; the earlier "Inside the masjid"
strip had been better. So:
- **Homepage, "Inside the masjid"** (`.strip`): one row, 300px tall (220px on a phone), that
  scrolls sideways inside its own box: the mihrab, wudu, the rows standing in qiyam (ruku until
  22 October 2026, when Ali noticed the prayer times page shows the same ruku), the library, the
  tafsir and the sign at night, in three shapes (square, 4:5 and one 2:1), so it reads as a
  strip of prints. Nothing the homepage already shows (the building by day is the hero), no
  children, no labels, no captions, no clips. Two round buttons move it for a mouse; they
  appear only when there is more to see, and use `aria-disabled` at the ends so a keyboard
  user keeps focus. It starts in line with the page and runs off the right-hand edge. A plain
  "Visit the masjid" link follows it.
- **Homepage, the madrasah band** (`.peek`): three small pictures under the buttons, one wider
  than the others, and no child's face: a pupil's notes on tayammum, written in pencil
  (`photos/notes-pencil.jpg`, from the sisters' class, DSC05347), a pupil reading the Qur'an
  seen over his shoulder, and notes in a notebook. The madrasah's pictures carry no date line.
  The first slot was the teacher's face, then on 22 October 2026 his hands on the Qur'an, which
  went the same day: one hand had a verruca. Look at hands in a close-up at full size.
- **Madrasah page, "Inside the madrasah"** (`.set`): one block of eight, no subject twice,
  mostly close: the red-carpet clip leads, then the mushaf and a boy reading (both from the
  one-to-one table, so Ali's class), boys listening, the row of boys, a boy half smiling (all
  three the red-carpet class), a hand up in the large hall (Ali's class) and notes in the
  sisters' class. On a phone it becomes two columns.
- **About** keeps its row of three (`.mosaic.mosaic--row`) with the aperture animation, as Ali
  asked; only the third picture changed (the sisters' class at the whiteboard became the close
  clip of notes being taken), because the room was in poor condition.

**The viewer.** Any link marked `data-lightbox="<set>"` opens full screen in a native
`<dialog>` (`js/main.js`): the picture grows out of the one pressed and shrinks back into it,
arrows, arrow keys or a swipe move through its set, Escape or a tap beside the picture
closes it, and `data-video` plays a clip instead of the still. Without script each link
opens the image itself.

**Visit the masjid (`visit.html`, linked from the homepage hero, the homepage strip and the
footer).** On 22 October 2026 Ali agreed that the tour should become a page for someone coming
for the first time. It replaced `tour.html` (nine numbered stops with "Next" links, a
Standing / Bowing / Prostrating toggle and a contact sheet of thirty photographs), which still
read as a showpiece. Now the practical things come first, "Before you come" (address, getting
in by the two entrances, parking, opening, Jumu'ah, all from the facts table, with directions
and the prayer times), and then four short sections of photographs, each with its Arabic name:
outside and the entrances (the building by day, not the dark dusk shot, and the sign clip),
wudu, the prayer hall (mihrab and minbar, then the rows standing and bowing side by side; no
sujud, no toggle) and Madrasah Al Furqan (both classes together: the red-carpet clip on its
own across the full row (`.f-12`), then the row of boys, a hand up and the sisters' notes).
The clip stands alone on purpose (Ali, 23 October 2026): a picture of the teacher beside it
was tried and he chose the full-width clip instead. Ask him before adding a picture of him
anywhere. The
pictures sit on a twelve-column grid (`.frames`, `.f-*` widths, `.a-*` shapes); where two share
a row the smaller takes the row's height (`.f-fill`). **Left out on purpose:** the library (its
books are not open to the public), dusk, numbering and "Next" links, photo dates, and a contact
sheet. The order is not a statement about the building's layout: nobody has confirmed which
room a visitor meets first, so the page never says it is the order you walk in.

## Parked, waiting on content

Nothing here is blocked by code. Each needs material from the masjid first.

**Photography.** Done: the October 2026 shoot is on the site (see "Photographs"). Still
wanted, none of it urgent: the sisters' entrance from outside (for the contact page and
Visiting), a madrasah classroom set up and empty, and a drone view of the building and street
for Our Story. Portraits of trustees and teachers only with each person's agreement.

**Instagram.** Solved - see "Instagram sync" above. The official API now pulls all 21 posts on
the masjid's own account into `staging/`, with images. Do not go back to scraping. The account
has 24 posts; the 3 the API does not return are the collaborations posted under Al Kissaii, which
would need their own token.

**Seerah Nights.** Published on 3 December 2026 (see "Seerah Nights" under Events). Still to
come, none of it promised on the page: recordings or notes from the classes, if the masjid
decides to share them, and any Tuesdays off (`assets/classes/seerah.json`).

**The sisters' classes (8 December 2026).** Posters up on 9 December, the teacher's dates on
10 December. Waiting on, both asked through Ali on 10 December: **the date al-Aqidah
al-Tahawiyyah starts** (and that it stays Saturdays at 17:30 with the same teacher), and **what
follows the Names of Allah series after 7 January 2027**. Until then each card says, once its
last class is over, that the next step is still to be confirmed. **The new Aqeedah poster, for
al-Aqidah al-Tahawiyyah, is up**: it took over on 27 December 2026 by itself, the page's
`og:image` was changed to it by hand the same day and the markup was tidied on 31 December; see the two open points about its cover (above). Also
waiting on the Ramadan weeks off, and a new Saturday end time for Riyadh al-Salihin before
Maghrib passes 17:30 in February.

**The hifdh class (31 December 2026).** Its page is live and its poster with the organisers;
see "The hifdh class" under Events for each step. Waiting on: **the Google form's link** (the
poster says "Scan to sign up", so the page needs it as soon as the form exists); **the teacher's
name confirmed** as it is spelt on the poster; that the class is at the masjid; **Ali's go-ahead
to announce it** on the site; whether it pauses for Ramadan (ask before 8 February 2027) and
how long it runs.

**The viewer on a wide screen (found 1 January 2027, not fixed).** A tall poster opened in the
viewer at desktop width is drawn at 1152x1440 in a 900px window, so a visitor has to scroll
inside the viewer to see its lower half; the same on every class page, and fine on a phone. The
fix that was tried on a copy: `grid-template-rows: minmax(0, 1fr); grid-template-columns:
minmax(0, 1fr);` on `.lb-stage` in `css/style.css`, and hiding the arrows for a set of one
picture. It means a `?v=` bump on every page and a look in Safari, so it was left out of the
poster's deadline. The same review measured the text links in a page's body (breadcrumbs,
`.links-row`) at 16 to 26px high on a phone, under the 44px this file asks for.

**Madrasah details.** `madrasah.html` has the real groups and times since 9 October 2026. It is
still waiting on the age split of the children's groups, term dates, places and fees for
`assets/madrasah.json`, on the maalims' agreement to be named, and on the trustees' choice of
brown or navy (see "Madrasah Al Furqan").

**Photos of people.** Running the masjid's accounts covers content the masjid published. It does
not cover individual likenesses, and much of the available material shows teenagers. Group shots
need a quick "can we put this on the website?" first, and anything involving children needs
parental consent - the masjid runs children's classes, so that standard applies here anyway.

## Google Business Profile

The masjid's Google listing ("Attarbiya Masjid", Mosque, 4.8 from 59 reviews in October 2026)
is managed from the account **info@masjidatarbiya.org**; Ali signs in to it. Nothing in this
repo can edit it: changes are made by hand, signed in, from the "You manage this Business
Profile" panel on Google Search. As audited on 21 October 2026 it showed Malim Husain's
mobile, 07929 242914, which is now the masjid's number everywhere (keep it), "Closes 5 pm" hours, no
description, visitor photos from 2023 at the front and a visitor-posted December 2023
timetable. A private kit with every fix, a 683-character description built only from the
facts table, review replies, three posts, 26 photos and a logo sized for Google (screens,
plates and the sign's number hidden), a 23-second silent film led by the red-carpet class
(Ali's own class is left out of it), and a ready-to-paste brief that lets Claude in Chrome
make the text edits in Ali's signed-in browser, is at
https://claude.ai/artifact/PohQwVRJejWSAYgarKMTX9 (visible only to its owner). Hours stay
"Open with no main hours": Ali confirmed the pattern on 21 October 2026 (open for Fajr,
again from Dhuhr until shortly after Isha) but it moves with the prayer times, so it goes in
the description and on the site's Visiting list, never as fixed clock hours. Owners cannot delete visitors' photos, only report
them; setting the masjid's own cover is how a visitor's photo moves back.

## Not currently published

`services.html` and `registration.html` were removed from the launch scope because their content
was invented or, in the case of registration, collected children's personal data through an
embedded Google Form with no privacy notice. They remain in git history (see the first commit).
`madrasah.html` has since been rebuilt, and registration is by WhatsApp, phone or in person:
the Teach 'n Go portal is not going ahead for now (see "Registering a child" and `PORTAL.md`).

## Deploying

Pushing to `main` publishes automatically via GitHub Pages, at **https://masjidattarbiya.org**
(the `CNAME` file claims the domain; do not delete it). The old github.io address now forwards
there.

**When you change `css/style.css` or `js/main.js`, bump the `?v=` on every page** (it is the
date, e.g. `css/style.css?v=20261007`; one `sed` does every page, `404.html` included). GitHub Pages lets
browsers keep those files for ten minutes, so without it a visitor gets the new page with the
old stylesheet, which happened once and left the homepage banner unstyled. `check_links.py`
fails if the pages disagree on the version.

**Maintenance mode is off: the site is open to everyone again since 23 October 2026.** It
first opened on 22 October 2026, after being hidden from 21 October while it was reworked,
and was on again for most of 23 October while more edits were made. It stays in place,
switched off, for the next time. With `ON = true`, `js/gate.js`, loaded in the `<head>` of every
page except `donate.html`, replaces the page with a short notice: the masjid's name, buttons
for the prayer times page and the donate page, the monthly timetable PDFs (from
`assets/timetables.json`, as on the prayer times page), WhatsApp, phone, email and address.
Four things always get through, and must keep doing so: **the donate page** (it does not load
the script), **the prayer times page** (Ali, 23 October 2026: visitors should still have "the
actual prayer timetable tab"; `gate.js` lets `/prayer-times` through), **a
donor returning from GoCardless** (any address with `?thanks=` shows the real page and the
thank-you banner), and **the masjid's own team**, after opening any page once with
`?preview=<TOKEN>` (the token is in `js/gate.js`; `?preview=off` undoes it), who then see the
full site with a small "Preview" label. It hides the site from ordinary visitors and nothing
more: the pages are still public files and the token is readable in the script. **`ON = true` in
`js/gate.js` switches it on, `ON = false` off; push either way.** Do not leave it on for weeks:
search engines that render the page see the notice, and people who check prayer times here
are sent to Masjidbox instead. **The notice leaves the page's title alone**: it used to set
"Being updated", and Google, which reads the title after the script has run, listed the
homepage as "Attarbiya Masjid: Being updated" for days after the site reopened on 23 October
2026. A recrawl fixes a stale title; Google Search Console's "Request indexing" (on the
masjid's Google account) speeds it up. It was still showing on 31 October, Search Console had
not been set up, and `sitemap.xml` gained a `<lastmod>` for each page (the date its file last
changed, from `git log`), which Google reads when deciding what to revisit; update those
dates when a page changes. **Search Console was set up on 31 October 2026** for the URL prefix
`https://masjidattarbiya.org`, owned by info@masjidatarbiya.org, verified by the
`google-site-verification` meta tag in `index.html`'s head. **Never remove that tag**: Google
re-checks it, and without it the masjid loses Search Console.

**Addresses are clean: `/donate`, not `/donate.html`** (since 8 October 2026). GitHub Pages
serves `donate.html` at both, so every internal link, the canonical tag, `og:url` and the
sitemap use the clean form, the homepage is `/`, and `check_links.py` fails on any link that
still ends in `.html`. Never a trailing slash: `/madrasah/` is a 404 on GitHub Pages, so
`404.html` begins with a script that retries a missing address without its trailing slash and
in lower case (`/seerah/` and `/Seerah` reach `/seerah`, the poster's printed address); an
address still missing after that shows the 404 page as before. Links
shared before the change still work, and the old donation repo's forward to `/donate.html`
is fine as it is. **To preview locally use `python scripts/serve.py`**, which resolves clean
addresses like the real host; Python's own `http.server` does not, so with it every internal
link 404s and the 404 page never shows.

### The domain move (7 October 2026)

masjidattarbiya.org used to serve a one-page donation site from the separate repo
`9ali-oop/masjid-attarbiya`. On 7 October 2026 the domain moved here and that page became
`donate.html`. The old repo now only forwards to `https://masjidattarbiya.org/donate.html`;
its `INTEGRATION.md` keeps the history of how the payment links were verified.

- **Donors are still thanked after paying.** All 22 GoCardless templates return donors to
  `https://masjidattarbiya.org/?thanks=oneoff` or `?thanks=monthly`, the homepage, and
  `js/main.js` shows the thank-you banner on whichever page carries `?thanks=`. So nothing in
  GoCardless had to change. **Never remove that handler from `js/main.js`, and never make the
  homepage redirect without carrying `?thanks=` along.** Pointing the templates at
  `/donate.html?thanks=...` instead is optional; it needs a GoCardless API token, created and
  used by the account owner and revoked straight after (see `INTEGRATION.md` in the old repo).
- **`404.html` uses root-relative paths** (`/css/...`), unlike every other page, because GitHub
  Pages serves it at whatever missing address was asked for, however deep. `check_links.py`
  allows that for `404.html` only.
- **HTTPS was in place straight away:** `http://` and `www.` both forward to
  `https://masjidattarbiya.org`, checked on the day.
- **Still to do by hand, by whoever holds the accounts:** re-test a real one-off and monthly
  donation end to end, and ask the trustees to change the charity's website on the Charity
  Commission register from the old `kowneyn.org` to masjidattarbiya.org (the strongest defence
  against fake donation pages).
