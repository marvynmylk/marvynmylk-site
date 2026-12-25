"""Write sitemap.xml and robots.txt listing every page. Run after adding pages: python3 tools/sitemap.py"""
import os, subprocess, datetime
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = sorted(set(subprocess.check_output(['git', 'ls-files', '*.html'], cwd=R).decode().split()) |
               {os.path.relpath(os.path.join(d, f), R) for d, _, fs in os.walk(R) if '/.git' not in d and '/tools' not in d and '/node_modules' not in d for f in fs if f.endswith('.html')})
today = datetime.date.today().isoformat()
def loc(f):
    u = f[:-len('index.html')] if f.endswith('index.html') else f
    return 'https://marvynmylk.com/' + u
# Book cover listed as an image of the book's own pages, so Google picks up the current cover.
COVER = 'https://marvynmylk.com/images/the-monster-on-tv-cover.jpg'
def img(f):
    return f'<image:image><image:loc>{COVER}</image:loc></image:image>' if f.startswith('the-monster-on-tv/') or f == 'books/index.html' else ''
urls = ''.join(f'<url><loc>{loc(f)}</loc><lastmod>{today}</lastmod>{img(f)}</url>\n' for f in files if not f.startswith(('tools/', 'node_modules/', 'friends/')))   # friends/ pages are unlisted (tools/friendpages.py)
open(os.path.join(R, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + urls + '</urlset>\n')
open(os.path.join(R, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\nSitemap: https://marvynmylk.com/sitemap.xml\n')
print(urls.count('<url>'), 'pages')
