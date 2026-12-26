/* ==========================================================================
   Attarbiya Masjid - site script. Plain JavaScript, no dependencies.

   Every page is complete and readable before this runs. The script only adds
   live data (prayer times, events, talks, the story) and small behaviours, and
   anything that fails leaves an honest message and a link, never a guess.
   ========================================================================== */

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function getJSON(url) {
  return fetch(url, { cache: "no-cache" }).then(function (r) {
    if (!r.ok) throw new Error(url + " " + r.status);
    return r.json();
  });
}

/* Drafts: work that is finished but not yet approved (a lesson's text, clips and
   quiz) is kept in assets/drafts/ and shown only on a device that has opened a
   page once with ?preview=<the word below>; ?preview=off undoes it. Everyone else
   gets the page exactly as published. This hides drafts from ordinary visitors
   and nothing more: the files are public, and the word is readable here. */
var DRAFTS = (function () {
  var WORD = "scOYrIdLwrhP", KEY = "atb-drafts", q = null, on = false;
  try { q = new URLSearchParams(location.search).get("preview"); } catch (e) { /* old browser: no drafts */ }
  try {
    if (q === WORD) localStorage.setItem(KEY, "1");
    if (q === "off") localStorage.removeItem(KEY);
    on = localStorage.getItem(KEY) === "1";
  } catch (e) { /* no storage: the link still works for this one visit */ }
  return q === WORD || (on && q !== "off");
})();

(function () {
  if (!DRAFTS) return;
  // What the published page says and what the draft says, side by side in the markup.
  Array.prototype.forEach.call(document.querySelectorAll("[data-drafts]"), function (el) {
    el.hidden = el.getAttribute("data-drafts") !== "show";
  });
  // A page whose name changes in the draft says so on <html data-drafts-title="...">.
  var named = document.documentElement.getAttribute("data-drafts-title");
  if (named) document.title = named;
  var note = document.createElement("p");
  note.className = "drafts-note";
  note.setAttribute("role", "note");
  note.innerHTML = "<b>Preview.</b> You are seeing drafts that are not on the public website yet. " +
    '<a href="?preview=off">Leave the preview</a>';
  document.body.insertBefore(note, document.body.firstChild);
})();

/* View only (in the preview for now). The players lose their download button,
   picture-in-picture and casting, and a right click, long press or drag on a
   video offers nothing to save. This takes away every ordinary way of saving a
   video from the page. It cannot stop someone determined: a browser has to be
   sent the video to play it, and the files are in this site's public repository. */
(function () {
  if (!DRAFTS) return;
  function guard(v) {
    v.setAttribute("controlslist", "nodownload noremoteplayback");
    v.setAttribute("disablepictureinpicture", "");
    v.setAttribute("disableremoteplayback", "");
    v.setAttribute("draggable", "false");
  }
  Array.prototype.forEach.call(document.querySelectorAll("video"), guard);
  if (window.MutationObserver) {
    new MutationObserver(function (changes) {
      changes.forEach(function (c) {
        Array.prototype.forEach.call(c.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === "VIDEO") guard(n);
          else if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll("video"), guard);
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  function onVideo(e) { return e.target && e.target.closest && e.target.closest("video, a[data-video]"); }
  document.addEventListener("contextmenu", function (e) { if (onVideo(e)) e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (onVideo(e)) e.preventDefault(); });
  document.documentElement.classList.add("view-only");
})();

/* Search (in the preview for now). It looks things up in a plain file,
   assets/search.json, made by scripts/build_search.py from the pages and their
   data, so nothing a visitor types is sent anywhere. A preview reads
   assets/drafts/search.json, the site as the preview shows it. The box opens
   from "Search" in the top bar (in the phone menu on a small screen) or by
   pressing "/". Other spellings, near misses and Arabic words find the same
   things (SAME, sound and near, below), and choosing a result goes to its page
   and scrolls to the lines that matched (seek). */
(function () {
  if (!DRAFTS || typeof HTMLDialogElement !== "function") return;
  var ICON = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var FIND = "atb-find";
  // Other spellings and other words for the same thing, in English letters and in
  // Arabic, each set holding the forms the pages use. Any word of a set finds them all.
  var SAME = [
    ["jumuah", "jummah", "jumah", "jumma", "juma", "jumua", "jumuaa", "friday", "khutbah", "khutba", "جمعة"],
    ["prayer", "prayers", "salah", "salaah", "salat", "salaat", "namaz", "namaaz", "صلاة", "صلوات"],
    ["fajr", "fajar", "fajir", "fajer", "subh", "فجر", "صبح"],
    ["dhuhr", "zuhr", "zohr", "duhr", "thuhr", "dhuhur", "zuhur", "zohar", "dhohr", "ظهر"],
    ["asr", "asar", "عصر"],
    ["maghrib", "magrib", "maghreb", "mughrib", "مغرب"],
    ["isha", "esha", "ishaa", "عشاء"],
    ["jamaat", "jamaah", "jamat", "congregation", "iqamah", "iqama", "جماعة", "إقامة"],
    ["quran", "koran", "quraan", "kuran", "قرآن"],
    ["madrasah", "madrasa", "madrassa", "madrassah", "مدرسة"],
    ["seerah", "sirah", "sira", "seera", "siirah", "سيرة"],
    ["aqeedah", "aqidah", "aqeeda", "aqida", "akida", "akeedah", "عقيدة"],
    ["register", "registration", "enrol", "enroll", "enrolment", "signup", "join", "تسجيل"],
    ["donate", "donation", "sadaqah", "sadaqa", "charity", "give", "تبرع", "تبرعات", "صدقة"],
    ["masjid", "mosque", "masjed", "musjid", "مسجد", "جامع"],
    ["child", "children", "kid", "kids", "أطفال", "أولاد", "طفل"],
    ["sisters", "sister", "women", "ladies", "أخوات", "نساء"],
    ["photo", "photos", "photograph", "photographs", "pictures", "gallery", "صور"],
    ["video", "videos", "film", "clip", "clips", "recording", "recordings"],
    ["times", "timetable", "أوقات", "مواقيت"],
    ["phone", "telephone", "number", "call"],
    ["address", "location", "directions", "map", "عنوان"],
    ["contact", "تواصل", "اتصال"],
    ["lesson", "lessons", "درس", "دروس"],
    ["eid", "eed", "عيد"],
    ["ramadan", "ramadhan", "ramazan", "ramzan", "رمضان"],
    ["wudu", "wudhu", "wuzu", "wudoo", "ablution", "وضوء"],
    ["names", "asma", "أسماء"],
    ["allah", "الله"],
    ["graduation", "تخرج"],
    ["qaidah", "qaida", "قاعدة"],
    ["ustadh", "ustad", "ustaz", "ustath", "أستاذ"]
  ];
  function fold(t) {
    t = String(t || "").toLowerCase();
    if (t.normalize) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    // Arabic: no vowel marks or stretching, one form each of alif, ya and ta marbuta,
    // and no "al-" on the front of a word, so a word is found however it was typed.
    t = t.replace(/[\u064b-\u065f\u0670\u0640]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064a").replace(/\u0629/g, "\u0647").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a");
    t = t.replace(/['\u2018\u2019\u02bf\u02be`]/g, "").replace(/[^a-z0-9\u0600-\u06ff]+/g, " ").trim();
    return t.replace(/(^| )\u0627\u0644(?=[\u0600-\u06ff]{3})/g, "$1");
  }
  SAME = SAME.map(function (set) { return set.map(fold); });
  function forms(word) {
    var out = [word];
    if (word.length > 3 && /s$/.test(word)) out.push(word.replace(/s$/, ""));
    SAME.forEach(function (set) {
      if (out.some(function (w) { return set.indexOf(w) > -1; })) out = out.concat(set);
    });
    return out;
  }
  function has(text, w) { return (" " + text).indexOf(" " + w) > -1; }
  // Small words that say nothing about what is being looked for.
  var SMALL = " a an and are at can do does for how i in is it me my of on or our the to we what when where which who with you your ";
  function wanted(q) {
    var all = fold(q).split(" ").filter(Boolean);
    var kept = all.filter(function (w) { return SMALL.indexOf(" " + w + " ") < 0; });
    return kept.length ? kept : all;
  }

  /* Near misses. A word nothing on the site begins with is compared, by how it
     sounds, with the words the site does use: "thuhr" and "zuhr" both sound like
     "dhuhr", and a slip of one letter ("madarsa", "donaton") is still close enough. */
  function sound(w) {
    return w.replace(/ph/g, "f").replace(/dh|th|zh/g, "z").replace(/kh|ck|q/g, "k").replace(/gh/g, "g")
      .replace(/ee|ea|ie|y|e/g, "i").replace(/oo|ou|o/g, "u").replace(/(.)\1+/g, "$1").replace(/(.{3})h$/, "$1");
  }
  // How many slips apart two words are: a letter added, dropped or changed, or two swapped.
  function apart(a, b) {
    var i, j, cost, cur, prev = [], before = [];
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) cur[j] = Math.min(cur[j], before[j - 2] + 1);
      }
      before = prev; prev = cur;
    }
    return prev[b.length];
  }
  var entries = null, asked = null, every = [], vocab = [], onPage = {}, listed = {};
  SAME.forEach(function (set) { set.forEach(function (x) { listed[x] = 1; }); });
  function known(f) {
    return every.some(function (v) { return f.some(function (x) { return v.indexOf(x) === 0; }); });
  }
  function near(w) {
    if (w.length < 4 || /[^a-z]/.test(w)) return [];
    var s = sound(w), limit = s.length > 7 ? 2 : 1, whole = [], fronts = [];
    if (s.length < 3) return [];
    vocab.forEach(function (v) {
      if (v.s.charAt(0) !== s.charAt(0) && v.w.charAt(0) !== w.charAt(0)) return;
      // As it is spelt or as it sounds, whichever is closer.
      var d = Math.min(apart(s, v.s), apart(w, v.w));
      if (d <= limit) { whole.push({ w: v.w, d: d }); return; }
      // Someone still typing has only the front of the word.
      if (v.s.length > s.length) {
        d = apart(s, v.s.slice(0, s.length));
        if (d <= limit) fronts.push({ w: v.w, d: d });
      }
    });
    // A whole word that is close ("dhur" for "dhuhr") comes before the front of a longer
    // one ("dhur" as the start of "Thursday"). Among the closest, a word from the lists
    // above first, then one with the same first letter, then one the pages use.
    var list = whole.length ? whole : fronts;
    if (!list.length) return [];
    var least = Math.min.apply(null, list.map(function (c) { return c.d; }));
    list = list.filter(function (c) { return c.d === least; }).map(function (c) { return c.w; });
    [function (x) { return listed[x]; }, function (x) { return x.charAt(0) === w.charAt(0); }].forEach(function (test) {
      var some = list.filter(test);
      if (some.length) list = some;
    });
    return list.filter(function (x) { return onPage[x]; }).concat(list.filter(function (x) { return !onPage[x]; })).slice(0, 8);
  }
  // The spelling the pages use for a word in the lists above: the first of its set.
  function usual(w) {
    var set = SAME.filter(function (x) { return x.indexOf(w) > -1; })[0];
    return set ? set[0] : w;
  }
  // What a search is taken to mean: for each word typed, every word that counts as it.
  var lastQ = null, lastAlts = null;
  function alts(q) {
    if (q === lastQ) return lastAlts;
    var guessed = false;
    var said = [], groups = wanted(q).map(function (w) {
      var f = forms(w), n = known(f) ? [] : near(w);
      said.push(n.length ? usual(n[0]) : w);
      if (n.length) guessed = true;
      n.forEach(function (x) { f = f.concat(forms(x)); });
      return f;
    });
    lastQ = q;
    lastAlts = { groups: groups, said: guessed ? said.join(" ") : "" };
    return lastAlts;
  }

  var dlg = null, input, list, status, shown = [];
  function load() {
    return asked || (asked = getJSON("assets/drafts/search.json").then(null, function () {
      return getJSON("assets/search.json");
    }).then(function (d) {
      var seen = {};
      entries = (d.entries || []).map(function (e) {
        var r = { e: e, t: fold(e.t), k: fold(e.k), s: fold(e.s), x: fold(e.x) };
        (r.t + " " + r.k + " " + r.s + " " + r.x).split(" ").forEach(function (w) { if (w) seen[w] = 1; });
        return r;
      });
      every = Object.keys(seen);
      every.forEach(function (x) { onPage[x] = 1; });
      SAME.forEach(function (set) { set.forEach(function (w) { seen[w] = 1; }); });
      vocab = Object.keys(seen).filter(function (w) { return w.length > 2 && !/[^a-z]/.test(w); })
        .map(function (w) { return { w: w, s: sound(w) }; });
    }));
  }
  function find(q) {
    var words = alts(q).groups;
    if (!words.length) return [];
    function scored(all) {
      var best = {};
      entries.forEach(function (r) {
        var score = 0, hits = 0;
        words.forEach(function (set) {
          var top = 0;
          set.forEach(function (w) {
            if ((" " + r.t + " ").indexOf(" " + w + " ") > -1) top = Math.max(top, 16);
            else if (has(r.t, w)) top = Math.max(top, 12);
            if (has(r.k, w)) top = Math.max(top, 8);
            if (has(r.s, w)) top = Math.max(top, 3);
            if (has(r.x, w)) top = Math.max(top, 2);
          });
          if (top) hits++;
          score += top;
        });
        if (!hits || (all && hits < words.length)) return;
        if (!r.e.s) score += 3;                      // a whole page before one of its parts
        if (!best[r.e.u] || best[r.e.u].score < score) best[r.e.u] = { score: score, e: r.e };
      });
      return Object.keys(best).map(function (u) { return best[u]; })
        .sort(function (a, b) { return b.score - a.score; }).slice(0, 8).map(function (b) { return b.e; });
    }
    var found = scored(true);
    return found.length ? found : scored(false);
  }
  // The words to pick out in a result, as a pattern that reads through an apostrophe ("Jumu'ah").
  function pattern(q) {
    var words = [];
    alts(q).groups.forEach(function (set) { words = words.concat(set); });
    words = words.filter(function (w, i) { return w.length > 1 && /^[a-z0-9]+$/.test(w) && words.indexOf(w) === i; })
      .sort(function (a, b) { return b.length - a.length; });
    if (!words.length) return null;
    var gap = "['\u2018\u2019\u02bf\u02be`]?";
    return new RegExp("(^|[^A-Za-z0-9])((?:" + words.map(function (w) { return w.split("").join(gap); }).join("|") + ")[A-Za-z0-9'\u2019]*)", "gi");
  }
  function marked(text, re) {
    if (!re) return esc(text);
    var out = "", last = 0, m, from;
    re.lastIndex = 0;
    while ((m = re.exec(text))) {
      from = m.index + m[1].length;
      out += esc(text.slice(last, from)) + "<mark>" + esc(m[2]) + "</mark>";
      last = re.lastIndex;
    }
    return out + esc(text.slice(last));
  }
  function around(text, re) {
    if (!re) return text;
    re.lastIndex = 0;
    var m = re.exec(text);
    if (!m || m.index < 70) return text;
    return "... " + text.slice(text.lastIndexOf(" ", m.index - 50) + 1);
  }
  function row(e, i, re) {
    return '<li><a href="' + esc(e.u) + '" data-i="' + i + '"><span class="site-search-line"><strong>' + marked(e.t, re) + "</strong>" +
      (e.s ? "<small>" + esc(e.s) + "</small>" : "") + "</span>" +
      (e.x ? '<span class="site-search-text">' + marked(around(e.x, re), re) + "</span>" : "") + "</a></li>";
  }
  function show() {
    var q = input.value.trim();
    shown = [];
    if (!entries) { list.innerHTML = ""; return; }
    if (!q) {
      // Before anything is typed: the pages people come for most.
      var start = ["prayer-times", "events", "madrasah", "portal", "visit", "contact"].map(function (u) {
        return entries.filter(function (r) { return r.e.u === u; })[0];
      }).filter(Boolean);
      list.innerHTML = '<li class="site-search-hint">Often looked for</li>' + start.map(function (r) {
        return '<li><a href="' + esc(r.e.u) + '"><span class="site-search-line"><strong>' + esc(r.e.t) + "</strong></span></a></li>";
      }).join("");
      status.textContent = "";
      return;
    }
    var found = find(q), said = alts(q).said, re = pattern(q);
    shown = found;
    list.innerHTML = found.length ?
      (said ? '<li class="site-search-hint">Showing results for <b>' + esc(said) + "</b></li>" : "") +
        found.map(function (e, i) { return row(e, i, re); }).join("") :
      '<li class="site-search-none">Nothing found for \u201c' + esc(q) + '\u201d. You can <a href="contact">ask us</a>.</li>';
    status.textContent = found.length ? found.length + (found.length === 1 ? " result" : " results") + (said ? " for " + said : "") : "Nothing found";
  }

  /* Going to a result. The page opens at its top and then scrolls down to the
     lines that matched, which are lit for a moment so the eye finds them. The
     search is handed to the next page in this tab's own storage, never in the
     address. */
  function here() {
    var p = location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "");
    return !p || p === "index" ? "/" : p;
  }
  var BLOCKS = "h2, h3, h4, summary, p, li, dt, dd, td, th, blockquote, figcaption";
  function spot(scope, f) {
    var all = Array.prototype.filter.call(scope.querySelectorAll(BLOCKS), function (el) {
      return !el.closest("[hidden], nav, dialog, .page-hero, .hero, .visually-hidden, .drafts-note") && !el.querySelector("p, li, dd, td");
    });
    var title = fold(f.t), from = -1, i, el, text, hits, best = null, top = 0;
    for (i = 0; i < all.length && from < 0; i++) {
      if (/^(H[234]|SUMMARY)$/.test(all[i].tagName) && fold(all[i].textContent) === title) from = i;
    }
    var start = from < 0 ? null : all[from];
    function count(set) { if (set.some(function (w) { return has(text, w); })) hits++; }
    for (i = Math.max(from, 0); i < all.length; i++) {
      el = all[i];
      // A part ends where the next heading of its size begins (a question, with its answer).
      if (start && i > from && (start.tagName === "SUMMARY" ? !start.parentElement.contains(el) : /^H[234]$/.test(el.tagName) && el.tagName <= start.tagName)) break;
      text = fold(el.textContent);
      hits = 0;
      f.g.forEach(count);
      if (hits > top) { top = hits; best = el; }
    }
    return { hit: best, start: start, whole: top === f.g.length };
  }
  function land(el, lit, id, gone) {
    var d = el.closest("details");
    while (d) { d.open = true; d = d.parentElement ? d.parentElement.closest("details") : null; }
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.classList.add("search-at");
    if (lit) el.classList.add("search-found");
    function move() {
      var tall = el.getBoundingClientRect().height > window.innerHeight * 0.6;
      el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: lit && !tall ? "center" : "start" });
    }
    // Focus goes there too, for a keyboard or a screen reader. Before the scroll: moving focus
    // after it has begun stops the scroll where it is.
    if (lit) {
      if (el.tabIndex < 0) el.setAttribute("tabindex", "-1");
      try { el.focus({ preventScroll: true }); } catch (e) { /* stays where it was */ }
    }
    move();
    // Pictures and late parts of a page can push the lines away while it scrolls: look once more.
    setTimeout(function () {
      var r = el.getBoundingClientRect();
      // (Lines the page has since redrawn are no longer there to see: find them again.)
      if (!document.documentElement.contains(el)) { if (gone) gone(); }
      else if (r.bottom < 90 || r.top > window.innerHeight - 40) move();
    }, 1200);
    setTimeout(function () { el.classList.remove("search-found"); el.classList.remove("search-at"); }, 4600);
    // The address gets its part of the page once the page has finished loading: sooner, and the
    // browser would jump to that part by itself and undo the scroll.
    function name() { try { history.replaceState(null, "", "#" + id); } catch (e) { /* the address stays plain */ } }
    if (id) { if (document.readyState === "complete") name(); else window.addEventListener("load", name); }
  }
  function seek(f, again) {
    var n = 0, m = 0;
    (function look() {
      var root = f.id ? document.getElementById(f.id) : document.getElementById("main");
      var scope = root && /^(H[1-6]|SUMMARY)$/.test(root.tagName) ? (root.closest("details, section, article") || root.parentElement) : root;
      var s = scope ? spot(scope, f) : null;
      // Parts of some pages are drawn from files a moment after the page itself: give them time.
      // So a match for only some of the words waits a little, in case all of them are on their way.
      if (!(s && s.hit && s.whole) && (root ? m++ < 6 : n++ < 26)) { setTimeout(look, 150); return; }
      // In a list of facts the label and its words are one row: light the row.
      if (s && s.hit && /^(DT|DD)$/.test(s.hit.tagName) && s.hit.parentElement.tagName === "DIV") s.hit = s.hit.parentElement;
      if (s && s.hit) land(s.hit, true, f.id, again ? null : function () { seek(f, true); });
      else if (s && (s.start || f.id)) land(s.start || root, false, f.id);
    })();
  }
  function go(a, e, q) {
    var cut = e.u.indexOf("#"), page = cut < 0 ? e.u : e.u.slice(0, cut);
    var f = { p: page, id: cut < 0 ? "" : e.u.slice(cut + 1), t: e.t, g: alts(q).groups, at: Date.now() };
    if (page === here()) { setTimeout(function () { seek(f); }, 0); return; }
    var to = a.href.split("#")[0];
    try { sessionStorage.setItem(FIND, JSON.stringify(f)); } catch (err) { to = a.href; }
    location.href = to;
  }

  function make() {
    dlg = document.createElement("dialog");
    dlg.className = "site-search";
    dlg.setAttribute("aria-label", "Search this site");
    dlg.innerHTML = '<div class="site-search-box"><span class="site-search-icon">' + ICON + "</span>" +
      '<label class="visually-hidden" for="site-search-q">Search this site</label>' +
      '<input id="site-search-q" type="search" dir="auto" placeholder="Search the site" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">' +
      '<button type="button" class="site-search-close" aria-label="Close search"><span aria-hidden="true">&times;</span></button></div>' +
      '<p class="visually-hidden" role="status"></p><ul class="site-search-results"></ul>';
    input = dlg.querySelector("input");
    list = dlg.querySelector("ul");
    status = dlg.querySelector("[role=status]");
    dlg.querySelector(".site-search-close").addEventListener("click", function () { dlg.close(); });
    // A tap on the dimmed page beside the box closes it.
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    input.addEventListener("input", show);
    function links() { return Array.prototype.slice.call(list.querySelectorAll("a")); }
    dlg.addEventListener("keydown", function (e) {
      var all = links(), i = all.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && all.length) { e.preventDefault(); all[Math.min(i + 1, all.length - 1)].focus(); }
      else if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); (i ? all[i - 1] : input).focus(); }
      else if (e.key === "Enter" && document.activeElement === input && input.value.trim() && all.length) { e.preventDefault(); all[0].click(); }
    });
    list.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var found = shown[a.getAttribute("data-i")], q = input.value.trim();
      // A result on this same page only moves to its part of it, so the box has to close itself.
      dlg.close();
      // A click that asks for a new tab is left to the browser.
      if (!found || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      go(a, found, q);
    });
    document.body.appendChild(dlg);
  }
  function open() {
    if (!dlg) make();
    if (dlg.open) return;
    input.value = "";
    dlg.showModal();
    input.focus();
    load().then(show, function () {
      list.innerHTML = '<li class="site-search-none">The search could not be loaded. Please try again in a moment.</li>';
    });
  }
  function opener(cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = cls;
    b.innerHTML = ICON + "<span>Search</span>";
    b.setAttribute("aria-label", "Search");
    return b;
  }
  var bar = document.querySelector(".topbar-inner"), menu = document.querySelector("#main-nav ul"), toggle = document.querySelector(".nav-toggle");
  if (bar) {
    var top = opener("topbar-search");
    top.addEventListener("click", open);
    bar.insertBefore(top, bar.querySelector(".topbar-madrasah"));
  }
  if (menu) {
    var li = document.createElement("li"), inMenu = opener("nav-search-open");
    li.className = "nav-search-item";
    inMenu.addEventListener("click", function () {
      if (toggle && toggle.getAttribute("aria-expanded") === "true") toggle.click();
      open();
    });
    li.appendChild(inMenu);
    menu.insertBefore(li, menu.firstChild);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    var el = document.activeElement;
    if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return;
    if (document.querySelector("dialog[open]")) return;
    e.preventDefault();
    open();
  });

  // Arriving from a result chosen on another page.
  try {
    var waiting = JSON.parse(sessionStorage.getItem(FIND) || "null");
    sessionStorage.removeItem(FIND);
    if (waiting && waiting.p === here() && Date.now() - waiting.at < 30000) seek(waiting);
  } catch (e) { /* no storage: the page simply opens */ }
})();

/* The week's prayer times, asked for once however many parts of a page use them. */
var prayerTimesAsked;
function prayerTimes() {
  return prayerTimesAsked || (prayerTimesAsked = getJSON("assets/prayer-times.json"));
}

/* Today's date and the minutes past midnight in Birmingham, wherever the visitor is. */
function londonClock() {
  var p = {};
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false
  }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
  var h = p.hour === "24" ? 0 : Number(p.hour);
  return { date: p.year + "-" + p.month + "-" + p.day, minutes: h * 60 + Number(p.minute) };
}

/* Anything marked data-until="YYYY-MM-DD", such as the "New" label beside Events
   or the homepage's feature, shows up to and including that day in Birmingham,
   then goes by itself. Its opposite, data-from, sits in the page with `hidden`
   and appears on that day: together they change a poster or a line on a date
   (the Aqeedah class's book) without anyone touching the page. */
(function () {
  var today = londonClock().date;
  Array.prototype.forEach.call(document.querySelectorAll("[data-until]"), function (el) {
    if (today > el.getAttribute("data-until")) el.parentNode.removeChild(el);
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-from]"), function (el) {
    if (today >= el.getAttribute("data-from")) el.hidden = false;
  });
})();

/* Notices: short, dated announcements kept in assets/notices.json and shown
   on the homepage and the prayer times page while they are current. Each has
   a "from" and "until" date (inclusive, Europe/London), so an Eid prayer time
   or a changed iqamah disappears by itself the day after.

   A notice with a "banner" name is for things nobody should miss (the clocks
   changing). The first time a device meets it, it opens as a pop-up over the
   page; closed, the pop-up flies up into a gold bar across the top of every
   page, which stays until the visitor closes that too. Both are remembered on
   the device by the name (atb-seen-, atb-closed-), so notices that share one
   ("tonight", then "on Sunday") pop up once and are closed once. Without
   storage there is no pop-up, only the bar, so nobody gets one on every page.

   A jama'at time that moves gets the same banner without anyone writing it:
   see timesChange below.

   A notice with a "new" name says that something has been added to the site
   (a lesson's clips, an event's photographs). The first time a device meets
   one, they show together as one small card in the corner, each a link to its
   page (atb-seen-new-<name>). After that they live under "What's new" in the
   top bar (the phone menu on a small screen), with a count of those not yet
   opened; closing the card, following a link, opening the list or opening that
   page counts as opened (atb-closed-new-<name>). Without storage there is only
   the link. One marked "draft" shows only in a preview (DRAFTS, above), for
   news of something that is itself still a draft. */
(function () {
  var boxes = document.querySelectorAll(".notices");
  var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  // A donor back from GoCardless gets the thank-you banner, not a pop-up.
  var fromPayment = /[?&]thanks=/.test(location.search);
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var store = (function () {
    try { localStorage.setItem("atb-test", "1"); localStorage.removeItem("atb-test"); return localStorage; } catch (e) { return null; }
  })();
  function remember(key) { if (store) try { store.setItem(key, "1"); } catch (e) { /* full: forget it */ } }
  // One pop-up at a time: a second notice waits until the first has been closed.
  var popped = false, waiting = [];

  function makeBar(n) {
    var bar = document.createElement("div");
    bar.className = "site-banner";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", n.kind || "Notice");
    bar.tabIndex = -1;
    bar.innerHTML = '<div class="container site-banner-inner"><p><strong>' + esc(n.title) + "</strong> " + esc(n.text || "") +
      (n.link ? ' <a href="' + esc(n.link) + '">' + esc(n.link_text || "More") + "</a>" : "") + "</p>" +
      '<button type="button" class="site-banner-close" aria-label="Close this notice"><span aria-hidden="true">&times;</span></button></div>';
    bar.querySelector("button").addEventListener("click", function () {
      remember("atb-closed-" + n.banner);
      bar.remove();
      var home = document.querySelector(".site-header a");
      if (home) home.focus({ preventScroll: true });
    });
    // After the skip link, so it stays the first thing a keyboard reaches.
    var skip = document.querySelector("body > .skip-link");
    document.body.insertBefore(bar, skip ? skip.nextSibling : document.body.firstChild);
    return bar;
  }

  function popUp(n) {
    var dlg = document.createElement("dialog");
    dlg.className = "notice-pop";
    dlg.setAttribute("aria-labelledby", "notice-pop-title");
    dlg.innerHTML = '<div class="notice-pop-card" tabindex="-1" autofocus>' +
      '<button type="button" class="notice-pop-x" aria-label="Close"><span aria-hidden="true">&times;</span></button>' +
      '<p class="notice-pop-kind">' + esc(n.kind || "Notice") + "</p>" +
      '<h2 id="notice-pop-title">' + esc(String(n.title).replace(/\.$/, "")) + "</h2>" +
      (n.text ? "<p>" + esc(n.text) + "</p>" : "") +
      '<div class="btn-row">' +
        (n.link ? '<a class="btn btn-gold" href="' + esc(n.link) + '">' + esc(n.link_text || "More") + "</a>" : "") +
        '<button type="button" class="btn btn-line" data-close>Got it</button>' +
      "</div></div>";
    var card = dlg.querySelector(".notice-pop-card");
    var closing = false, bar;

    function done() {
      dlg.close();
      dlg.remove();
      bar.style.visibility = "";
      if (!still && bar.animate) bar.animate([{ transform: "translateY(-100%)" }, { transform: "none" }], { duration: 260, easing: "ease-out" });
      // After the dialog has handed focus back, so it lands on the bar.
      requestAnimationFrame(function () { bar.focus({ preventScroll: true }); });
      popped = false;
      showBanner(waiting.shift());
    }
    function close() {
      if (closing) return;
      closing = true;
      remember("atb-seen-" + n.banner);
      // The bar arrives as the pop-up leaves, laid out first so it knows where to fly.
      bar = makeBar(n);
      bar.style.visibility = "hidden";
      if (still || !card.animate) { done(); return; }
      var from = card.getBoundingClientRect(), to = bar.getBoundingClientRect();
      var s = Math.max(0.15, to.height / from.height);
      var dx = to.left + to.width / 2 - (from.left + from.width / 2);
      var dy = to.top + to.height / 2 - (from.top + from.height / 2);
      try { dlg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, pseudoElement: "::backdrop", fill: "forwards" }); } catch (e) { /* the backdrop just goes */ }
      card.animate([
        { transform: "none", opacity: 1 },
        { transform: "translate(" + dx + "px," + dy + "px) scale(" + s + ")", opacity: 0 }
      ], { duration: 420, easing: "cubic-bezier(.55,0,.3,1)", fill: "forwards" }).onfinish = done;
    }
    dlg.querySelector(".notice-pop-x").addEventListener("click", close);
    dlg.querySelector("[data-close]").addEventListener("click", close);
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
    // A tap on the dimmed page around the card closes it too.
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    var go = dlg.querySelector("a.btn");
    if (go) go.addEventListener("click", function () { remember("atb-seen-" + n.banner); });
    popped = true;
    document.body.appendChild(dlg);
    dlg.showModal();
    if (!still && card.animate) card.animate([{ transform: "scale(.96)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 220, easing: "ease-out" });
  }

  function showNew(all) {
    all = all.filter(function (n) {
      return n.link && (!n.draft || (typeof DRAFTS !== "undefined" && DRAFTS));
    }).slice(0, 3);
    if (!all.length) return;
    var here = location.pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "") || "index";
    function key(kind, n) { return "atb-" + kind + "-new-" + n["new"]; }
    // Without storage everything counts as seen: no card and no count, only the link.
    function has(kind, n) { return !store || !!store.getItem(key(kind, n)); }
    function unseen() { return all.filter(function (n) { return !has("closed", n); }); }
    function drop(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
    // Someone already on the page an item points to has seen what is new.
    all.forEach(function (n) { if ((n.link.split(/[?#]/)[0] || "index") === here) remember(key("closed", n)); });

    // The count of what this device has not opened yet, wherever it is shown.
    var marks = [];
    function mark(cls) { var m = document.createElement("span"); m.className = cls; marks.push(m); return m; }
    function refresh() {
      var c = unseen().length;
      marks.forEach(function (m) {
        m.hidden = !c;
        m.innerHTML = c ? '<span aria-hidden="true">' + c + '</span><span class="visually-hidden"> (' + c + " new)</span>" : "";
      });
    }

    function build(items, onClose) {
      var el = document.createElement("aside");
      el.className = "whats-new";
      el.setAttribute("aria-label", "New on the site");
      el.innerHTML = '<p class="whats-new-head">New on the site</p>' +
        '<button type="button" class="whats-new-close" aria-label="Close"><span aria-hidden="true">&times;</span></button><ul>' +
        items.map(function (n, i) {
          return '<li><a href="' + esc(n.link) + '" data-i="' + i + '">' +
            (n.image ? '<img src="' + esc(n.image) + '" alt="" width="48" height="48">' : "") +
            "<span><strong>" + esc(n.title) + "</strong>" + (n.text ? "<small>" + esc(n.text) + "</small>" : "") + "</span></a></li>";
        }).join("") + "</ul>";
      el.querySelector(".whats-new-close").addEventListener("click", onClose);
      el.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[data-i]");
        if (a) { remember(key("closed", items[+a.getAttribute("data-i")])); refresh(); }
      });
      return el;
    }
    function rise(el) {
      if (!still && el.animate) el.animate([{ transform: "translateY(10px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 280, easing: "ease-out" });
    }

    /* The list's home: "What's new" in the top bar, and in the phone menu where
       the top bar has no room (the count then sits on the menu button). It lists
       everything current, opened or not, so a card closed by accident is not lost. */
    var card = null, panel = null, from = null;
    var toggle = document.querySelector(".nav-toggle");
    function shut(back) {
      drop(panel); panel = null;
      if (from) {
        from.setAttribute("aria-expanded", "false");
        if (back !== false) (from.offsetParent ? from : toggle || from).focus();
      }
      from = null;
    }
    function open(btn) {
      drop(card); card = null;
      var inMenu = btn.className === "nav-new-open";
      if (inMenu && toggle && toggle.getAttribute("aria-expanded") === "true") toggle.click();
      panel = build(all, function () { shut(); });
      panel.tabIndex = -1;
      var r = btn.getBoundingClientRect();
      if (!inMenu && r.width) {
        panel.className += " whats-new--drop";
        panel.style.top = Math.round(r.bottom + window.pageYOffset + 8) + "px";
        panel.style.right = Math.max(12, Math.round(document.documentElement.clientWidth - r.right)) + "px";
      }
      document.body.appendChild(panel);
      from = btn;
      btn.setAttribute("aria-expanded", "true");
      all.forEach(function (n) { remember(key("seen", n)); remember(key("closed", n)); });
      refresh();
      panel.focus();
      rise(panel);
    }
    function opener(cls) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = cls;
      b.setAttribute("aria-expanded", "false");
      b.appendChild(document.createTextNode("What's new"));
      b.appendChild(mark("new-count"));
      b.addEventListener("click", function () { if (panel) shut(); else open(b); });
      return b;
    }
    var bar = document.querySelector(".topbar-inner"), menu = document.querySelector("#main-nav ul");
    if (bar) bar.insertBefore(opener("topbar-new"), bar.querySelector(".topbar-madrasah"));
    if (menu) {
      var li = document.createElement("li");
      li.className = "nav-new-item";
      li.appendChild(opener("nav-new-open"));
      menu.appendChild(li);
    }
    if (toggle) toggle.appendChild(mark("new-count nav-toggle-count"));
    refresh();
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel) shut(); });
    document.addEventListener("click", function (e) {
      if (panel && !panel.contains(e.target) && !(from && from.contains(e.target))) shut(false);
    });

    /* The card: once on a device for each new thing, a moment after the page
       loads and never on top of a pop-up. After that the count carries it. */
    var fresh = fromPayment ? [] : unseen().filter(function (n) { return !has("seen", n); });
    if (!fresh.length) return;
    setTimeout(function show() {
      var dlg = document.querySelector("dialog[open]");
      if (dlg) { dlg.addEventListener("close", function () { setTimeout(show, 600); }, { once: true }); return; }
      if (panel) return;
      card = build(fresh, function () {
        fresh.forEach(function (n) { remember(key("closed", n)); });
        drop(card); card = null;
        refresh();
      });
      document.body.appendChild(card);
      fresh.forEach(function (n) { remember(key("seen", n)); });
      rise(card);
    }, 1200);
  }

  function showBanner(n) {
    if (!n || (store && store.getItem("atb-closed-" + n.banner))) return;
    if (store && !store.getItem("atb-seen-" + n.banner) && !fromPayment && typeof HTMLDialogElement === "function") {
      if (popped) waiting.push(n); else popUp(n);
    } else makeBar(n);
  }
  getJSON("assets/notices.json").then(function (d) {
    var current = ((d && d.notices) || []).filter(function (n) {
      return n.title && (!n.from || n.from <= today) && (!n.until || n.until >= today);
    });
    showBanner(current.filter(function (n) { return n.banner; })[0]);
    showNew(current.filter(function (n) { return n["new"]; }));
    var live = current.filter(function (n) { return !n.banner && !n["new"]; }).slice(0, 3);
    if (!live.length || !boxes.length) return;
    var html = live.map(function (n) {
      return '<div class="notice" role="note"><span class="notice-kind">' + esc(n.kind || "Notice") + "</span>" +
        "<h3>" + esc(n.title) + "</h3>" +
        (n.text || n.link ? "<p>" + esc(n.text || "") +
          (n.link ? (n.text ? " " : "") + '<a href="' + esc(n.link) + '">' + esc(n.link_text || "More") + "</a>" : "") + "</p>" : "") +
      "</div>";
    }).join("");
    boxes.forEach(function (b) { b.innerHTML = html; });
  }).catch(function () { /* no notices file, or a broken one: show nothing */ });

  /* A jama'at time that moves is a banner too, and nobody has to write it. The
     timetable marks each day whose jama'at times differ from the day before
     ("was": the times they were, from scripts/fetch_prayer_times.py). The day
     before, and on the day itself, that becomes a banner named after the day,
     so each change pops up once on a device and is closed once. Maghrib and
     the start times follow the sun and are never announced. */
  var MOVES = {
    fajr: "Fajr jama'at", dhuhr: "Dhuhr jama'at", khutbah: "the Jumu'ah khutbah",
    jumuah: "the Jumu'ah jama'at", asr: "Asr jama'at", isha: "Isha jama'at"
  };
  function timesChange(days) {
    var next = new Date(today + "T12:00:00Z");
    next.setUTCDate(next.getUTCDate() + 1);
    var tomorrow = next.toISOString().slice(0, 10), day = null, ahead = true;
    function find(date) { return (days || []).filter(function (d) { return d.date === date && d.was; })[0] || null; }
    day = find(tomorrow);
    if (!day) { day = find(today); ahead = false; }
    if (!day) return null;
    var HM = /^\d\d:\d\d$/, moved = [];
    Object.keys(MOVES).forEach(function (k) {
      var now = k === "khutbah" ? (day.times || {}).jumuah : (day.iqamah || {})[k], was = day.was[k];
      // The khutbah says when to come; its jama'at follows it and need not be read out as well.
      if (k === "jumuah" && day.was.khutbah) return;
      if (HM.test(was || "") && HM.test(now || "") && now !== was) moved.push({ key: k, text: MOVES[k] + " is at " + now + " instead of " + was });
    });
    if (!moved.length) return null;
    var what = moved.length > 1 ? "Jama'at times" : /khutbah|jumuah/.test(moved[0].key) ? "The Jumu'ah time" : MOVES[moved[0].key];
    var many = moved.length > 1;
    var list = moved.map(function (m) { return m.text; });
    var last = list.pop();
    var on = new Date(day.date + "T12:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" });
    return {
      kind: "Prayer times",
      banner: "times-" + day.date,
      title: what + (ahead ? (many ? " change tomorrow." : " changes tomorrow.") : (many ? " have changed." : " has changed.")),
      text: "From " + (ahead ? "tomorrow" : "today") + ", " + on + ", " + (list.length ? list.join(", ") + " and " : "") + last + ".",
      link: "prayer-times",
      link_text: "See the prayer times"
    };
  }
  // Changes that have passed need not be remembered on the device for ever.
  if (store) try {
    Object.keys(store).forEach(function (k) {
      var m = /^atb-(?:seen|closed)-times-(\d{4}-\d{2}-\d{2})$/.exec(k);
      if (m && m[1] < today) store.removeItem(k);
    });
  } catch (e) { /* leave them */ }
  prayerTimes().then(function (d) { showBanner(timesChange(d && d.days)); })
    .catch(function () { /* no timetable: the prayer times say so themselves */ });
})();

/* Monthly timetables: the masjid's printed sheet for each month, as a PDF,
   listed in assets/timetables.json, as buttons in the prayer times page's
   heading band. A month shows until it has ended (Europe/London), so
   October's button goes by itself on 1 November. Each opens in the browser's
   own PDF viewer, in a new tab, which has its own download button: Ali wanted
   people to see the timetable first and choose to download it. */
(function () {
  var box = document.getElementById("month-timetables");
  if (!box) return;
  var month = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit" }).format(new Date());
  getJSON("assets/timetables.json").then(function (d) {
    var live = ((d && d.months) || []).filter(function (m) { return m.month && m.file && m.month >= month; }).slice(0, 2);
    box.innerHTML = live.map(function (m, i) {
      var name = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(m.month + "-01T12:00:00Z"));
      return '<a class="btn ' + (i ? "btn-ghost" : "btn-gold") + '" href="' + esc(m.file) + '" target="_blank" rel="noopener">' +
        esc(name) + " timetable (PDF)</a>";
    }).join("");
  }).catch(function () { /* no list, or a broken one: the week table and print button still stand */ });
})();

/* Brown or navy: the madrasah's two colour options, previewable side by side.
   Add ?furqan=navy or ?furqan=brown to any address; the choice is kept for the
   visit and a small switch appears. Without the parameter nothing happens and
   the default (brown) shows. Remove this once the trustees have chosen. */
(function () {
  var KEY = "furqan-colour";
  var choice = new URLSearchParams(window.location.search).get("furqan");
  try {
    if (choice) window.sessionStorage.setItem(KEY, choice);
    else choice = window.sessionStorage.getItem(KEY);
  } catch (e) { /* private window: preview just this page */ }
  if (choice !== "navy" && choice !== "brown") return;

  var root = document.documentElement;
  function apply(c) {
    if (c === "navy") root.setAttribute("data-furqan", "navy");
    else root.removeAttribute("data-furqan");
  }
  apply(choice);

  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div");
    bar.className = "colour-preview";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Preview the madrasah colour");
    bar.innerHTML = "<span>Preview</span>" +
      '<button type="button" data-c="brown"><span style="background:#52322e"></span>Brown</button>' +
      '<button type="button" data-c="navy"><span style="background:#003060"></span>Navy</button>';
    var buttons = bar.querySelectorAll("button");
    function mark() {
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-c") === choice)); });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        choice = b.getAttribute("data-c");
        try { window.sessionStorage.setItem(KEY, choice); } catch (e) { /* fine */ }
        apply(choice);
        mark();
      });
    });
    mark();
    document.body.appendChild(bar);
  });
})();

var MONTHS = ["January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December"];

document.addEventListener("DOMContentLoaded", function () {

  // Footer year.
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu.
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    var setOpen = function (open) {
      header.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () {
      var open = !header.classList.contains("is-open");
      setOpen(open);
      // Put keyboard and screen-reader users straight into the menu.
      if (open) {
        var first = header.querySelector(".main-nav a");
        if (first) first.focus();
      }
    });
    // A tap anywhere outside the header closes the menu.
    document.addEventListener("click", function (e) {
      if (header.classList.contains("is-open") && !header.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    header.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
  }

  // Post-payment thank-you. GoCardless returns donors to the site with
  // ?thanks=oneoff or ?thanks=monthly, so this runs on whichever page it lands on.
  var thanks = new URLSearchParams(window.location.search).get("thanks");
  if (thanks) {
    var messages = {
      oneoff: "Thank you for your donation. May Allah accept it and reward you abundantly.",
      monthly: "Your monthly donation is all set up - may Allah make it an ongoing sadaqah jariyah for you."
    };
    var banner = document.createElement("div");
    banner.className = "thanks-banner";
    banner.setAttribute("role", "status");
    banner.innerHTML = "<strong>JazakAllahu Khayran!</strong><span></span>";
    banner.querySelector("span").textContent =
      messages[thanks] || "Thank you for your donation. May Allah accept it and reward you abundantly.";
    document.body.insertBefore(banner, document.body.firstChild);
    // Clear the parameter so a refresh does not show the banner again.
    if (window.history.replaceState) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  }

});

/* --------------------------------------------------------------------------
   Prayer times.

   Rendered from assets/prayer-times.json, rebuilt every night by a GitHub
   Action from the masjid's own printed monthly timetable (typed into
   scripts/timetable/; Masjidbox only for a day no typed month covers yet).
   Feeds four places: today's card
   (#prayer-times), the week grid (#prayer-week), the line in the top bar
   (#topbar-next) and the Jumu'ah note on the homepage (#visit-jumuah).

   Everything here works in Europe/London rather than the visitor's timezone:
   someone opening the site from abroad must still see Birmingham's times and
   Birmingham's idea of "today".

   "Next" is measured against the iqamah where there is one, because that is
   when the congregation stands and when people need to be here. A prayer
   whose start time has passed but whose jama'ah has not is still next.

   If the data is missing, or holds no entry for today, each place says so and
   points to the month's printed timetable (the PDF buttons on the prayer times
   page). It never shows guessed or stale times. It no longer links to
   Masjidbox, whose times disagreed with the masjid's sheet.
   -------------------------------------------------------------------------- */
(function () {
  var todayEl = document.getElementById("prayer-times");
  var weekEl = document.getElementById("prayer-week");
  var barEl = document.getElementById("topbar-next");
  var jumEl = document.getElementById("visit-jumuah");
  if (!todayEl && !weekEl && !barEl && !jumEl) return;

  var TZ = "Europe/London";
  var LABELS = {
    fajr: "Fajr", sunrise: "Sunrise", dhuhr: "Dhuhr", jumuah: "Jumu'ah",
    asr: "Asr", maghrib: "Maghrib", isha: "Isha"
  };
  var ORDER = ["fajr", "sunrise", "dhuhr", "jumuah", "asr", "maghrib", "isha"];
  // Prayers that can be "next". Sunrise is not a prayer, and Dhuhr is skipped on
  // Fridays because the congregation prays Jumu'ah instead.
  var CONGREGATIONAL = ["fajr", "dhuhr", "jumuah", "asr", "maghrib", "isha"];
  // An empty cell: a plain hyphen to the eye, "none" to a screen reader.
  var DASH = '<span aria-hidden="true">-</span><span class="visually-hidden">none</span>';

  /** Date and time in Birmingham, wherever the visitor happens to be. */
  function londonNow() {
    var parts = {};
    new Intl.DateTimeFormat("en-GB", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
    var hour = parts.hour === "24" ? "00" : parts.hour;
    return {
      date: parts.year + "-" + parts.month + "-" + parts.day,
      clock: hour + ":" + parts.minute + ":" + parts.second,
      minutes: Number(hour) * 60 + Number(parts.minute),
      seconds: Number(hour) * 3600 + Number(parts.minute) * 60 + Number(parts.second)
    };
  }

  function asDate(iso) {
    var p = iso.split("-");
    return new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])));
  }

  function prettyDate(iso, opts) {
    return asDate(iso).toLocaleDateString("en-GB", Object.assign(
      { timeZone: "UTC" },
      opts || { weekday: "long", day: "numeric", month: "long", year: "numeric" }
    ));
  }

  function isFriday(iso) { return asDate(iso).getUTCDay() === 5; }

  function toMinutes(hm) {
    var p = hm.split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }

  function fallback(el, message) {
    if (!el) return;
    el.innerHTML = '<p class="prayer-fallback">' + message +
      ' <a href="prayer-times#month-timetables">See this month&rsquo;s printed timetable</a>.</p>';
  }

  function applies(day, k) {
    var friday = isFriday(day.date);
    if (friday && k === "dhuhr") return false;
    if (!friday && k === "jumuah") return false;
    return true;
  }

  /** When the congregation stands: the iqamah if there is one, else the start. */
  function standsAt(day, k) {
    return (day.iqamah && day.iqamah[k]) || day.times[k] || null;
  }

  /** Which prayer is next on this day, or null once the day's prayers are done. */
  function nextPrayer(day, minutes) {
    for (var i = 0; i < ORDER.length; i++) {
      var k = ORDER[i];
      if (CONGREGATIONAL.indexOf(k) === -1 || !applies(day, k)) continue;
      var at = standsAt(day, k);
      if (at && toMinutes(at) > minutes) return k;
    }
    return null;
  }

  function iqamahFor(day, k) {
    // Sunrise is not prayed in congregation, and on Fridays Jumu'ah carries the
    // congregational time, so Dhuhr must not advertise an iqamah of its own.
    if (k === "sunrise" || (isFriday(day.date) && k === "dhuhr")) return null;
    return day.iqamah && day.iqamah[k] ? day.iqamah[k] : null;
  }

  function rowsFor(day, nextKey, minutes) {
    var friday = isFriday(day.date);
    var html = "";
    ORDER.forEach(function (k) {
      if (!day.times[k] && !(day.iqamah && day.iqamah[k])) return;
      if (!friday && k === "jumuah") return;
      var iq = iqamahFor(day, k);
      var cls = [];
      if (k === nextKey) cls.push("is-next");
      if (k === "jumuah") cls.push("is-jumuah");
      var at = standsAt(day, k);
      if (minutes != null && k !== nextKey && at && toMinutes(at) <= minutes) cls.push("is-passed");
      html += "<tr" + (cls.length ? ' class="' + cls.join(" ") + '"' : "") + ">" +
        '<th scope="row">' + LABELS[k] +
          (k === nextKey ? ' <span class="next-tag">Next</span>' : "") + "</th>" +
        "<td>" + (day.times[k] || DASH) + "</td><td>" + (iq || DASH) + "</td></tr>";
    });
    return html;
  }

  /** Tomorrow's first prayer, for the hours between Isha and midnight. */
  function tomorrowFajr(days, todayDate) {
    for (var i = 0; i < days.length; i++) {
      if (days[i].date > todayDate && standsAt(days[i], "fajr")) return days[i];
    }
    return null;
  }

  function nextJumuah(days, fromDate) {
    for (var i = 0; i < days.length; i++) {
      if (days[i].date >= fromDate && days[i].times.jumuah) return days[i];
    }
    return null;
  }

  function jumuahLine(d, todayDate) {
    var when = d.date === todayDate ? "today" : "this " + prettyDate(d.date, { weekday: "long" });
    return "<strong>Jumu&rsquo;ah</strong> " + when + ": khutbah " + d.times.jumuah +
      (d.iqamah && d.iqamah.jumuah ? ", iqamah " + d.iqamah.jumuah : "");
  }

  // "in 2 hr 14 min" when there is over an hour to go; under an hour the
  // seconds show too, and the callers repaint every second, so the line is
  // visibly alive rather than looking stuck between minute changes.
  function countdown(fromSeconds, hm, plusDay) {
    var target = toMinutes(hm) * 60 + (plusDay ? 86400 : 0);
    var left = Math.max(0, target - fromSeconds);
    if (left < 1) return "now";
    var h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), sec = left % 60, out = [];
    if (h) {
      out.push(h + " hr");
      if (Math.round((left % 3600) / 60)) out.push(Math.round((left % 3600) / 60) + " min");
      return "in " + out.join(" ");
    }
    if (m) out.push(m + " min");
    out.push(sec + " s");
    return "in " + out.join(" ");
  }

  /** What is next, as data: today's next prayer, or Fajr tomorrow. */
  function whatsNext(data, day, now) {
    var k = nextPrayer(day, now.minutes);
    if (k) return { key: k, day: day, tomorrow: false };
    var t = tomorrowFajr(data.days, day.date);
    return t ? { key: "fajr", day: t, tomorrow: true } : null;
  }

  function nextBlock(data, day, now) {
    var n = whatsNext(data, day, now);
    if (!n) return "";
    var iq = iqamahFor(n.day, n.key);
    var start = n.day.times[n.key];
    var at = standsAt(n.day, n.key);
    return '<div class="prayer-next" aria-live="polite">' +
      '<span class="prayer-next-label">Next prayer' + (n.tomorrow ? ", tomorrow" : "") + "</span>" +
      '<span class="prayer-next-name">' + LABELS[n.key] + "</span>" +
      '<span class="prayer-next-when">' + (iq ? "Iqamah" : "Begins") + " <b>" + at + "</b>" +
        (iq && start ? "Begins " + start : "") + "</span>" +
      '<span class="prayer-next-count">' + countdown(now.seconds, at, n.tomorrow) + "</span>" +
    "</div>";
  }

  function findToday(data, now) {
    for (var i = 0; i < data.days.length; i++) {
      if (data.days[i].date === now.date) return data.days[i];
    }
    return null;
  }

  function renderToday(data) {
    var now = londonNow();
    var day = findToday(data, now);
    if (!day) {
      fallback(todayEl, "Today&rsquo;s prayer times are not available right now.");
      return;
    }

    function paint(t) {
      var jum = isFriday(day.date) ? null : nextJumuah(data.days, t.date);
      var n = nextPrayer(day, t.minutes);
      todayEl.innerHTML =
        '<div class="prayer-dates">' +
          '<span class="prayer-greg">' + prettyDate(day.date) + "</span>" +
          '<span class="prayer-now">Now <b id="prayer-clock">' + t.clock.slice(0, 5) + "</b></span>" +
        "</div>" +
        (day.hijri ? '<p class="prayer-hijri" lang="ar" dir="rtl">' + esc(day.hijri) + "</p>" : "") +
        nextBlock(data, day, t) +
        '<table class="prayer-table"><caption class="visually-hidden">Prayer times for ' +
          prettyDate(day.date) + '</caption><thead><tr>' +
          '<th scope="col">Prayer</th><th scope="col">Begins</th><th scope="col">Iqamah</th>' +
        "</tr></thead><tbody>" + rowsFor(day, n, t.minutes) + "</tbody></table>" +
        (jum ? '<p class="prayer-jumuah">' + jumuahLine(jum, t.date) + "</p>" : "");
    }

    paint(now);
    // Repaint once a minute so "next", the countdown and the passed rows move
    // along, and reload once the date rolls over so the page never sits on
    // yesterday. The clock itself ticks every second.
    var lastMinute = now.minutes;
    setInterval(function () {
      var t = londonNow();
      if (t.date !== day.date) { window.location.reload(); return; }
      if (t.minutes !== lastMinute) { lastMinute = t.minutes; paint(t); return; }
      var clock = document.getElementById("prayer-clock");
      if (clock) clock.textContent = t.clock.slice(0, 5);
      var count = todayEl.querySelector(".prayer-next-count");
      var n = whatsNext(data, day, t);
      if (count && n) count.textContent = countdown(t.seconds, standsAt(n.day, n.key), n.tomorrow);
    }, 1000);
  }

  function renderWeek(data) {
    var now = londonNow();
    var days = data.days.filter(function (d) { return d.date >= now.date; }).slice(0, 7);
    if (!days.length) {
      fallback(weekEl, "The weekly timetable is not available right now.");
      return;
    }
    var hasJumuah = days.some(function (d) { return d.times.jumuah; });
    var head = "<tr><th scope=\"col\"><span class=\"visually-hidden\">Prayer</span></th>" + days.map(function (d) {
      return '<th scope="col"' + (d.date === now.date ? ' class="is-today"' : "") + ">" +
        prettyDate(d.date, { weekday: "short" }) +
        "<span>" + prettyDate(d.date, { day: "numeric" }) + "</span>" +
        prettyDate(d.date, { month: "short" }) + "</th>";
    }).join("") + "</tr>";

    var body = ORDER.filter(function (k) { return k !== "jumuah" || hasJumuah; }).map(function (k) {
      return '<tr><th scope="row">' + LABELS[k] + "</th>" + days.map(function (d) {
        var cls = d.date === now.date ? ' class="is-today"' : "";
        if (!applies(d, k)) {
          return "<td" + cls + '><span class="visually-hidden">' +
            (k === "dhuhr" ? "Jumu'ah instead" : "None") + "</span>" + '<span aria-hidden="true">' + DASH + "</span></td>";
        }
        var start = d.times[k], iq = iqamahFor(d, k);
        if (!start && !iq) return "<td" + cls + ">" + DASH + "</td>";
        return "<td" + cls + ">" +
          (iq ? "<small>" + (start || DASH) + "</small><b>" + iq + "</b>" : "<b>" + start + "</b>") + "</td>";
      }).join("") + "</tr>";
    }).join("");

    weekEl.innerHTML = '<div class="week-wrap" tabindex="0" role="region" aria-label="Prayer times for the week ahead">' +
      '<table class="week-table"><caption class="visually-hidden">Prayer times for the week ahead. ' +
      "In each cell the start time is above and the iqamah below.</caption>" +
      "<thead>" + head + "</thead><tbody>" + body + "</tbody></table></div>";
  }

  function renderBar(data) {
    function paint() {
      var now = londonNow();
      var day = findToday(data, now);
      if (!day) return;
      var n = whatsNext(data, day, now);
      if (!n) return;
      var at = standsAt(n.day, n.key);
      barEl.innerHTML = '<a href="prayer-times"><span class="gold">Next</span> <b>' + LABELS[n.key] +
        "</b>" + (n.tomorrow ? " tomorrow" : "") + ' <b class="tabular">' + at + "</b> &middot; " +
        countdown(now.seconds, at, n.tomorrow) + "</a>";
    }
    paint();
    setInterval(paint, 1000);
  }

  function renderJumuah(data) {
    var now = londonNow();
    var d = nextJumuah(data.days, now.date);
    if (d) jumEl.innerHTML = "<p>" + jumuahLine(d, now.date) + ".</p>";
  }

  prayerTimes()
    .then(function (data) {
      if (!data || !data.days || !data.days.length) throw new Error("empty timetable");
      if (todayEl) renderToday(data);
      if (weekEl) renderWeek(data);
      if (barEl) renderBar(data);
      if (jumEl) renderJumuah(data);
    })
    .catch(function () {
      fallback(todayEl, "Prayer times could not be loaded.");
      fallback(weekEl, "The weekly timetable could not be loaded.");
    });
})();

/* ---------------------------------------------------------------------------
   Events, and the recorded talks.

   Both render from plain JSON files in assets/. events.json is written by hand
   and reviewed before publishing; youtube.json is refreshed nightly from the
   channel's public feed. Neither contacts a third party: posters and
   thumbnails are served from this site.
   --------------------------------------------------------------------------- */
(function () {
  var listEl = document.getElementById("events-list");
  var videoEl = document.getElementById("video-list");
  var homeEvents = document.getElementById("home-events");
  var homeTalks = document.getElementById("home-talks");
  if (!listEl && !videoEl && !homeEvents && !homeTalks) return;

  function parts(iso) {
    var b = String(iso).split("-");
    return { y: +b[0], m: +b[1], d: b.length > 2 ? +b[2] : null };
  }

  function monthName(p) { return MONTHS[p.m - 1] || ""; }

  /* "11 April 2026", "March 2026", "21 July to 24 August 2025", "29 to 31 December 2023" */
  function formatWhen(ev) {
    var s = parts(ev.start);
    if (ev.precision === "month" || s.d === null) return monthName(s) + " " + s.y;

    var from = s.d + " " + monthName(s);
    if (!ev.end) return from + " " + s.y;

    var e = parts(ev.end);
    if (e.y === s.y && e.m === s.m) return s.d + " to " + e.d + " " + monthName(e) + " " + e.y;
    if (e.y === s.y) return from + " to " + e.d + " " + monthName(e) + " " + e.y;
    return from + " " + s.y + " to " + e.d + " " + monthName(e) + " " + e.y;
  }

  /* Split into upcoming (soonest first) and past (newest first). Compares at the
     entry's own precision, so a month-only "2026-03" is weighed against
     "2026-09" rather than against a full date it cannot match. A day either
     side does not matter here, so UTC rather than London is fine. */
  function split(events) {
    var today = new Date().toISOString().slice(0, 10);
    var upcoming = [], past = [];
    events.forEach(function (e) {
      var start = String(e.end || e.start);
      (start >= today.slice(0, start.length) ? upcoming : past).push(e);
    });
    upcoming.sort(function (a, b) { return a.start < b.start ? -1 : 1; });
    past.sort(function (a, b) { return a.start > b.start ? -1 : 1; });
    return { upcoming: upcoming, past: past };
  }

  /* An event with a page of its own (photographs, a film) carries "page", the
     page's clean address, and "page_label", the words of the link to it. */
  function eventHtml(ev) {
    return '<li class="event">' +
      '<div class="event-when">' +
        '<span class="event-date">' + esc(formatWhen(ev)) + "</span>" +
        (ev.time ? '<span class="event-time">' + esc(ev.time) + "</span>" : "") +
      "</div>" +
      '<div class="event-body">' +
        (ev.kind ? '<span class="event-kind">' + esc(ev.kind) + "</span>" : "") +
        "<h3>" + (ev.page ? '<a href="' + esc(ev.page) + '">' + esc(ev.title) + "</a>" : esc(ev.title)) + "</h3>" +
        "<p>" + esc(ev.summary) + "</p>" +
        (ev.credit ? '<span class="event-with">' + esc(ev.credit) + "</span>" : "") +
        (ev.page ? '<p class="event-more"><a class="more" href="' + esc(ev.page) + '">' + esc(ev.page_label || "More about this event") + "</a></p>" : "") +
      "</div>" +
      (ev.image
        ? '<a class="event-poster" href="' + esc(ev.page || ev.image) + '" title="' + (ev.page ? esc(ev.page_label || ev.title) : "Open the poster full size") + '">' +
          '<img src="' + esc(ev.image) + '" alt="' + esc(ev.image_alt || "") + '" loading="lazy" width="560" height="700" /></a>'
        : "") +
    "</li>";
  }

  function renderEvents(events) {
    if (!events.length) {
      listEl.innerHTML = '<p class="events-empty">No events are listed yet.</p>';
      return;
    }
    var s = split(events);
    var html = "";
    if (s.upcoming.length) {
      html += '<h2 class="event-year event-year--next">Coming up</h2><ul class="event-list">' +
              s.upcoming.map(eventHtml).join("") + "</ul>";
    }
    var year = null;
    s.past.forEach(function (ev) {
      var y = String(ev.start).slice(0, 4);
      if (y !== year) {
        if (year !== null) html += "</ul>";
        html += '<h2 class="event-year">' + esc(y) + '</h2><ul class="event-list">';
        year = y;
      }
      html += eventHtml(ev);
    });
    if (year !== null) html += "</ul>";
    listEl.innerHTML = html;
  }

  /* An event with no poster shows its date, as a leaf torn off a calendar. */
  function dateLeaf(ev) {
    var p = parts(ev.start);
    var month = (MONTHS[p.m - 1] || "").slice(0, 3);
    return '<span class="feed-thumb feed-leaf" aria-hidden="true">' +
      (p.d !== null && ev.precision !== "month"
        ? "<b>" + p.d + "</b><span>" + month + "</span>"
        : "<b>" + month + "</b><span>" + p.y + "</span>") +
      "</span>";
  }

  function renderHomeEvents(events) {
    var s = split(events);
    var pick = s.upcoming.concat(s.past).slice(0, 3);
    if (!pick.length) {
      homeEvents.innerHTML = '<p class="feed-empty">No events are listed yet.</p>';
      return;
    }
    homeEvents.innerHTML = '<ul class="feed-list">' + pick.map(function (ev) {
      var upcoming = s.upcoming.indexOf(ev) !== -1;
      return '<li class="feed-item">' +
        (ev.image
          ? '<img class="feed-thumb" src="' + esc(ev.image) + '" alt="" loading="lazy" width="72" height="90" />'
          : dateLeaf(ev)) +
        "<div><h4>" + (ev.page ? '<a href="' + esc(ev.page) + '">' + esc(ev.title) + "</a>" : esc(ev.title)) + "</h4>" +
        '<p class="feed-meta"><b>' + (upcoming ? "Coming up" : esc(ev.kind)) + "</b> &middot; " +
        esc(formatWhen(ev)) + "</p></div></li>";
    }).join("") + "</ul>";
  }

  function when(v) {
    var p = parts(v.published);
    return p.d + " " + monthName(p) + " " + p.y;
  }

  function thumb(v) {
    return v.thumb
      ? '<div class="video-thumb"><img src="' + esc(v.thumb) + '" alt="" loading="lazy" width="480" height="270" /></div>'
      : "";
  }

  function renderVideos(videos) {
    if (!videos.length) {
      videoEl.innerHTML = '<p class="video-empty">No recordings are listed yet.</p>';
      return;
    }
    videoEl.innerHTML = videos.map(function (v) {
      return '<a class="video-card" href="' + esc(v.url) + '" target="_blank" rel="noopener">' + thumb(v) +
        '<div class="video-meta"><h3>' + esc(v.title) + "</h3>" +
        '<span class="video-date">' + esc(when(v)) + "</span></div></a>";
    }).join("");
  }

  function renderHomeTalks(videos) {
    if (!videos.length) {
      homeTalks.innerHTML = '<p class="feed-empty">No recordings are listed yet.</p>';
      return;
    }
    // Lead with the newest full talk rather than a short clip.
    var lead = videos.filter(function (v) { return !v.short; })[0] || videos[0];
    var rest = videos.filter(function (v) { return v !== lead; }).slice(0, 3);
    homeTalks.innerHTML =
      '<a class="talk-feature" href="' + esc(lead.url) + '" target="_blank" rel="noopener">' + thumb(lead) +
        "<h4>" + esc(lead.title) + '</h4><span class="video-date">' + esc(when(lead)) + "</span></a>" +
      '<ul class="talk-list">' + rest.map(function (v) {
        return '<li><a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.title) +
          "<span>" + esc(when(v)) + "</span></a></li>";
      }).join("") + "</ul>";
  }

  if (listEl || homeEvents) {
    getJSON("assets/events.json")
      .then(function (d) {
        var events = (d && d.events) || [];
        if (listEl) renderEvents(events);
        if (homeEvents) renderHomeEvents(events);
      })
      .catch(function () {
        var msg = '<p class="events-empty">The list of events could not be loaded. ' +
          'Please try again, or see the masjid’s ' +
          '<a href="https://www.instagram.com/masjid.attarbiya/" target="_blank" rel="noopener">Instagram</a>.</p>';
        if (listEl) listEl.innerHTML = msg;
        if (homeEvents) homeEvents.innerHTML = msg;
      });
  }

  if (videoEl || homeTalks) {
    getJSON("assets/youtube.json")
      .then(function (d) {
        var videos = (d && d.videos) || [];
        if (videoEl) renderVideos(videos);
        if (homeTalks) renderHomeTalks(videos);
      })
      .catch(function () {
        var msg = '<p class="video-empty">The recordings could not be loaded. ' +
          'They are all on the masjid’s ' +
          '<a href="https://www.youtube.com/@MasjidAttarbiyaBirmingham" target="_blank" rel="noopener">YouTube channel</a>.</p>';
        if (videoEl) videoEl.innerHTML = msg;
        if (homeTalks) homeTalks.innerHTML = msg;
      });
  }
})();

/* ---------------------------------------------------------------------------
   Weekly classes with a page of their own: Seerah Nights (/seerah), the sisters'
   Aqeedah class (/aqeedah) and the Names of Allah (/names). Each page shows the
   next class, and Seerah Nights lists anything shared from past ones.

   assets/classes/<id>.json gives the weekday, the time ("time", or "after":
   "isha" for a class that follows Isha), the start date once it is known, the
   weeks off and what was shared from each class. A class that follows Isha shows
   that evening's Isha jama'at from the week's prayer times, which come from the
   masjid's printed sheet, so no prayer time is typed anywhere. Until a class has
   a start date its card says only what is known: the day and the time. With an
   "end" the card says when the book or series finishes ("end_note"), and after
   it what comes next ("ended"), never a date nobody has given.

   In the markup: data-next-class="<id>" on a card (the class's page, and the
   homepage's feature), data-sessions="<id>" on the list of lessons,
   data-ask="<id>" on the live-questions box (written with hidden), and a
   .class-share button with data-share-url, -title and -text.
   --------------------------------------------------------------------------- */
(function () {
  var nextEls = document.querySelectorAll("[data-next-class]");
  var listEls = document.querySelectorAll("[data-sessions]");
  var shareBtns = document.querySelectorAll(".class-share");
  var askEls = document.querySelectorAll("[data-ask]");
  if (!nextEls.length && !listEls.length && !shareBtns.length && !askEls.length) return;

  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  // How long after it begins a class still counts as "today": once it has had
  // time to finish, the card looks to the next week. After Isha, from Isha's jama'at.
  // The classes have no end time, so these are generous: Seerah Nights has run
  // long after Isha (15 December 2026). Nothing shows them on the page.
  var LATE_AFTER_ISHA = 180, LATE_FIXED = 90;

  function asUTC(iso) { var p = iso.split("-"); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); }
  function addDays(iso, n) { var d = asUTC(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function longDate(iso, withYear) {
    var d = asUTC(iso);
    return DAYS[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()] +
      (withYear ? " " + d.getUTCFullYear() : "");
  }
  function toMinutes(hm) { var p = hm.split(":"); return p[0] * 60 + Number(p[1]); }

  function ishaOn(prayers, iso) {
    var days = (prayers && prayers.days) || [];
    for (var i = 0; i < days.length; i++) {
      if (days[i].date !== iso) continue;
      return (days[i].iqamah && days[i].iqamah.isha) || (days[i].times && days[i].times.isha) || null;
    }
    return null;
  }

  /* "At 17:30.", "From 19:30.", or after Isha with that evening's time if known. */
  function timeLine(c, prayers, iso) {
    if (c.after === "isha") {
      var isha = iso && ishaOn(prayers, iso);
      return isha
        ? "After Isha, which is prayed at <b>" + esc(isha) + "</b>."
        : iso
          ? 'After Isha. That evening&rsquo;s time goes up on the <a href="prayer-times">prayer times page</a> the week before.'
          : 'After Isha. Isha&rsquo;s time is on the <a href="prayer-times">prayer times page</a>.';
    }
    return (c.open_ended ? "From" : "At") + " <b>" + esc(c.time) + "</b>.";
  }

  function isOff(c, iso) { return (c.off || []).some(function (o) { return o.date === iso; }); }
  function offNote(c, iso) {
    var o = (c.off || []).filter(function (x) { return x.date === iso; })[0];
    return (o && o.note) || "";
  }
  function isEvening(c) { return c.after === "isha" || c.time >= "18:00"; }

  /* When a class has had time to finish: after that the next class is a week on. */
  function overAt(c, prayers, iso) {
    var isha = ishaOn(prayers, iso);
    return c.after === "isha"
      ? (isha ? toMinutes(isha) + LATE_AFTER_ISHA : 22 * 60)
      : toMinutes(c.time) + LATE_FIXED;
  }

  /* The day of the next class: today until it has had time to finish, then the
     class's next weekday, skipping the weeks off. */
  function nextClassDay(c, prayers, now) {
    var weekday = DAYS.indexOf(c.weekday);
    var d = now.date < c.start ? c.start : now.date;
    while (asUTC(d).getUTCDay() !== weekday) d = addDays(d, 1);
    if (d === now.date && now.minutes >= overAt(c, prayers, d)) d = addDays(d, 7);
    for (var guard = 0; isOff(c, d) && guard < 52; guard++) d = addDays(d, 7);
    return d;
  }

  /* Every class from the start up to a day, weeks off left out: the lessons, in
     order, so that the third of them is Lesson 3. A week with no class must be in
     "off", or it is counted. */
  function classDays(c, upTo) {
    var weekday = DAYS.indexOf(c.weekday), out = [], d = c.start;
    while (asUTC(d).getUTCDay() !== weekday) d = addDays(d, 1);
    for (var guard = 0; d <= upTo && guard < 600; guard++, d = addDays(d, 7)) {
      if (c.end && d > c.end) break;
      if (!isOff(c, d)) out.push(d);
    }
    return out;
  }

  var COUNT = ["", "a week", "two weeks", "three weeks", "four weeks", "five weeks", "six weeks"];

  function renderNext(el, c, prayers) {
    var now = londonClock();
    var thisYear = now.date.slice(0, 4);
    function dated(iso) { return esc(longDate(iso, iso.slice(0, 4) !== thisYear)); }

    // No start date yet: the day and the time, and nothing that could be wrong.
    if (!c.start) {
      el.innerHTML = '<p class="next-class-label">Weekly</p>' +
        '<p class="next-class-day">Every ' + esc(c.weekday) + "</p>" +
        '<p class="next-class-time">' + timeLine(c, prayers, null) + "</p>";
      return;
    }

    var d = nextClassDay(c, prayers, now);

    // Past the last class: what the file says comes next ("ended"), and no date,
    // since nobody has given one.
    if (c.end && d > c.end) {
      var ended = c.ended || {};
      el.innerHTML = '<p class="next-class-label">' + esc(c.title) + "</p>" +
        '<p class="next-class-day">' + esc(ended.title || "This series has finished") + "</p>" +
        (ended.note ? '<p class="next-class-time">' + esc(ended.note) + "</p>" : "");
      return;
    }

    var evening = isEvening(c);
    var when = d === now.date ? (evening ? "Tonight, " : "Today, ") : d === addDays(now.date, 1) ? "Tomorrow, " : "";
    var lesson = c.numbered ? classDays(c, d).length : 0;

    // The weeks off. Those between today and the next class: a break we are in.
    // Those straight after it: a break coming, set out week by week down to the
    // class it ends with. Any others within a month: a line each, as before.
    var offs = (c.off || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; });
    var during = offs.filter(function (o) { return o.date >= now.date && o.date < d; });
    var after = [], back = addDays(d, 7);
    for (; isOff(c, back) && after.length < 12; back = addDays(back, 7)) after.push(back);
    if (c.end && back > c.end) back = null;
    var later = offs.filter(function (o) {
      return o.date > d && o.date <= addDays(d, 28) && after.indexOf(o.date) === -1;
    });

    // A break set out week by week, down to the class it ends with.
    function breakBox(title, weeks, backOn, backLesson) {
      return '<div class="class-break"><p class="class-break-title">' + title + "</p>" +
        '<ul class="class-break-weeks">' +
          weeks.map(function (w) {
            var note = offNote(c, w);
            return '<li><span class="class-break-date">' + dated(w) + '</span><span class="class-break-what">' +
              (w === now.date ? (evening ? "No class tonight" : "No class today") : "No class") +
              (note ? ": " + esc(note) : "") + "</span></li>";
          }).join("") +
          (backOn ? '<li class="class-break-back"><span class="class-break-date">' + dated(backOn) +
            '</span><span class="class-break-what">Back' + (backLesson ? " for Lesson " + backLesson : "") +
            ", in sha Allah</span></li>" : "") +
        "</ul></div>";
    }
    var breakNow = during.length
      ? breakBox("On a break", during.map(function (o) { return o.date; }), d, lesson) : "";
    var breakSoon = after.length
      ? breakBox((d === now.date ? (evening ? "After tonight, " : "After today, ") : "Then ") +
          (COUNT[after.length] || after.length + " weeks") + " off", after, back, lesson ? lesson + 1 : 0)
      : "";

    el.innerHTML =
      '<p class="next-class-label">' + (d === c.start ? "First class" : "Next class") +
        (lesson ? '<span class="next-class-no">Lesson ' + lesson + "</span>" : "") + "</p>" +
      '<p class="next-class-day">' + when + dated(d) + "</p>" +
      '<p class="next-class-time">' + timeLine(c, prayers, d) + "</p>" +
      breakNow + breakSoon +
      later.map(function (o) {
        return '<p class="next-class-off">No class on ' + dated(o.date) + (o.note ? ": " + esc(o.note) : ".") + "</p>";
      }).join("") +
      // When the book or the series finishes, in the file's own words around the date.
      (c.end
        ? '<p class="next-class-off">' + esc(String(c.end_note || "The last class is on {date}.")
            .replace("{date}", longDate(c.end, c.end.slice(0, 4) !== thisYear))) + "</p>"
        : "");
  }

  /* A lesson's quiz: multiple-choice questions from "quiz" in the class's file
     (q, options, answer: which option is right, and an optional "why" and
     "source" shown once it is answered). Every time it starts, the questions
     and each question's answers are put in a new order, so no two goes look
     alike. One question shows at a time, the right answer is marked as soon as
     one is chosen (in words, never by colour alone), and the score comes at the
     end. Nothing is stored and nothing is sent anywhere. */
  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function quizIntro(box, quiz, name) {
    box.innerHTML = '<h4 class="quiz-title">Test yourself</h4>' +
      '<p class="quiz-lede">' + quiz.length + " questions on " + esc(name) +
      ". Your score is shown at the end.</p>" +
      '<button type="button" class="btn btn-teal btn-small">Start the quiz</button>';
    box.querySelector("button").addEventListener("click", function () { quizRun(box, quiz, name); });
  }

  function quizRun(box, quiz, name) {
    var order = shuffled(quiz), at = 0, score = 0;

    function ask() {
      var item = order[at];
      var options = shuffled(item.options.map(function (text, i) {
        return { text: text, right: i === item.answer };
      }));
      box.innerHTML = '<p class="quiz-count">Question ' + (at + 1) + " of " + order.length + "</p>" +
        '<h4 class="quiz-q" tabindex="-1">' + esc(item.q) + "</h4>" +
        '<ul class="quiz-options">' + options.map(function (o, i) {
          return '<li><button type="button" class="quiz-option" data-i="' + i + '"><span>' + esc(o.text) + "</span></button></li>";
        }).join("") + "</ul>" +
        '<div class="quiz-after" aria-live="polite"></div>';
      var buttons = box.querySelectorAll(".quiz-option");
      Array.prototype.forEach.call(buttons, function (b) {
        b.addEventListener("click", function () {
          if (box.querySelector(".quiz-option[aria-disabled]")) return;   // already answered
          var chosen = options[Number(b.getAttribute("data-i"))];
          if (chosen.right) score++;
          Array.prototype.forEach.call(buttons, function (other) {
            var o = options[Number(other.getAttribute("data-i"))];
            other.setAttribute("aria-disabled", "true");
            if (o.right) {
              other.className += " is-right";
              other.insertAdjacentHTML("beforeend", '<b class="quiz-mark">Correct answer</b>');
            } else if (other === b) {
              other.className += " is-wrong";
              other.insertAdjacentHTML("beforeend", '<b class="quiz-mark">Your answer</b>');
            }
          });
          var last = at === order.length - 1;
          var after = box.querySelector(".quiz-after");
          after.innerHTML = '<p class="quiz-result"><b>' + (chosen.right ? "Correct." : "Not quite.") + "</b>" +
              (item.why ? " " + esc(item.why) : "") + "</p>" +
            (item.source ? '<p class="quiz-source">' + esc(item.source) + "</p>" : "") +
            '<button type="button" class="btn btn-teal btn-small">' + (last ? "See your score" : "Next question") + "</button>";
          var next = after.querySelector("button");
          next.addEventListener("click", function () {
            at++;
            if (at < order.length) ask(); else finish();
          });
          next.focus({ preventScroll: true });
        });
      });
      if (at > 0) box.querySelector(".quiz-q").focus({ preventScroll: true });
      keepInView();
    }

    function finish() {
      var all = score === order.length;
      box.innerHTML = '<p class="quiz-count">' + esc(name) + "</p>" +
        '<h4 class="quiz-score" tabindex="-1">You scored ' + score + " out of " + order.length + "</h4>" +
        '<p class="quiz-lede">' + (all ? "Full marks, ma sha Allah."
          : "Have another go whenever you like.") + "</p>" +
        '<button type="button" class="btn ' + (all ? "btn-line" : "btn-teal") + ' btn-small">Try again</button>';
      box.querySelector("button").addEventListener("click", function () { quizRun(box, quiz, name); });
      box.querySelector(".quiz-score").focus({ preventScroll: true });
      keepInView();
    }

    // A long question after a short one can leave the box's top above the screen.
    function keepInView() {
      var r = box.getBoundingClientRect();
      if (r.top < 0 || r.top > window.innerHeight * 0.6) {
        box.scrollIntoView({ block: "start", behavior: "auto" });
      }
    }

    ask();
  }

  /* The class's lessons, in order: "Lesson 1" and its date, then whatever there
     is for it (a title, a few lines, clips, notes). With "numbered", every class
     lists itself, from the start to the next one, which is marked "Tonight" (or
     its day); "sessions" only adds what was shared from one, by its date. A
     lesson with nothing to show yet says its clips are on the way. Clips on the
     masjid's YouTube channel whose title names the class ("youtube") and the
     lesson ("Lesson 2") file themselves under it; others with the class's name
     are listed after the lessons. */
  function renderSessions(el, c, videos, prayers) {
    var now = londonClock();
    var byUrl = {}, used = {};
    videos.forEach(function (v) { byUrl[v.url] = v; });
    var next = c.start ? nextClassDay(c, prayers, now) : null;
    if (next && c.end && next > c.end) next = null;
    var given = {};
    var rows = (c.sessions || []).map(function (x) {
      var copy = {};
      for (var k in x) copy[k] = x[k];
      return (given[x.date] = copy);
    });
    if (c.numbered && c.start) {
      classDays(c, next || now.date).forEach(function (iso, i) {
        if (!given[iso]) rows.push({ date: iso, lesson: i + 1 });
        else if (given[iso].lesson == null) given[iso].lesson = i + 1;
      });
    }
    var lessons = rows.sort(function (a, b) { return a.date < b.date ? -1 : 1; })
      .map(function (x) {
        var clips = (x.clips || []).concat(x.recording ? [x.recording] : []).map(function (url) {
          var v = byUrl[url];
          used[url] = true;
          return { url: url, title: v ? v.title : "", thumb: v && v.thumb };
        });
        return { lesson: x.lesson, date: x.date, title: x.title, summary: x.summary, notes: x.notes,
                 points: x.points || [], quiz: x.quiz || [], films: x.films || [],
                 coming: x.date === next, clips: clips };
      });
    var extras = [];
    var word = String(c.youtube || "").toLowerCase();
    if (word) {
      videos.forEach(function (v) {
        if (used[v.url] || v.title.toLowerCase().indexOf(word) === -1 || (c.start && v.published < c.start)) return;
        var m = /lesson\s*(\d+)/i.exec(v.title);
        var home = m && lessons.filter(function (l) { return l.lesson === Number(m[1]); })[0];
        if (home) home.clips.push({ url: v.url, title: v.title, thumb: v.thumb });
        else extras.push(v);
      });
    }

    if (!lessons.length && !extras.length) {
      el.innerHTML = '<p class="sessions-empty">' + (c.start && now.date < c.start
        ? "The first class is on " + esc(longDate(c.start, true)) + "."
        : "Nothing from the classes has been shared here yet.") + "</p>";
      return;
    }

    function clipHtml(k) {
      return '<li><a class="lesson-clip" href="' + esc(k.url) + '" target="_blank" rel="noopener">' +
        (k.thumb ? '<img src="' + esc(k.thumb) + '" alt="" loading="lazy" width="480" height="270" />' : "") +
        "<span>" + esc(k.title || "Watch the clip") + "</span></a></li>";
    }

    // A lesson's own short clips, kept on this site: upright videos in a row that
    // scrolls sideways. Nothing downloads until a visitor presses play.
    function filmsHtml(x) {
      var n = x.films.length;
      return '<div class="lesson-films">' +
        '<p class="films-head">' + (n === 1 ? "A short clip from this lesson" : n + " short clips from this lesson") + "</p>" +
        '<ul class="films" tabindex="0" aria-label="Clips from lesson ' + esc(x.lesson || "") + '">' +
        x.films.map(function (f) {
          return "<li><video controls playsinline preload=\"none\" poster=\"" + esc(f.poster) + "\" width=\"720\" height=\"1280\"" +
            " aria-label=\"" + esc(f.title) + "\"><source src=\"" + esc(f.src) + "\" type=\"video/mp4\" /></video>" +
            '<p class="film-title">' + esc(f.title) + (f.length ? ' <span>' + esc(f.length) + "</span>" : "") + "</p></li>";
        }).join("") + "</ul></div>";
    }

    var evening = isEvening(c);
    function comingTag(iso) {
      return iso === now.date ? (evening ? "Tonight" : "Today")
        : iso === addDays(now.date, 1) ? "Tomorrow" : "Next class";
    }

    el.innerHTML =
      (lessons.length ? '<ol class="lesson-list">' + lessons.map(function (x) {
        // A lesson that has happened and has no clips yet says they are on the way,
        // whatever else it has (a title, its key points, a quiz).
        var waiting = !x.coming && !x.clips.length && !x.films.length;
        return '<li class="lesson' + (x.coming ? " lesson--coming" : "") + '"' +
            (x.lesson ? ' id="lesson-' + esc(x.lesson) + '"' : "") + ">" +
          '<div class="lesson-head">' +
            "<h3>" + (x.lesson ? "Lesson " + esc(x.lesson) : esc(c.title)) + "</h3>" +
            '<p class="lesson-date">' + esc(longDate(x.date, true)) + "</p>" +
          "</div>" +
          '<div class="lesson-body">' +
            (x.coming ? '<p class="lesson-coming"><span class="lesson-tag">' + comingTag(x.date) + "</span>" +
              timeLine(c, prayers, x.date) + "</p>" : "") +
            (x.title ? '<p class="lesson-title">' + esc(x.title) + "</p>" : "") +
            (x.summary ? "<p>" + esc(x.summary) + "</p>" : "") +
            (x.points.length ? '<details class="lesson-points"><summary>Key points</summary><ul>' +
              x.points.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></details>" : "") +
            (x.films.length ? filmsHtml(x) : "") +
            (x.clips.length ? '<ul class="lesson-clips">' + x.clips.map(clipHtml).join("") + "</ul>" : "") +
            (x.notes ? '<p class="links-row"><a href="' + esc(x.notes) + '">Read the notes</a></p>' : "") +
            (waiting ? '<p class="lesson-soon">Short clips from this lesson are being edited and will be uploaded soon, in sha Allah.</p>' : "") +
            (x.quiz.length ? '<div class="quiz" data-quiz="' + esc(x.lesson || x.date) + '"></div>' : "") +
          "</div></li>";
      }).join("") + "</ol>" : "") +
      (extras.length ? '<ul class="session-list">' + extras.map(function (v) {
        return '<li class="session' + (v.thumb ? " session--thumb" : "") + '">' +
          (v.thumb ? '<a class="session-thumb" href="' + esc(v.url) + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' +
            '<img src="' + esc(v.thumb) + '" alt="" loading="lazy" width="480" height="270" /></a>' : "") +
          '<div class="session-body"><p class="session-date">Posted ' + esc(longDate(v.published, true)) + "</p>" +
          "<h3>" + esc(v.title) + '</h3><p class="links-row"><a href="' + esc(v.url) + '" target="_blank" rel="noopener">Watch it</a></p>' +
          "</div></li>";
      }).join("") + "</ul>" : "");

    // One clip at a time: starting one pauses the others.
    el.addEventListener("play", function (e) {
      if (!e.target.matches || !e.target.matches(".films video")) return;
      Array.prototype.forEach.call(el.querySelectorAll(".films video"), function (v) { if (v !== e.target) v.pause(); });
    }, true);

    lessons.forEach(function (x) {
      var box = x.quiz.length && el.querySelector('[data-quiz="' + (x.lesson || x.date) + '"]');
      if (box) quizIntro(box, x.quiz, x.lesson ? "Lesson " + x.lesson : c.title);
    });

    // A link such as seerah#lesson-2 arrives before the list exists: go there now.
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && el.contains(target)) target.scrollIntoView();
  }

  /* Live questions (/seerah/ask, on Slido): the box shows only while a class is
     on, from half an hour before it begins (Isha's jama'at, or its own time)
     until LATE_* minutes after, on the class's day, not in a week off, and only
     until "questions.until", the day the Slido event ends, so it never leads to
     a closed event. ask.html makes the same decision for the address itself. */
  function questionsOpen(c, prayers) {
    var q = c.questions;
    if (!q || !q.url) return false;
    var now = londonClock();
    if ((q.until && now.date > q.until) || (c.start && now.date < c.start) || (c.end && now.date > c.end)) return false;
    if (asUTC(now.date).getUTCDay() !== DAYS.indexOf(c.weekday)) return false;
    if ((c.off || []).some(function (o) { return o.date === now.date; })) return false;
    var begins = c.after === "isha" ? ishaOn(prayers, now.date) : c.time;
    var from = begins ? toMinutes(begins) - 30 : 18 * 60;
    var to = begins ? toMinutes(begins) + (c.after === "isha" ? LATE_AFTER_ISHA : LATE_FIXED) : 24 * 60;
    return now.minutes >= from && now.minutes < to;
  }

  // Each class's file is asked for once, however many parts of the page use it.
  var files = {};
  function classData(id) {
    if (files[id]) return files[id];
    var name = encodeURIComponent(id) + ".json";
    function published() { return getJSON("assets/classes/" + name); }
    // In a preview, the class's draft file stands in for the published one, where there is one.
    return (files[id] = DRAFTS ? getJSON("assets/drafts/" + name).then(null, published) : published());
  }

  Array.prototype.forEach.call(nextEls, function (el) {
    // Without the file the card keeps its own words from the markup.
    Promise.all([classData(el.getAttribute("data-next-class")), prayerTimes().catch(function () { return null; })])
      .then(function (r) { renderNext(el, r[0], r[1]); })
      .catch(function () {});
  });

  // The live-questions box, checked again each minute while the page is open.
  Array.prototype.forEach.call(askEls, function (el) {
    Promise.all([classData(el.getAttribute("data-ask")), prayerTimes().catch(function () { return null; })])
      .then(function (r) {
        function check() { el.hidden = !questionsOpen(r[0], r[1]); }
        check();
        setInterval(check, 60000);
      })
      .catch(function () {});
  });

  if (listEls.length) {
    var videos = getJSON("assets/youtube.json").then(function (d) { return (d && d.videos) || []; }, function () { return []; });
    Array.prototype.forEach.call(listEls, function (el) {
      Promise.all([classData(el.getAttribute("data-sessions")), videos, prayerTimes().catch(function () { return null; })])
        .then(function (r) { renderSessions(el, r[0], r[1], r[2]); })
        .catch(function () {
          el.innerHTML = '<p class="sessions-empty">This list could not be loaded. Please try again, or see the masjid&rsquo;s ' +
            '<a href="https://www.youtube.com/@MasjidAttarbiyaBirmingham" target="_blank" rel="noopener">YouTube channel</a>.</p>';
        });
    });
  }

  // Share: the phone's own share sheet where there is one, else copy the link.
  var native = typeof navigator.share === "function";
  var copy = navigator.clipboard && navigator.clipboard.writeText;
  Array.prototype.forEach.call(shareBtns, function (btn) {
    if (!native && !copy) return;
    var url = btn.getAttribute("data-share-url");
    btn.textContent = native ? "Share" : "Copy the link";
    btn.hidden = false;
    btn.addEventListener("click", function () {
      if (native) {
        navigator.share({ title: btn.getAttribute("data-share-title"), text: btn.getAttribute("data-share-text"), url: url })
          .catch(function () {});
        return;
      }
      navigator.clipboard.writeText(url).then(function () {
        btn.textContent = "Link copied";
        setTimeout(function () { btn.textContent = "Copy the link"; }, 2500);
      }, function () {});
    });
  });
})();

/* ---------------------------------------------------------------------------
   Our Story.

   Renders assets/history.json as chapters ("chapters" in the file; each
   milestone names its "chapter"), in the order the file keeps them, which is
   the order things happened: the page reads in one direction. Milestones that
   share an "aside" and follow one another are set together under that line:
   the building's own story, before it was ours, sits at its place in time.

   Entries marked "unknown" stay in the file, with their questions, and are not
   shown until someone who was there has answered them; "asks" and "source"
   are notes for us, not for the page. Nothing on the page moves: see CLAUDE.md.
   --------------------------------------------------------------------------- */
(function () {
  var el = document.getElementById("timeline");
  if (!el) return;

  function img(src, alt, w, h) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '"' +
      (w && h ? ' width="' + w + '" height="' + h + '"' : "") + ' loading="lazy" decoding="async">';
  }

  /** A photograph at its own proportions (or, with image_fit "contain", a logo shown whole), with its caption. */
  function figure(x, cls) {
    if (!x.image) return "";
    var logo = x.image_fit === "contain";
    var tag = img(x.image, x.image_alt, x.image_width, x.image_height);
    // A milestone's picture is no taller than a wide one would be (360px; a
    // logo 130px) and no wider than 500px. Setting that width here lets the
    // width and height attributes reserve its space before it loads, so the
    // chapter links land where they should.
    if (cls === "entry-photo" && x.image_width && x.image_height) {
      var w = Math.min(500, Math.round((logo ? 130 : 360) * x.image_width / x.image_height));
      tag = tag.replace("<img ", '<img style="width:' + w + 'px" ');
    }
    return '<figure class="' + cls + (logo ? " is-logo" : "") + '">' +
      (logo ? '<span class="media-frame">' : "") +
      tag +
      (logo ? "</span>" : "") +
      (x.image_caption ? "<figcaption>" + esc(x.image_caption) + "</figcaption>" : "") +
    "</figure>";
  }

  function entry(m) {
    return '<li class="entry" id="m-' + esc(m.id) + '" data-strand="' + esc(m.strand || "") + '">' +
      '<p class="entry-year">' + esc(m.year) + "</p>" +
      '<div class="entry-body">' +
        "<h3>" + esc(m.title) + "</h3>" +
        '<p class="entry-text">' + esc(m.body) + "</p>" +
        figure(m, "entry-photo") +
      "</div>" +
    "</li>";
  }

  /** Milestones in order; a run that shares an "aside" goes together under its line. */
  function entries(items) {
    var out = "", i = 0;
    while (i < items.length) {
      var aside = items[i].aside;
      if (!aside) { out += entry(items[i]); i++; continue; }
      var run = [];
      while (i < items.length && items[i].aside === aside) run.push(items[i++]);
      out += '<li class="entry-aside"><p class="aside-label">' + esc(aside) + "</p>" +
        '<ol class="entries">' + run.map(entry).join("") + "</ol></li>";
    }
    return out;
  }

  function chapter(c, items) {
    return '<section class="chapter" id="' + esc(c.id) + '"' +
        (c.title ? ' aria-labelledby="ch-' + esc(c.id) + '"' : "") + ">" +
      (c.title ?
        '<header class="chapter-head' + (c.image ? "" : " no-photo") + '">' +
          '<div class="chapter-text">' +
            (c.ar ? '<p class="chapter-ar ar" lang="ar">' + esc(c.ar) + "</p>" : "") +
            '<h2 id="ch-' + esc(c.id) + '">' + esc(c.title) + "</h2>" +
            (c.years ? '<p class="chapter-years">' + esc(c.years) + "</p>" : "") +
            (c.intro ? '<p class="chapter-intro">' + esc(c.intro) + "</p>" : "") +
          "</div>" +
          figure(c, "chapter-figure") +
        "</header>" : "") +
      '<ol class="entries">' + entries(items) + "</ol>" +
    "</section>";
  }

  /** What the page shows: everything but the questions still waiting for an answer. */
  function shown(ms) { return ms.filter(function (m) { return m.status !== "unknown"; }); }

  /** Chapters in the file's order; anything without a known chapter still shows, at the end. */
  function group(d) {
    var chapters = (d.chapters || []).filter(function (c) { return c && c.id; });
    var byId = {}, out = [], loose = [];
    chapters.forEach(function (c) { byId[c.id] = { c: c, items: [] }; out.push(byId[c.id]); });
    shown(d.milestones).forEach(function (m) { (byId[m.chapter] ? byId[m.chapter].items : loose).push(m); });
    if (loose.length) out.push({ c: { id: "more" }, items: loose });
    return out.filter(function (g) { return g.items.length; });
  }

  /** The chapters as a line of links under the heading band. */
  function contents(groups) {
    var box = document.getElementById("story-contents");
    if (!box) return;
    box.innerHTML = "<ol>" + groups.filter(function (g) { return g.c.title; }).map(function (g) {
      return '<li data-chapter="' + esc(g.c.id) + '"><a href="#' + esc(g.c.id) + '">' + esc(g.c.title) +
        (g.c.years ? " <span>" + esc(g.c.years) + "</span>" : "") + "</a></li>";
    }).join("") + "</ol>";
  }

  function all(sel, root) { return Array.prototype.slice.call((root || el).querySelectorAll(sel)); }

  function stats(ms) {
    var box = document.getElementById("story-stats");
    if (!box) return;
    box.insertAdjacentHTML("beforeend", "<li><b>" + shown(ms).length + "</b>Milestones on record</li>");
  }

  function filters() {
    var buttons = document.querySelectorAll(".tl-filter");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var strand = b.getAttribute("data-strand");
        buttons.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        all(".entry").forEach(function (item) {
          item.hidden = !(strand === "all" || item.getAttribute("data-strand") === strand);
        });
        all(".entry-aside").forEach(function (a) { a.hidden = !a.querySelector(".entry:not([hidden])"); });
        all(".chapter").forEach(function (ch) {
          var empty = !ch.querySelector(".entry:not([hidden])");
          ch.hidden = empty;
          var li = document.querySelector('#story-contents li[data-chapter="' + ch.id + '"]');
          if (li) li.hidden = empty;
        });
      });
    });
  }

  getJSON("assets/history.json")
    .then(function (d) {
      var ms = (d && d.milestones) || [];
      if (!shown(ms).length) throw new Error("empty");
      var groups = group(d);
      el.innerHTML = groups.map(function (g) { return chapter(g.c, g.items); }).join("");
      contents(groups);
      stats(ms);
      filters();
      // The chapter links and the filters only mean something once the story is here.
      var tools = document.querySelector(".story-tools");
      if (tools) tools.hidden = false;
      // A link to a milestone or chapter (history#m-madrasah) lands on it once it exists.
      if (location.hash.length > 1) {
        var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: "instant" });
      }
    })
    .catch(function () {
      el.innerHTML = '<p class="story-error">The story could not be loaded. Please try again in a moment.</p>';
    });
})();

/* ---------------------------------------------------------------------------
   Madrasah Al Furqan: groups, timetable, term dates and resources.

   All from assets/madrasah.json, written by hand. Anything still marked
   "placeholder" carries a visible "To be confirmed" label, and while the file
   says "provisional" the page keeps its draft notice. With no JavaScript, or if
   the file fails to load, the page's own plain message stands.
   --------------------------------------------------------------------------- */
(function () {
  var classEl = document.getElementById("madrasah-classes");
  var termsEl = document.getElementById("madrasah-terms");
  var resEl = document.getElementById("madrasah-resources");
  var draftEl = document.getElementById("madrasah-draft");
  if (!classEl && !termsEl && !resEl) return;

  var TBC = '<span class="tbc">To be confirmed</span>';

  function tbc(item) { return item && item.placeholder ? TBC : ""; }

  function longDate(iso) {
    var p = iso.split("-").map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2])).toLocaleDateString("en-GB",
      { timeZone: "UTC", weekday: "short", day: "numeric", month: "long", year: "numeric" });
  }

  /** Today's weekday in Birmingham, so the timetable can mark it. */
  function londonWeekday() {
    return new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "long" }).format(new Date());
  }

  function renderClasses(d) {
    var groups = d.groups || [];
    var rows = d.timetable || [];
    if (!groups.length || !rows.length) return;
    var today = londonWeekday();
    var whos = groups.map(function (g) { return g.who; }).filter(function (w, i, a) { return w && a.indexOf(w) === i; })
      .map(function (w, i) { return i ? w.charAt(0).toLowerCase() + w.slice(1) : w; });

    var facts =
      '<ul class="furqan-facts">' +
        "<li><b>Six days a week</b>No classes on Friday</li>" +
        "<li><b>" + groups.length + " groups</b>" + esc(whos.join(", ")) + "</li>" +
        (d.places ? "<li><b>Places</b>" + esc(d.places.text) + " " + tbc(d.places) + "</li>" : "") +
        (d.fees ? "<li><b>Fees</b>" + esc(d.fees.text) + " " + tbc(d.fees) + "</li>" : "") +
      "</ul>";

    var curriculum = d.curriculum ? '<p class="curriculum">' + esc(d.curriculum) + "</p>" : "";

    var cards = '<div class="groups">' + groups.map(function (g) {
      return '<article class="group-card">' +
        "<h3>" + esc(g.name) + "</h3>" +
        '<p class="group-ages">' + esc(g.who) + (g.who_placeholder ? " " + TBC : "") + "</p>" +
        '<ul class="group-sessions">' + (g.sessions || []).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        tbc(g) +
      "</article>";
    }).join("") + "</div>";

    var anyPlaceholder = rows.some(function (r) { return r.placeholder; });
    var table =
      '<div class="timetable-wrap" tabindex="0" role="region" aria-label="Madrasah timetable">' +
      '<table class="timetable"><caption>Weekly timetable' + (anyPlaceholder ? " " + TBC : "") + "</caption>" +
      '<thead><tr><th scope="col">Day</th>' + groups.map(function (g) {
        return '<th scope="col">' + esc(g.name) + "<small>" + esc(g.who) + "</small></th>";
      }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        var cls = [];
        if (r.day === today) cls.push("is-today");
        if (r.closed) cls.push("is-closed");
        var head = '<th scope="row">' + esc(r.day) +
          (r.day === today ? ' <span class="next-tag">Today</span>' : "") + "</th>";
        var cells = r.closed
          ? '<td colspan="' + groups.length + '">' + esc(r.closed) + "</td>"
          : groups.map(function (g) { return "<td>" + (r[g.id] ? esc(r[g.id]) : '<span aria-hidden="true">-</span><span class="visually-hidden">No class</span>') + "</td>"; }).join("");
        return "<tr" + (cls.length ? ' class="' + cls.join(" ") + '"' : "") + ">" + head + cells + "</tr>";
      }).join("") +
      "</tbody></table></div>";

    classEl.innerHTML = facts + curriculum + cards + table;
  }

  // Term dates and resources are shown only once the madrasah has confirmed
  // them: a placeholder date is something a parent could act on wrongly.
  function renderTerms(t) {
    if (!t || t.placeholder || !t.list || !t.list.length) return;
    termsEl.innerHTML =
      '<p class="terms-year">' + esc(t.year) + " " + tbc(t) + "</p>" +
      '<ol class="terms">' + t.list.map(function (term) {
        return "<li><b>" + esc(term.name) + "</b>" +
          "<span>" + esc(longDate(term.start)) + " to " + esc(longDate(term.end)) + "</span>" +
          (term["break"] ? "<small>" + esc(term["break"]) + "</small>" : "") + "</li>";
      }).join("") + "</ol>" +
      (t.footnote ? '<p class="muted">' + esc(t.footnote) + "</p>" : "");
  }

  function renderResources(list) {
    list = list.filter(function (r) { return !r.placeholder; });
    if (!list.length) return;
    resEl.innerHTML = '<ul class="resource-list">' + list.map(function (r) {
      var inner = "<b>" + esc(r.title) + "</b>" + (r.description ? "<span>" + esc(r.description) + "</span>" : "");
      // A placeholder has nothing to open yet, so it is not a link.
      if (!r.url) return '<li class="is-soon"><div>' + inner + '</div><span class="tbc">Coming soon</span></li>';
      return '<li><a href="' + esc(r.url) + '"' + (/^https?:/.test(r.url) ? ' target="_blank" rel="noopener"' : "") +
        ">" + inner + "</a></li>";
    }).join("") + "</ul>";
  }

  // A preview reads the draft of the file, where there is one (see "Drafts" at the top).
  (DRAFTS ? getJSON("assets/drafts/madrasah.json").then(null, function () { return getJSON("assets/madrasah.json"); })
    : getJSON("assets/madrasah.json")).then(function (d) {
    d = d || {};
    if (draftEl) draftEl.hidden = d.provisional === false;
    if (classEl) renderClasses(d);
    if (termsEl) renderTerms(d.terms);
    if (resEl) renderResources(d.resources || []);
  }).catch(function () { /* the page's own message stands */ });
})();

/* ---------------------------------------------------------------------------
   The contact form posts to Formspree. With script it sends in the background
   and shows the result in place; without, the browser posts the form and
   Formspree shows its own thank-you page. Nothing is sent until the visitor
   presses Send. See CLAUDE.md, "Contact form".
   -------------------------------------------------------------------------- */
(function () {
  var form = document.getElementById("contact-form");
  // From the privacy notice's photo removal link: the subject line tells the
  // masjid what the message is about, and the box tells the parent what to say.
  if (form && /[?&]about=photo\b/.test(location.search)) {
    form.elements.subject.value = "Photo removal request";
    form.elements.message.placeholder = "Which page is the photo on, and what does it show?";
  }
  if (!form || !window.fetch || !window.FormData) return;
  var status = document.getElementById("contact-status");
  var button = document.getElementById("contact-send");

  function say(text, kind) {
    status.textContent = text;
    status.className = "form-status" + (kind ? " is-" + kind : "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    button.disabled = true;
    say("Sending\u2026");
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          if (r.ok) {
            form.reset();
            form.hidden = true;
            say("Thank you, your message has been sent. We will reply by email.", "ok");
            status.focus();
            return;
          }
          var detail = data && data.errors && data.errors.length
            ? data.errors.map(function (x) { return x.message; }).join(" ") : "";
          say("Sorry, the message could not be sent" + (detail ? " (" + detail + ")" : "") +
              ". Please try again, or email info@masjidatarbiya.org.", "error");
          button.disabled = false;
        });
      })
      .catch(function () {
        // No network, or the request was blocked: let the browser post the
        // form itself, which lands on Formspree's own thank-you page.
        button.disabled = false;
        form.submit();
      });
  });
})();


/* ---------------------------------------------------------------------------
   Silent loops.

   A clip (video.loop-clip) is a few seconds, muted, with a poster. It loads
   only when it comes near the screen, plays only while on it, and pauses when
   it leaves or the tab is hidden. A reader who asks for reduced motion, or for
   less data, never downloads one: the poster stays, which is the same picture
   standing still. Without script the poster is all anyone sees.
   --------------------------------------------------------------------------- */
var QUIET = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
  !!(navigator.connection && navigator.connection.saveData);

function playQuietly(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

(function () {
  var clips = Array.prototype.slice.call(document.querySelectorAll("video.loop-clip[data-src]"));
  if (!clips.length || QUIET || !("IntersectionObserver" in window)) return;
  var showing = [];
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target, i = showing.indexOf(v);
      if (e.isIntersecting) {
        if (!v.getAttribute("src")) { v.src = v.getAttribute("data-src"); }
        if (i < 0) showing.push(v);
        if (!document.hidden) playQuietly(v);
      } else {
        if (i >= 0) showing.splice(i, 1);
        v.pause();
      }
    });
  }, { rootMargin: "120px 0px", threshold: 0.15 });
  clips.forEach(function (v) { io.observe(v); });
  document.addEventListener("visibilitychange", function () {
    showing.forEach(function (v) { if (document.hidden) v.pause(); else playQuietly(v); });
  });
})();

/* ---------------------------------------------------------------------------
   The viewer: a picture full screen.

   Any link marked data-lightbox="<set>" opens its picture here instead of on
   its own. The picture grows out of the one that was pressed (and shrinks
   back into it on closing); the arrow buttons, the arrow keys or a swipe move
   through the rest of its set. A link with data-video plays that clip, silent,
   in place of the still. Without script each link simply opens the image.
   --------------------------------------------------------------------------- */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll("a[data-lightbox]"));
  if (!links.length || typeof HTMLDialogElement !== "function") return;
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", "Photographs");
  dlg.innerHTML =
    '<div class="lb-stage"></div>' +
    '<div class="lb-bar"><p class="lb-caption"></p><p class="lb-count"></p></div>' +
    '<button type="button" class="lb-btn lb-close" aria-label="Close"><span aria-hidden="true">&times;</span></button>' +
    '<button type="button" class="lb-btn lb-prev" aria-label="Previous picture"><span aria-hidden="true">&larr;</span></button>' +
    '<button type="button" class="lb-btn lb-next" aria-label="Next picture"><span aria-hidden="true">&rarr;</span></button>';
  document.body.appendChild(dlg);
  var stage = dlg.querySelector(".lb-stage");
  var caption = dlg.querySelector(".lb-caption");
  var count = dlg.querySelector(".lb-count");
  var set = [], index = 0, opener = null, closing = false;

  function thumbOf(a) { return a.querySelector("img, video"); }

  function media(a) {
    var el, clip = a.getAttribute("data-video");
    if (clip && !QUIET) {
      el = document.createElement("video");
      el.muted = true; el.loop = true; el.playsInline = true;
      el.setAttribute("muted", ""); el.setAttribute("playsinline", "");
      el.poster = a.getAttribute("href");
      el.src = clip;
      // Silent and looping, it stands in for a picture, so it says what it shows.
      var sr = a.querySelector(".visually-hidden"), th = thumbOf(a);
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", (sr && sr.textContent) || (th && th.getAttribute("alt")) || "");
    } else {
      el = document.createElement("img");
      el.src = a.getAttribute("href");
      var t = thumbOf(a), label = a.querySelector(".visually-hidden");
      el.alt = (t && t.getAttribute("alt")) || (label && label.textContent) || "";
    }
    el.className = "lb-media";
    return el;
  }

  /* From the thumbnail's box to the picture's own, as one transform: scaled
     until it covers the thumbnail, centred on it, and clipped to its shape. */
  function flip(el, from) {
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    var s = Math.max(from.width / r.width, from.height / r.height);
    var tx = from.left + from.width / 2 - r.left - s * r.width / 2;
    var ty = from.top + from.height / 2 - r.top - s * r.height / 2;
    var ix = Math.max(0, (r.width - from.width / s) / 2), iy = Math.max(0, (r.height - from.height / s) / 2);
    return [
      { transform: "translate(" + tx + "px," + ty + "px) scale(" + s + ")", clipPath: "inset(" + iy + "px " + ix + "px)" },
      { transform: "translate(0,0) scale(1)", clipPath: "inset(0px 0px)" }
    ];
  }

  function whenSized(el, fn) {
    var ready = el.tagName === "IMG" ? el.complete && el.naturalWidth : el.readyState >= 1;
    if (ready) fn();
    else el.addEventListener(el.tagName === "IMG" ? "load" : "loadedmetadata", fn, { once: true });
  }

  function show(i, from) {
    index = (i + set.length) % set.length;
    var a = set[index];
    var el = media(a);
    stage.innerHTML = "";
    stage.appendChild(el);
    if (el.tagName === "VIDEO") playQuietly(el);
    // A caption only where one was written on purpose (a date, a credit): the
    // alt text describes the picture for those who cannot see it, and is not
    // repeated under it for those who can.
    caption.textContent = a.getAttribute("data-caption") || "";
    count.textContent = set.length > 1 ? (index + 1) + " of " + set.length : "";
    [index - 1, index + 1].forEach(function (n) {
      var b = set[(n + set.length) % set.length];
      if (b && b !== a) { var im = new Image(); im.src = b.getAttribute("href"); }
    });
    if (from && !still && el.animate) {
      whenSized(el, function () {
        var k = flip(el, from);
        if (k) el.animate(k, { duration: 460, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
      });
    } else if (!still && el.animate) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    }
  }

  function open(a) {
    set = links.filter(function (l) { return l.getAttribute("data-lightbox") === a.getAttribute("data-lightbox"); });
    opener = a;
    var t = thumbOf(a);
    document.documentElement.classList.add("lb-open");
    dlg.showModal();
    show(set.indexOf(a), t ? t.getBoundingClientRect() : null);
  }

  function finish() {
    closing = false;
    dlg.getAnimations().forEach(function (an) { an.cancel(); });
    stage.innerHTML = "";
    if (dlg.open) dlg.close();
    document.documentElement.classList.remove("lb-open");
    if (opener) opener.focus({ preventScroll: true });
  }

  function close() {
    if (closing) return;
    closing = true;
    var el = stage.querySelector(".lb-media");
    var a = set[index];
    var t = a && thumbOf(a);
    var box = t && t.getBoundingClientRect();
    var onScreen = box && box.bottom > 0 && box.top < window.innerHeight;
    var k = el && !still && el.animate && onScreen ? flip(el, box) : null;
    if (k) {
      opener = a;
      el.animate(k.slice().reverse(), { duration: 360, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" }).onfinish = finish;
      dlg.animate([{ backgroundColor: "rgba(11,17,16,1)" }, { backgroundColor: "rgba(11,17,16,0)" }], { duration: 360, fill: "forwards" });
    } else {
      finish();
    }
  }

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
      e.preventDefault();
      open(a);
    });
  });
  dlg.querySelector(".lb-close").addEventListener("click", close);
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
  });

  // A swipe sideways moves through the set; a tap beside the picture closes.
  var x0 = null, y0 = 0;
  stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
  stage.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && e.target === stage) close();
  });
})();

/* ---------------------------------------------------------------------------
   Inside the masjid (homepage): the strip of photographs.

   It scrolls sideways by itself (a trackpad, a swipe, the arrow keys once it
   has focus); the two buttons move it most of a screen at a time, for a
   mouse. They appear only when there is more to see, and each one greys out
   at its end.
   --------------------------------------------------------------------------- */
(function () {
  var strip = document.querySelector(".strip");
  var nav = document.querySelector(".strip-nav");
  if (!strip || !nav) return;
  var buttons = nav.querySelectorAll(".strip-btn");
  var smooth = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // aria-disabled rather than disabled: a disabled button loses the keyboard
  // focus it has, and a reader at the end of the strip would be dropped.
  function update() {
    var max = strip.scrollWidth - strip.clientWidth;
    nav.hidden = max < 8;
    buttons[0].setAttribute("aria-disabled", String(strip.scrollLeft < 8));
    buttons[1].setAttribute("aria-disabled", String(strip.scrollLeft > max - 8));
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.getAttribute("aria-disabled") === "true") return;
      strip.scrollBy({ left: Number(b.getAttribute("data-dir")) * strip.clientWidth * 0.8, behavior: smooth ? "smooth" : "auto" });
    });
  });
  // Tabbing to a picture brings all of it into view.
  strip.addEventListener("focusin", function (e) {
    var li = e.target.closest && e.target.closest("li");
    if (li) li.scrollIntoView({ inline: "nearest", block: "nearest", behavior: smooth ? "smooth" : "auto" });
  });
  strip.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
