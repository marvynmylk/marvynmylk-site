"""Rebuild everything after adding or changing a page: shared data, section pages, every page's ending, and the sitemap.
Usage: python3 tools/rebuild.py"""
import os, sys, subprocess
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T); sys.path.insert(0, T)
import more
run = lambda *a: subprocess.run([sys.executable, *a], cwd=R, capture_output=True, text=True)
def ok(r):
    if r.returncode: sys.exit(r.stdout + r.stderr)
    return r.stdout.strip()
print(ok(run('tools/more.py'))); ok(run('tools/sections.py'))
skip = {u + 'index.html' for _, _, u, *_ in more.SECTIONS if u != 'explore/'}
pages = [f for f in (os.path.relpath(os.path.join(d, x), R) for d, _, fs in os.walk(R) if not any(b in d for b in ('/.git', '/tools', '/node_modules')) for x in fs if x.endswith('.html')) if f not in skip]
done = [(f, run('tools/page_end.py', f)) for f in pages]   # one at a time: every page is built by reading the others
bad = [(f, r.stderr[-400:]) for f, r in done if r.returncode]
print(len(done) - len(bad), 'pages rebuilt'); [print('FAILED', *b) for b in bad]
print(ok(run('tools/sitemap.py')))
print(ok(run('tools/check.py')))   # stops with a list if any page can't be found or has no picture of its own
sys.exit(bool(bad))
