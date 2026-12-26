"""Puts a cover picture at the top of an article, and uses the same picture as its link preview.
1. Add the page to tools/articlecovers.json (fields are explained at the top of tools/friend_covers.js)
2. node tools/friend_covers.js tools/articlecovers.json
3. python3 tools/topcovers.py        safe to run again
The cover already shows the title in big letters, so the page's own h1 stays for search and screen readers but isn't
drawn a second time. Give a page "sub" in the list for a plain sentence that explains a chart on its cover."""
import os, re, json, html
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape
CSS = '<style>.topcover{display:block;width:calc(100% + 40px);max-width:none;height:auto;margin:14px -20px 22px}.topkey{margin:-8px 0 20px;font-size:15.5px;color:#c3bacd}.topcover+h1,.topkey+h1{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}@media(min-width:700px){.topcover{width:100%;margin:26px 0 24px;border-radius:18px}}</style>'
def apply(d):
    p = f"{R}/{d['page']}"; s = open(p).read(); u = 'https://marvynmylk.com/' + d['out']
    s = re.sub(r'<!--cover-->.*?<!--/cover-->\n?', '', s, flags=re.S)
    alt = f"{' '.join(d['name'])}. {' '.join(d.get('line', []))}."
    key = f'<p class="topkey">{e(d["sub"])}</p>' if d.get('sub') else ''
    # the style goes inside the marks so one block holds the whole thing
    block = f'<!--cover-->{CSS}<img class="topcover" src="../{d["out"]}" width="1200" height="630" alt="{e(alt)}" fetchpriority="high">{key}<!--/cover-->\n'
    i = s.index('<h1'); s = s[:i] + block + s[i:]
    s = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*', lambda m: m.group(1) + u, s)
    s = re.sub(r'("image":\s*")https://marvynmylk\.com/images/[^"]*', lambda m: m.group(1) + u, s, count=1)
    open(p, 'w').write(s); print(d['page'])
if __name__ == '__main__':
    for d in json.load(open(R + '/tools/articlecovers.json')): apply(d)
