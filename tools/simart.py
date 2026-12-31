"""The three show pictures on the simulator pages (tools/simpages.py): people in windows, people with torches, people around a table.
Drawn from scratch. Nothing here copies a show's logo, set or cast."""
SKIN = ['#f0c39b', '#8a5636', '#c98b5e', '#f6d5b5', '#5f3a26', '#b87446']
HAIR = ['#2a1a14', '#7a3b1e', '#111018', '#d9a441', '#1c1412', '#b5432f']
def person(x, y, s, i, top, mood=0, hair=None):
    """Head and shoulders. mood: 0 looks ahead, 1 looks right, -1 looks left."""
    sk, h = SKIN[i % 6], hair or HAIR[(i*5+1) % 6]; dx = mood*3
    long = i % 3 == 0
    return (f'<g transform="translate({x} {y}) scale({s})">' + (f'<path d="M-23 4C-30-34 30-34 23 4L27 34H-27Z" fill="{h}"/>' if long else '') +
      f'<path d="M-36 66C-36 36-20 30 0 30S36 36 36 66Z" fill="{top}"/><rect x="-8" y="16" width="16" height="20" rx="7" fill="{sk}"/><ellipse cy="2" rx="19" ry="22" fill="{sk}"/>'
      f'<path d="M-20 0C-24-32 24-32 20 0C14-12 {-4 if i%2 else 6}-14-20 0Z" fill="{h}"/><circle cx="{-7+dx}" cy="4" r="2.6" fill="#16121f"/><circle cx="{7+dx}" cy="4" r="2.6" fill="#16121f"/>' +
      (f'<path d="M-6 13Q0 {17 if i%4 else 9} 6 13" stroke="#16121f" stroke-width="2.4" fill="none" stroke-linecap="round"/>') + '</g>')
def svg(body, bg): return f'<svg viewBox="0 0 640 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="640" height="330" fill="{bg}"/>{body}</svg>'
def house():
    b = '<path d="M0 330V118L320 70 640 118V330Z" fill="#3a63c9"/><path d="M-10 122L320 66 650 122V104L320 46-10 104Z" fill="#16295e"/>'
    tops = ['#ff7a59', '#f6c453', '#7fd6b0', '#e8a3c3', '#fbefd8', '#c9a7e8']
    for k in range(5):
        x = 28+k*120; off = k == 3
        b += f'<rect x="{x}" y="146" width="104" height="124" rx="6" fill="#16295e"/><rect x="{x+7}" y="153" width="90" height="110" fill="{"#0e1a3f" if off else "#ffd873"}"/>'
        b += f'<svg x="{x+7}" y="153" width="90" height="110" viewBox="0 0 90 110">'
        if off: b += '<path d="M0 0H22Q16 60 24 110H0ZM90 0H68Q74 60 66 110H90Z" fill="#1c2f6b"/>'
        elif k == 1: b += person(26, 62, .82, 1, tops[1], 1)+person(66, 58, .82, 3, tops[3], -1)
        else: b += person(45, 56, 1.02, [0, 1, 2, 3, 5][k], tops[k], [1, 0, 1, 0, -1][k])
        b += f'</svg><path d="M{x+52} 153V263" stroke="#16295e" stroke-width="5" opacity="{1 if off else 0}"/><rect x="{x-5}" y="266" width="114" height="11" rx="3" fill="#fbefd8"/>'
    b += '<path d="M0 304H640V330H0Z" fill="#2f7a52"/><path d="M0 306q20-16 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0V330H0Z" fill="#2f7a52"/>'
    b += '<g transform="translate(560 88)"><rect x="-6" y="-2" width="12" height="34" fill="#16121f"/><path d="M-34-20H16L34-8V6L16 12H-34Z" fill="#fbefd8"/><circle cx="-24" cy="-10" r="5" fill="#e0245e"/></g>'
    return svg(b, '#0d1738')
def torch(x, y, lit):
    b = f'<path d="M{x-5} {y}L{x-3} {y+150}H{x+3}L{x+5} {y}Z" fill="#5a3218"/><path d="M{x-10} {y-6}H{x+10}L{x+7} {y+16}H{x-7}Z" fill="#3a1f10"/>'
    if lit: return b+f'<path d="M{x} {y-52}C{x+24} {y-22} {x+15} {y-4} {x} {y-4}S{x-24} {y-18} {x-8} {y-34}C{x-6} {y-26} {x} {y-34} {x} {y-52}Z" fill="#ffd23f"/><path d="M{x+1} {y-28}C{x+10} {y-14} {x+6} {y-5} {x} {y-5}S{x-9} {y-14} {x+1} {y-28}Z" fill="#fff3b8"/>'
    return b+f'<path d="M{x} {y-10}c-16-16 14-22 0-40s10-22 2-36" stroke="#fbefd8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>'
def island():
    b = '<circle cx="452" cy="196" r="92" fill="#ffe7ae"/><path d="M0 200H640V330H0Z" fill="#0f7f86"/><path d="M372 222h160M396 242h118M352 206h34M530 206h40M424 260h70" stroke="#ffe7ae" stroke-width="7" stroke-linecap="round"/>'
    b += '<path d="M0 262C120 232 260 262 360 268S560 250 640 272V330H0Z" fill="#f3cf8e"/>'
    b += '<path d="M64 270C60 190 70 130 104 84" stroke="#4a2a18" stroke-width="15" fill="none" stroke-linecap="round"/><g fill="#0c4a43"><path d="M104 84C60 50 18 64-6 104 36 84 70 88 104 84Z"/><path d="M104 84C92 36 58 18 20 24 60 40 84 62 104 84Z"/><path d="M104 84C120 32 160 20 200 34 158 42 128 62 104 84Z"/><path d="M104 84C152 62 190 84 204 124 170 96 138 90 104 84Z"/><path d="M104 84C128 104 134 140 124 170 118 136 108 110 104 84Z"/></g>'
    for k, x in enumerate((196, 290, 384, 478, 572)):
        out = k == 3; b += torch(x+42, 196, not out)+person(x, 262, 1.12, [1, 0, 5, 2, 3][k], ['#1d6a5c', '#1d6a5c', '#d4553a', '#d4553a', '#1d6a5c'][k], [1, 1, 1, 0, -1][k])
    return svg(b, '#f07a3c')
def table():
    b = '<path d="M0 0H640V230H0Z" fill="#5c1424"/>'
    for x in (60, 320, 580): b += f'<path d="M{x-44} 190V84Q{x-44} 22 {x} 6 {x+44} 22 {x+44} 84V190Z" fill="#2a0a14"/><path d="M{x} 6V190M{x-44} 104H{x+44}" stroke="#5c1424" stroke-width="7"/>'
    b += '<circle cx="334" cy="58" r="16" fill="#fbefd8"/>'
    for k, x in enumerate((88, 180, 272, 368, 460, 552)):
        y = [176, 158, 148, 148, 158, 176][k]
        b += f'<path d="M{x-40} {y+72}V{y-34}Q{x} {y-74} {x+40} {y-34}V{y+72}Z" fill="#8a5a2c"/><path d="M{x-29} {y+72}V{y-26}Q{x} {y-54} {x+29} {y-26}V{y+72}Z" fill="#6d1a2b"/>'
        if k in (1, 4):   # the two Traitors keep their hoods on
            b += f'<g transform="translate({x} {y})"><path d="M-40 74C-42 30-30 26-26-4-20-42 20-42 26-4 30 26 42 30 40 74Z" fill="#171020"/><ellipse cy="4" rx="17" ry="21" fill="#060308"/><path d="M-11 2l8 4M11 2l-8 4" stroke="#ff5a68" stroke-width="4.5" stroke-linecap="round"/></g>'
        elif k != 3: b += person(x, y, 1.06, [0, 0, 3, 0, 0, 1][k], ['#f6c453', '', '#7fb0ff', '', '', '#7fd6b0'][k], [1, 0, 1, 0, 0, -1][k])
    b += '<ellipse cx="320" cy="300" rx="336" ry="82" fill="#7a4522"/><ellipse cx="320" cy="292" rx="336" ry="80" fill="#a8652f"/><ellipse cx="320" cy="292" rx="250" ry="52" fill="none" stroke="#7a4522" stroke-width="5"/>'
    for x, h in ((250, 40), (320, 54), (390, 34)): b += f'<rect x="{x-8}" y="{272-h}" width="16" height="{h}" rx="3" fill="#fbefd8"/><path d="M{x} {238-h}c11 14 8 28 0 28s-11-12 0-28Z" fill="#ffd23f"/>'
    b += '<g fill="#fbefd8"><path d="M150 268l44-8 8 20-46 8Z"/><path d="M436 262l44 8-8 20-42-8Z"/></g>'
    return svg(b, '#5c1424')
ART = {'big-brother-simulator.html': house, 'survivor-simulator.html': island, 'traitors-simulator.html': table}
