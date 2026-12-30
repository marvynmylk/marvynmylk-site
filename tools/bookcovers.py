"""Small book covers for the 'books like' pages, from Open Library (covers.openlibrary.org).
tools/bookcovers.json maps a title to its Open Library cover id. Run: python3 tools/bookcovers.py, then tools/bookslike.py.
Only fetches covers we don't have yet. Saved 190 pixels wide so social sites don't pick one as a link's picture.
The Hunger Games uses images/covers/hunger-games.jpg, made smaller. Pick English editions with a clean scan.
A book without a file here keeps its drawn spine."""
import io, json, os, urllib.request
from PIL import Image
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.path.join(R, 'images/covers/books')
slug = lambda t: ''.join(c if c.isalnum() else '-' for c in t.lower().replace("'", '')).strip('-').replace('---', '-').replace('--', '-')
if __name__ == '__main__':
    os.makedirs(D, exist_ok=True); miss = []
    for t, i in json.load(open(os.path.join(R, 'tools/bookcovers.json'))).items():
        p = os.path.join(D, slug(t) + '.jpg')
        if os.path.exists(p): continue
        try:
            q = urllib.request.Request(f'https://covers.openlibrary.org/b/id/{i}-L.jpg?default=false', headers={'User-Agent': 'book-list-covers/1.0'})
            im = Image.open(io.BytesIO(urllib.request.urlopen(q, timeout=30).read())).convert('RGB')
            im.resize((190, round(190 * im.height / im.width)), Image.LANCZOS).save(p, quality=84)
        except Exception as x: miss.append(t)
    print('have', len(os.listdir(D)), 'missing', miss)
