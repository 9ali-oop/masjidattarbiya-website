"""Make a class poster in the masjid's poster style, and its three copies for the site.

    python scripts/poster/build.py scripts/poster/<id>.json

Every word on the poster comes from the JSON file: change a time or a name there
and run this again, so nobody has to redraw the picture. It writes

    <out>/<id>-poster.png and .jpg      the poster itself, 1600x2000, to share and print
    assets/events/<id>.jpg              560x700, the events page
    assets/events/<id>-large.jpg        1200x1500, the class's page and the viewer
    assets/events/<id>-og.jpg           1200x630, the link preview

and reads the QR code back off each of them, failing if it does not say what the
file asked for. <out> is the second argument (default: the system's temp folder);
the 1600px poster is not kept in the repository.

It stops before drawing anything if the QR code's address is not the address
printed under it, if that page is not in the repository, or if the photograph is
missing, and before saving if a typeface, the logo or the photograph did not load:
a poster is never written with a fallback font or an empty background.

The JSON file's keys: "id"; the words "label", "title", "title_em" (the title's
second, italic line), "arabic", "lede", "cells" (the card: a list of [label, value]
pairs), "scan" (the line under the QR code), "qr" (the address in the code), "url"
(the same address as printed, without https://) and "foot"; the picture "photo" (a
path in this repository), "photo_h", "photo_pos", "photo_filter" and "card_top";
and the colours "paper", "ink", "accent", "rule", "glow", "shade" and "on_photo".
There is no poster file here at present. The one this was written for was
withdrawn before it was shared (see CLAUDE.md, "A hifdh class for sisters"); it
is in git history as a model: git show db1670c:scripts/poster/hifdh.json. Never
make a poster that names a teacher until the teacher has agreed to it.

Needs: pip install segno pillow zxing-cpp, and node with Playwright kept outside
the repository (npm install -g playwright, then npx playwright install chromium).
The typefaces (Playfair Display, DM Sans, Aref Ruqaa) are fetched from Google
Fonts when the poster is made and cached in scripts/poster/.fonts/; the website
itself still loads nothing from Google.
"""

import html, io, json, os, pathlib, re, subprocess, sys, tempfile, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(HERE))
FONTS = os.path.join(HERE, ".fonts")
FAMILIES = ["Playfair+Display:ital,wght@0,500;0,600;1,500", "DM+Sans:wght@400;500;600", "Aref+Ruqaa:wght@700"]


def fonts_css():
    """The typefaces as local files, so the render does not depend on the network twice."""
    os.makedirs(FONTS, exist_ok=True)
    sheet = os.path.join(FONTS, "fonts.css")
    if os.path.isfile(sheet):
        return sheet
    rules = []
    for fam in FAMILIES:
        css = urllib.request.urlopen("https://fonts.googleapis.com/css2?family=" + fam + "&display=swap", timeout=30).read().decode()
        for block in re.findall(r"@font-face\s*\{(.*?)\}", css, re.S):
            family = re.search(r"font-family:\s*'([^']+)'", block).group(1)
            style = re.search(r"font-style:\s*(\w+)", block).group(1)
            weight = re.search(r"font-weight:\s*(\d+)", block).group(1)
            url = re.search(r"url\((https://[^)]+)\)", block).group(1)
            name = "%s-%s-%s.ttf" % (family.replace(" ", ""), style, weight)
            with open(os.path.join(FONTS, name), "wb") as f:
                f.write(urllib.request.urlopen(url, timeout=60).read())
            rules.append("@font-face{font-family:'%s';font-style:%s;font-weight:%s;src:url('%s') format('truetype');}" % (family, style, weight, name))
    with open(sheet, "w") as f:
        f.write("\n".join(rules) + "\n")
    return sheet


def main():
    import segno
    import zxingcpp
    from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

    c = json.load(open(sys.argv[1], encoding="utf-8"))
    out = sys.argv[2] if len(sys.argv) > 2 else tempfile.gettempdir()

    # The code and the address printed under it must be the same page, and the page must exist.
    if c["qr"] != "https://" + c["url"]:
        sys.exit("poster: the QR code's address (%s) is not the printed address (%s)" % (c["qr"], c["url"]))
    if not c["url"].startswith("masjidattarbiya.org/"):
        sys.exit("poster: the printed address must begin masjidattarbiya.org/ (two t's): %s" % c["url"])
    page_file = c["url"].split("/", 1)[1] + ".html"
    if not os.path.isfile(os.path.join(REPO, page_file)):
        sys.exit("poster: %s is not a page of this site (no %s)" % (c["url"], page_file))
    if not os.path.isfile(os.path.join(REPO, c["photo"])):
        sys.exit("poster: no photograph at %s" % c["photo"])
    uri = lambda path: pathlib.Path(path).resolve().as_uri()
    os.makedirs(out, exist_ok=True)
    work = tempfile.mkdtemp(prefix="poster-")
    e = html.escape

    # The masjid's logo in one colour, from its own outline.
    logo = Image.open(os.path.join(REPO, "assets/logo.png")).convert("RGBA")
    ink = tuple(int(c["ink"][i:i + 2], 16) for i in (1, 3, 5))
    one = Image.new("RGBA", logo.size, ink + (0,))
    one.putalpha(logo.getchannel("A"))
    one.save(os.path.join(work, "logo.png"))

    # The QR code: version 3 has 29 modules, drawn at 9px each with over four modules of quiet all round.
    qr = segno.make(c["qr"], error="m")
    side = qr.symbol_size(border=0)[0]
    buf = io.BytesIO()
    qr.save(buf, kind="svg", scale=1, border=0, dark=c["ink"], light=None, xmldecl=False, svgns=True, nl=False, omitsize=True)
    px = 9 * side
    box = px + 80

    sheet = fonts_css()
    faces = open(sheet).read().count("@font-face")

    cells = "".join('<div class="cell"><p class="k">%s</p><p class="v">%s</p></div>' % (e(k), e(v)) for k, v in c["cells"])
    page = """<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><link rel="stylesheet" href="%(fonts)s"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1600px;height:2000px}
body{position:relative;overflow:hidden;background:%(paper)s;font-family:'DM Sans',sans-serif;color:%(ink)s}
.photo{position:absolute;left:-30px;right:-30px;bottom:-30px;height:%(photo_h)spx;background:url('%(photo)s') %(photo_pos)s/cover no-repeat;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,rgba(0,0,0,.55) 22%%,#000 44%%);mask-image:linear-gradient(to bottom,transparent 0,rgba(0,0,0,.55) 22%%,#000 44%%);filter:%(photo_filter)s}
.wash{position:absolute;inset:0;background:radial-gradient(120%% 60%% at 50%% 0%%,%(glow)s 0,transparent 70%%)}
.foot-shade{position:absolute;left:0;right:0;bottom:0;height:300px;background:linear-gradient(to bottom,transparent,%(shade)s)}
.top{position:absolute;left:0;right:0;top:92px;text-align:center}
.logo{height:150px;display:block;margin:0 auto 46px}
.label{font-weight:600;font-size:30px;letter-spacing:.3em;text-transform:uppercase;color:%(accent)s;margin-bottom:26px}
h1{font-family:'Playfair Display',serif;font-weight:500;font-size:188px;line-height:.98;letter-spacing:-.01em;color:%(ink)s}
h1 em{display:block;font-style:italic;font-weight:500;color:%(accent)s;font-size:.86em;margin-top:8px}
.ar{font-family:'Aref Ruqaa',serif;font-weight:700;font-size:92px;line-height:1.5;color:%(ink)s;margin-top:18px;direction:rtl}
.lede{font-size:37px;line-height:1.4;color:%(ink)s;max-width:1060px;margin:14px auto 0;font-weight:400}
.card{position:absolute;left:84px;right:84px;top:%(card_top)spx;display:flex;background:rgba(253,250,244,.86);border-radius:34px;padding:44px 12px;box-shadow:0 18px 50px rgba(40,30,10,.16);backdrop-filter:blur(14px)}
.cell{flex:1;text-align:center;padding:0 22px;border-left:2px solid %(rule)s}
.cell:first-child{border-left:0}
.k{font-weight:600;font-size:24px;letter-spacing:.24em;text-transform:uppercase;color:%(accent)s;margin-bottom:14px}
.v{font-family:'Playfair Display',serif;font-weight:500;font-size:58px;line-height:1.12;color:%(ink)s}
.qr{position:absolute;left:96px;bottom:276px;width:%(box)spx;height:%(box)spx;background:#fffdf8;border-radius:30px;padding:40px;box-shadow:0 14px 40px rgba(30,20,5,.22)}
.qr svg{width:%(px)spx;height:%(px)spx;display:block;shape-rendering:crispEdges}
.scan{position:absolute;left:96px;bottom:118px}
.scan b{display:block;font-family:'Playfair Display',serif;font-weight:600;font-size:52px;margin-bottom:12px;color:%(ink)s;text-shadow:0 0 18px rgba(255,252,244,.95),0 0 6px rgba(255,252,244,.9)}
.scan span{display:inline-block;background:rgba(255,253,248,.94);color:%(accent)s;font-weight:500;font-size:31px;padding:9px 24px;border-radius:999px}
.foot{position:absolute;left:0;right:0;bottom:44px;text-align:center;white-space:pre;font-size:27px;color:%(on_photo)s;text-shadow:0 1px 10px rgba(0,0,0,.45)}
</style></head><body>
<div class="photo"></div><div class="wash"></div><div class="foot-shade"></div>
<div class="top">
  <img class="logo" src="%(logo)s" alt="">
  <p class="label">%(label)s</p>
  <h1>%(title)s<em>%(title_em)s</em></h1>
  <p class="ar" lang="ar">%(arabic)s</p>
  <p class="lede">%(lede)s</p>
</div>
<div class="card">%(cells)s</div>
<div class="qr">%(qr_svg)s</div>
<div class="scan"><b>%(scan)s</b><span>%(url)s</span></div>
<p class="foot">%(foot)s</p>
</body></html>""" % dict(
        fonts=uri(sheet), logo=uri(os.path.join(work, "logo.png")), photo=uri(os.path.join(REPO, c["photo"])),
        paper=c["paper"], ink=c["ink"], accent=c["accent"], rule=c["rule"], glow=c["glow"], shade=c["shade"], on_photo=c["on_photo"],
        photo_h=c["photo_h"], photo_pos=c["photo_pos"], photo_filter=c["photo_filter"], card_top=c["card_top"],
        label=e(c["label"]), title=e(c["title"]), title_em=e(c["title_em"]), arabic=e(c["arabic"]), lede=e(c["lede"]),
        cells=cells, qr_svg=buf.getvalue().decode(), box=box, px=px, scan=e(c["scan"]), url=e(c["url"]), foot=e(c["foot"]))
    with open(os.path.join(work, "poster.html"), "w", encoding="utf-8") as f:
        f.write(page)
    png = os.path.join(out, c["id"] + "-poster.png")
    # Draw it, but save nothing unless every typeface, the logo and the photograph loaded.
    shot = r"""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1600,height:2000},deviceScaleFactor:1});
await p.goto(PAGE);
const bad=await p.evaluate(async(want)=>{
  const out=[],faces=[...document.fonts];
  await Promise.all(faces.map(f=>f.load().catch(()=>{})));
  await document.fonts.ready;
  const ok=faces.filter(f=>f.status==='loaded').length;
  if(faces.length!==want||ok!==want)out.push('typefaces: '+ok+' of '+want+' loaded');
  const logo=document.querySelector('.logo');
  if(!logo||!logo.naturalWidth)out.push('the logo did not load');
  const src=getComputedStyle(document.querySelector('.photo')).backgroundImage.replace(/^url\(["']?/,'').replace(/["']?\)$/,'');
  const seen=await new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth>0);i.onerror=()=>r(false);i.src=src});
  if(!seen)out.push('the photograph did not load');
  return out;
},FACES);
if(bad.length){console.error('poster: '+bad.join('; '));await b.close();process.exit(1)}
await p.waitForTimeout(400);
await p.screenshot({path:PNG});await b.close();})();"""
    shot = shot.replace("PAGE", json.dumps(uri(os.path.join(work, "poster.html")))).replace("FACES", str(faces)).replace("PNG", json.dumps(png))
    with open(os.path.join(work, "shot.js"), "w") as f:
        f.write(shot)
    # Playwright is kept outside the repository, so tell node where the global modules are.
    env = dict(os.environ)
    if not env.get("NODE_PATH"):
        try:
            env["NODE_PATH"] = subprocess.run(["npm", "root", "-g"], capture_output=True, text=True, check=True).stdout.strip()
        except (OSError, subprocess.CalledProcessError):
            pass
    if subprocess.run(["node", os.path.join(work, "shot.js")], env=env).returncode:
        sys.exit("poster: not drawn (see the message above)")

    poster = Image.open(png).convert("RGB")
    poster.save(png, optimize=True)
    jpg = os.path.join(out, c["id"] + "-poster.jpg")
    poster.save(jpg, "JPEG", quality=93, subsampling=0, optimize=True)

    events = os.path.join(REPO, "assets/events")
    made = [png, jpg]
    for name, size in ((c["id"] + "-large.jpg", (1200, 1500)), (c["id"] + ".jpg", (560, 700))):
        poster.resize(size, Image.LANCZOS).save(os.path.join(events, name), "JPEG", quality=86, optimize=True, progressive=True)
        made.append(os.path.join(events, name))
    # The link preview: the poster on a blurred copy of itself.
    bg = poster.resize((1200, 1500), Image.LANCZOS).crop((0, 435, 1200, 1065)).filter(ImageFilter.GaussianBlur(26))
    bg = ImageEnhance.Brightness(bg).enhance(0.78).convert("RGBA")
    shadow = Image.new("RGBA", (1200, 630), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rectangle((362, 28, 838, 620), fill=(0, 0, 0, 120))
    og = Image.alpha_composite(bg, shadow.filter(ImageFilter.GaussianBlur(14))).convert("RGB")
    og.paste(poster.resize((472, 590), Image.LANCZOS), (364, 20))
    og.save(os.path.join(events, c["id"] + "-og.jpg"), "JPEG", quality=86, optimize=True, progressive=True)
    made.append(os.path.join(events, c["id"] + "-og.jpg"))

    bad = 0
    for path in made:
        im = Image.open(path)
        read = [r.text for r in zxingcpp.read_barcodes(im)]
        ok = read == [c["qr"]]
        bad += not ok
        print("%s  %dx%d  QR: %s" % (os.path.relpath(path, REPO) if path.startswith(REPO) else path, im.size[0], im.size[1], read[0] if ok else "NOT READ: %r" % read))
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
