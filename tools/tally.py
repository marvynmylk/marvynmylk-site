"""Builds the tap-and-post pages (made for Facebook: people tap a list or map, then get a picture to post).
Run:  python3 tools/tally.py            then page_end.py on each page it prints, then node tools/tally_images.js
Shared look and code: articles/tally/tally.css and articles/tally/tally.js. To change a list, edit it here and re-run.
Item names are also the keys for people's saved taps, so renaming one un-ticks it for them."""
import json, os, html, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COUNTIES = 'Autauga Baldwin Barbour Bibb Blount Bullock Butler Calhoun Chambers Cherokee Chilton Choctaw Clarke Clay Cleburne Coffee Colbert Conecuh Coosa Covington Crenshaw Cullman Dale Dallas DeKalb Elmore Escambia Etowah Fayette Franklin Geneva Greene Hale Henry Houston Jackson Jefferson Lamar Lauderdale Lawrence Lee Limestone Lowndes Macon Madison Marengo Marion Marshall Mobile Monroe Montgomery Morgan Perry Pickens Pike Randolph Russell Shelby St._Clair Sumter Talladega Tallapoosa Tuscaloosa Walker Washington Wilcox Winston'.split()
COUNTIES = [c.replace('_', ' ') for c in COUNTIES]
# Forty places, ten to a group. Third value is a shorter name for the picture.
PLACES = {
 'North Alabama': [("U.S. Space & Rocket Center", "Huntsville"), ("Little River Canyon", "Fort Payne"), ("DeSoto Falls", "Mentone"), ("Cathedral Caverns", "Woodville"),
  ("Unclaimed Baggage", "Scottsboro"), ("Lake Guntersville", "Guntersville"), ("Noccalula Falls", "Gadsden"), ("Ave Maria Grotto", "Cullman"),
  ("Helen Keller's birthplace", "Tuscumbia"), ("FAME Studios", "Muscle Shoals")],
 'Birmingham and around': [("Vulcan Park", "Birmingham"), ("Sloss Furnaces", "Birmingham"), ("Rickwood Field", "Birmingham"), ("Birmingham Zoo", "Birmingham"),
  ("Barber Motorsports Museum", "Birmingham"), ("16th Street Baptist Church", "Birmingham"), ("Talladega Superspeedway", "Talladega"), ("Cheaha State Park", "Delta"),
  ("Bryant-Denny Stadium", "Tuscaloosa"), ("Moundville", "Moundville")],
 'Central Alabama': [("State Capitol", "Montgomery"), ("Rosa Parks Museum", "Montgomery"), ("The Legacy Museum", "Montgomery"), ("Hank Williams Museum", "Montgomery"),
  ("Edmund Pettus Bridge", "Selma"), ("Tuskegee Airmen site", "Tuskegee"), ("Lake Martin", "Alexander City"), ("Jordan-Hare Stadium", "Auburn"),
  ("Gee's Bend", "Boykin"), ("Old Courthouse Museum", "Monroeville")],
 'South and the coast': [("USS Alabama", "Mobile"), ("Mardi Gras in Mobile", "Mobile"), ("Bellingrath Gardens", "Theodore"), ("Dauphin Island", "Dauphin Island"),
  ("Mobile Bay Ferry", "Fort Morgan"), ("Gulf Shores", "Gulf Shores"), ("Orange Beach", "Orange Beach"), ("Fairhope Pier", "Fairhope"),
  ("Boll Weevil Monument", "Enterprise"), ("National Peanut Festival", "Dothan")]}
BOOKS = [("Romeo and Juliet", "William Shakespeare"), ("The Great Gatsby", "F. Scott Fitzgerald"), ("To Kill a Mockingbird", "Harper Lee"),
 ("The Crucible", "Arthur Miller"), ("Macbeth", "William Shakespeare"), ("Of Mice and Men", "John Steinbeck"), ("Night", "Elie Wiesel"),
 ("Hamlet", "William Shakespeare"), ("Fahrenheit 451", "Ray Bradbury"), ("Frankenstein", "Mary Shelley"), ("Lord of the Flies", "William Golding"),
 ("Animal Farm", "George Orwell"), ("1984", "George Orwell"), ("The Giver", "Lois Lowry"), ("Julius Caesar", "William Shakespeare"),
 ("The Outsiders", "S.E. Hinton"), ("The Odyssey", "Homer"), ("The Scarlet Letter", "Nathaniel Hawthorne"), ("A Raisin in the Sun", "Lorraine Hansberry"),
 ("Things Fall Apart", "Chinua Achebe"), ("The Catcher in the Rye", "J.D. Salinger"), ("Into the Wild", "Jon Krakauer"), ("The Hunger Games", "Suzanne Collins"),
 ("Adventures of Huckleberry Finn", "Mark Twain"), ("Their Eyes Were Watching God", "Zora Neale Hurston"), ("Beowulf", "Nobody knows"),
 ("The Canterbury Tales", "Geoffrey Chaucer"), ("Brave New World", "Aldous Huxley"), ("Great Expectations", "Charles Dickens"),
 ("A Tale of Two Cities", "Charles Dickens"), ("Pride and Prejudice", "Jane Austen"), ("Jane Eyre", "Charlotte Brontë"),
 ("The Old Man and the Sea", "Ernest Hemingway"), ("Death of a Salesman", "Arthur Miller"), ("The Diary of a Young Girl", "Anne Frank"),
 ("Where the Red Fern Grows", "Wilson Rawls"), ("Number the Stars", "Lois Lowry"), ("Hatchet", "Gary Paulsen"), ("Holes", "Louis Sachar"),
 ("Bridge to Terabithia", "Katherine Paterson")]
SHOWS = ["Survivor", "Big Brother", "The Traitors", "The Amazing Race", "The Challenge", "The Mole", "The Circle", "House of Villains",
 "Squid Game: The Challenge", "Alone", "Naked and Afraid", "Fear Factor", "The Bachelor", "The Bachelorette", "Bachelor in Paradise", "Love Is Blind",
 "Love Island", "Too Hot to Handle", "Perfect Match", "Temptation Island", "Are You the One?", "Married at First Sight", "90 Day Fiancé", "The Ultimatum",
 "Flavor of Love", "Rock of Love", "RuPaul's Drag Race", "Project Runway", "America's Next Top Model", "American Idol", "The Voice", "The Masked Singer",
 "Dancing with the Stars", "America's Got Talent", "Top Chef", "Hell's Kitchen", "MasterChef", "Great British Baking Show", "The Real World", "Road Rules",
 "Jersey Shore", "The Hills", "The Real Housewives", "Vanderpump Rules", "Below Deck", "Dance Moms", "The Simple Life", "The Osbournes"]
ROAD, SLAB, TYPE, COND = 'Overpass:ital,wght@0,400;0,700;0,800;1,400', 'Zilla+Slab:wght@500;700&family=Nanum+Pen+Script', 'Courier+Prime:wght@400;700&family=Nanum+Pen+Script', ''
PAGES = [
 dict(file='alabama-counties-you-have-been-to.html', short='counties', key='alabama-counties', font=ROAD, cls='roadmap',
  title="How many Alabama counties have you been to? Mark your map", og="How many Alabama counties have you been to?", ogd="Mark them on a road map. There are 67.",
  desc="A road map of all 67 Alabama counties with highways, cities and rivers. Tap the ones you've been to and save your map.",
  h1="How many Alabama counties have you been to?", lede="Tap the ones you've been to. Zoom in to see more towns.",
  T=dict(title='Alabama counties', map=True, second='Lived there', secondCounts=True, secondSay='I’ve lived in #.', say='I’ve been to # of Alabama’s 67 counties.', askBack='How many have you been to?',
   look=dict(kind='map', bg='#c9dfea'), fonts=['400 20px Overpass', '700 20px Overpass', '800 20px Overpass', 'italic 400 20px Overpass'],
   items=[dict(n=c) for c in COUNTIES]),
  fine='Map data: Natural Earth, U.S. Census Bureau and GeoNames.'),
 dict(file='alabama-places-you-have-been-to.html', short='alabama', key='alabama-places', font=SLAB, cls='places',
  title="40 places to see in Alabama: how many have you been to?", og='40 Alabama places. How many have you been to?', ogd='Check off the ones you\'ve seen.',
  desc="Forty places to see in Alabama, from Little River Canyon to Dauphin Island. Check off the ones you've been to and save your list.",
  h1='40 Alabama places. How many have you been to?', lede='Check off the ones you\'ve seen.',
  T=dict(title='Alabama places', groups=list(PLACES), say='I’ve been to # of these 40 Alabama places.', askBack='How many have you been to?',
   look=dict(kind='places', bg='#ffffff'), fonts=['500 20px "Zilla Slab"', '700 20px "Zilla Slab"', '400 20px "Nanum Pen Script"'],
   items=[dict(n=a, by=b) for g in PLACES.values() for a, b in g]), fine=''),
 dict(file='school-books-you-really-read.html', short='schoolbooks', key='school-books', font=TYPE, cls='worksheet',
  title='School books: which ones did you really read?', og='Which school books did you really read?', ogd='And which ones did you fake?',
  desc='Forty books schools assign, from Romeo and Juliet to Hatchet. Check the ones you read, mark the ones you faked, and save your worksheet.',
  h1='Which school books did you really read?', lede='Check the ones you read. Mark the ones you faked.',
  T=dict(title='School books', second='Faked it', secondSay='I faked #.', say='I really read # of these 40 school books.', askBack='How many did you fake?',
   look=dict(kind='books', bg='#fdfdfa'), fonts=['400 20px "Courier Prime"', '700 20px "Courier Prime"', '400 20px "Nanum Pen Script"'],
   items=[dict(n=a, by=b) for a, b in BOOKS]),
  fine='23 of these are on Vocabulary.com\'s <a href="https://www.vocabulary.com/lists/zqe3wqrs/25-books-most-assigned-by-high-school-teachers-in-2026">list of the books high school teachers assigned most in 2026</a>. I added the other 17.'),
 dict(file='reality-shows-you-have-watched.html', short='realitytv', key='reality-shows', font=COND, cls='shows',
  title='How many of these 48 reality shows have you watched?', og='How many of these reality shows have you watched?', ogd='48 shows. One full episode counts.',
  desc='Survivor to The Simple Life. Check off the reality shows you\'ve watched, star the ones you\'d go on, and save your list.',
  h1='How many of these reality shows have you watched?', lede='One full episode counts. Mark the ones you\'d go on, too.',
  T=dict(title='Reality shows', second="I'd go on it", secondCounts=True, secondSay='I’d go on #.', say='I’ve watched # of these 48 reality shows.', askBack='How many have you watched?',
   tiers=[[0, 'Claims to hate reality TV'], [8, 'It was on in the background'], [17, 'Knows who got robbed'], [27, 'Runs the group chat'], [38, 'Should be casting the show'], [48, 'Nothing left to watch']],
   look=dict(kind='shows', bg='#24123f', ink='#ffffff', k='#ff7ac6', k2='#ffd84d'), fonts=['800 20px "Barlow Condensed"'],
   items=[dict(n=x) for x in SHOWS]), fine=''),
]

def esc(s): return html.escape(s, quote=True)
def page(p):
    T = dict(p['T'], key=p['key'], url='marvynmylk.com/' + p['short'])
    url = 'https://marvynmylk.com/articles/' + p['file']; img = f"https://marvynmylk.com/images/share-{p['key']}.jpg"
    if T.get('map'):
        top = ('<div class="mode" role="group" aria-label="What a tap means"><button type="button" aria-pressed="true">Been there</button><button type="button" aria-pressed="false">Lived there</button></div>\n'
               '<div class="road"><canvas role="img" aria-label="Road map of Alabama\'s 67 counties. You can also pick counties by name below the map."></canvas><div class="zoom"><button type="button" aria-label="Zoom in">+</button><button type="button" aria-label="Zoom out">−</button></div></div>\n'
               '<p class="said" role="status"></p>\n<details class="names"><summary>Pick from a list instead</summary><ul class="rows"></ul></details>')
        extra = '<script src="tally/alabama-map.js"></script>\n<script src="tally/tally-map.js"></script>\n'
    else: top = '<ul class="rows"></ul>'; extra = ''
    fb = 'https://www.facebook.com/sharer/sharer.php?u=' + url.replace(':', '%3A').replace('/', '%2F')
    js = json.dumps(T, ensure_ascii=False).replace('</', '<\\/')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{esc(p['title'])} | Marvyn Mylk</title>
<meta name="description" content="{esc(p['desc'])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="book">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(p['og'])}">
<meta property="og:description" content="{esc(p['ogd'])}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,700;1,400{'&family=' + p['font'] if p['font'] else ''}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tally/tally.css">
<style>
</style>
</head>
<body>
<main>
<article>
<div class="sheet {p['cls']}">
<h1>{p['h1']}</h1>
<p class="lede">{p['lede']}</p>

<section class="tl" id="tally" aria-label="{esc(p['og'])}">
{top}
<div class="bar"><span class="n" aria-live="polite"><b>0</b> of {len(T['items'])}</span><button type="button" class="go" disabled>See my {'map' if T.get('map') else 'list'}</button></div>
<button type="button" class="again">Start over</button>
</section>
</div>
<dialog class="pic" id="pic" aria-labelledby="pic-h">
<header><h2 id="pic-h">Your {'map' if T.get('map') else 'list'}</h2><button type="button" class="cl" aria-label="Close">×</button></header>
<img alt="">
<p class="hint"></p>
<div class="do"><button type="button" class="post main" hidden>Post it</button><a class="save" href="#">Save it</a><button type="button" class="copy">Copy a caption</button><a class="fb" href="{fb}" target="_blank" rel="noopener">Share this page on Facebook</a></div>
<p class="st2" role="status"></p>
</dialog>

<p class="me">I'm Marvyn. I write novels, and the next one, <a href="../the-monster-on-tv/">The Monster on TV</a>, is about a reality show.</p>

<div class="fineprint">{'<p class="fine">' + p['fine'] + '</p>' if p['fine'] else ''}</div>
</article>
</main>
<script>window.TALLY={js};</script>
{extra}<script src="tally/tally.js"></script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
if __name__ == '__main__':
    for p in PAGES:
        n = len(p['T']['items']); assert len({i['n'] for i in p['T']['items']}) == n
        open(f"{R}/articles/{p['file']}", 'w').write(page(p)); print('articles/' + p['file'], n)
