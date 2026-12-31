"""Draws the Apex Rush logo (SVG) and renders the PNG logo and launcher icons with Chrome.
Needs: pip install playwright (uses any installed Chrome/Chromium)."""
import pathlib, shutil
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
def P(*pts): return 'M' + 'L'.join(f'{x} {y}' for x, y in pts) + 'Z'
BOWL = P((22, 20), (44, 20), (48, 24), (48, 39), (44, 43), (22, 43))
LETTERS = {  # own letterforms on a 100-unit-high grid, so no font is needed: (width, path)
    'A': (74, P((0, 100), (26, 0), (48, 0), (74, 100), (51, 100), (47, 80), (27, 80), (23, 100)) + P((31, 61), (43, 61), (37, 29))),
    'P': (68, P((0, 0), (52, 0), (68, 16), (68, 46), (52, 62), (22, 62), (22, 100), (0, 100)) + BOWL),
    'E': (62, P((0, 0), (62, 0), (62, 20), (22, 20), (22, 40), (54, 40), (54, 60), (22, 60), (22, 80), (62, 80), (62, 100), (0, 100))),
    'X': (72, P((0, 0), (25, 0), (36, 27), (47, 0), (72, 0), (50, 49), (72, 100), (47, 100), (36, 72), (25, 100), (0, 100), (22, 49))),
    'R': (70, P((0, 0), (52, 0), (68, 16), (68, 44), (55, 59), (71, 100), (47, 100), (34, 62), (22, 62), (22, 100), (0, 100)) + BOWL),
    'U': (70, P((0, 0), (22, 0), (22, 74), (28, 80), (42, 80), (48, 74), (48, 0), (70, 0), (70, 82), (52, 100), (18, 100), (0, 82))),
    'S': (68, P((68, 0), (16, 0), (0, 16), (0, 44), (16, 59), (46, 59), (46, 80), (0, 80), (0, 100), (52, 100), (68, 84), (68, 56), (52, 41), (22, 41), (22, 20), (68, 20))),
    'H': (70, P((0, 0), (22, 0), (22, 40), (48, 40), (48, 0), (70, 0), (70, 100), (48, 100), (48, 60), (22, 60), (22, 100), (0, 100))),
}
def word(text, x, y, fill, k=1.0):
    out, cx = [], 0
    for ch in text:
        w, d = LETTERS[ch]
        out.append(f'<path transform="translate({cx} 0)" d="{d}"/>')
        cx += w + 9
    body = ''.join(out)
    return (f'<g transform="translate({x} {y}) scale({k}) skewX(-13)">'
            f'<g transform="translate(7 8)" fill="#0b0724" opacity=".75">{body}</g>'
            f'<g fill="{fill}" fill-rule="evenodd" stroke="#120930" stroke-width="3" paint-order="stroke">{body}</g></g>')
DEFS = '''<defs>
<linearGradient id="ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#eaf9ff"/><stop offset="1" stop-color="#57d9ff"/></linearGradient>
<linearGradient id="fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe45c"/><stop offset=".5" stop-color="#ff9a2e"/><stop offset="1" stop-color="#ff2f87"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#57d9ff"/><stop offset=".5" stop-color="#a24bff"/><stop offset="1" stop-color="#ff2f87"/></linearGradient>
<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34167f"/><stop offset="1" stop-color="#0c0726"/></linearGradient>
</defs>'''
# emblem: the racing apex, a sharp A-shaped peak cut by the racing line
MARK = '''<path d="M70 430L228 78H306L452 430H356L268 204L172 430Z" fill="url(#fire)"/>
<path d="M268 78H306L452 430H414Z" fill="#000" opacity=".22"/>
<path d="M28 398C150 392 232 346 270 296C312 240 376 224 492 236" fill="none" stroke="#120930" stroke-width="50" stroke-linecap="round"/>
<path d="M28 398C150 392 232 346 270 296C312 240 376 224 492 236" fill="none" stroke="#57d9ff" stroke-width="28" stroke-linecap="round"/>
<path d="M28 398C150 392 232 346 270 296C312 240 376 224 492 236" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="26 22"/>
<g fill="#fff"><path d="M42 232H148L138 254H32Z"/><path d="M20 282H112L102 304H10Z" opacity=".7"/><path d="M62 182H170L160 204H52Z" opacity=".45"/></g>'''
BADGE = f'<path d="M256 8L478 118V394L256 504L34 394V118Z" fill="url(#night)" stroke="url(#rim)" stroke-width="18" stroke-linejoin="round"/><g transform="translate(34 38) scale(.87)">{MARK}</g>'
def svg(w, h, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{DEFS}{body}</svg>'

stacked = svg(440, 250, word('APEX', 34, 8, 'url(#ice)') + word('RUSH', 74, 128, 'url(#fire)', 1.12)
              + '<g fill="#57d9ff"><path d="M0 150H52L48 162H0Z"/><path d="M0 176H40L36 188H0Z" opacity=".6"/><path d="M0 202H28L24 214H0Z" opacity=".35"/></g>')
full = svg(1100, 470, f'<rect width="1100" height="470" rx="44" fill="url(#night)"/><g transform="translate(24 20) scale(.84)">{BADGE}</g>' + word('APEX', 536, 68, 'url(#ice)', 1.36) + word('RUSH', 584, 240, 'url(#fire)', 1.5))
emblem = svg(512, 512, BADGE)
icon = svg(512, 512, f'<rect width="512" height="512" rx="112" fill="url(#night)"/><g transform="translate(23 20) scale(.91)">{MARK}</g>')
square = svg(512, 512, f'<rect width="512" height="512" fill="url(#night)"/><g transform="translate(36 34) scale(.86)">{MARK}</g>')
front = svg(512, 512, f'<g transform="translate(100 96) scale(.61)">{MARK}</g>')  # inside the adaptive-icon safe zone

www, brand, res = root / 'app/src/main/assets/www', root / 'branding', root / 'app/src/main/res'
(www / 'logo.svg').write_text(stacked); (www / 'emblem.svg').write_text(emblem); (brand / 'logo.svg').write_text(full)
with sync_playwright() as p:
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    b = p.chromium.launch(executable_path=exe); page = b.new_page()
    def render(markup, w, h, path):
        page.set_viewport_size({'width': w, 'height': h})
        sized = markup.replace('<svg ', '<svg style="display:block;width:100vw;height:100vh" ', 1)
        page.set_content(f'<body style="margin:0">{sized}</body>')
        page.screenshot(path=str(path), omit_background=True)
    render(full, 2200, 940, brand / 'logo.png')
    render(square, 512, 512, brand / 'playstore-icon-512.png')
    for name, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
        render(icon, int(48 * k), int(48 * k), res / f'mipmap-{name}/ic_launcher.png')
        render(front, int(108 * k), int(108 * k), res / f'mipmap-{name}/ic_front.png')
    b.close()
