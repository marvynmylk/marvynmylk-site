"""Builds the tap-and-post pages (made for Facebook: people tap a list or map, then get a picture to post).
Run:  python3 tools/tally.py            then page_end.py on each page it prints, then node tools/tally_images.js
Shared look and code: articles/tally/tally.css and articles/tally/tally.js. To change a list, edit it here and re-run.
Item names are also the keys for people's saved taps, so renaming one un-ticks it for them."""
import json, os, html, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base = json.load(open(R + '/tools/storymap_base.json'))
nums = [float(x) for c in base['counties'] for x in re.findall(r'-?\d+\.?\d*', c['d'])]
X, Y = nums[0::2], nums[1::2]
BBOX = [min(X), min(Y), round(max(X) - min(X), 2), round(max(Y) - min(Y), 2)]

ALABAMA = ["Picked a team before you could read", "Said Roll Tide or War Eagle at a funeral", "Put white sauce on chicken",
 "Counted mac and cheese as a vegetable", "Poured peanuts in a Coke", "Called every soda a Coke", "Bought boiled peanuts on the roadside",
 "Eaten Conecuh sausage for supper", "Kept a jug of Milo's tea in the fridge", "Eaten Golden Flake chips", "Drunk a Grapico",
 "Finished a slice of Lane cake", "Caught a MoonPie at Mardi Gras", "Gone to Space Camp, or begged to", "Spotted the Saturn V from I-565",
 "Shopped at Unclaimed Baggage", "Seen Vulcan's bare behind", "Giggled at the Clanton peach", "Passed the devil sign on I-65",
 "Met the Boll Weevil Monument", "Been to the top of Cheaha", "Seen Noccalula Falls", "Driven the rim of Little River Canyon",
 "Walked into Cathedral Caverns", "Ridden the Mobile Bay Ferry", "Spent a week at Gulf Shores", "Heard Talladega in person",
 "Gone to the Peanut Festival", "Seen the tiny churches in Cullman", "Dug through the World's Longest Yard Sale",
 "Ruined white shoes in red clay", "Fought kudzu and lost", "Ridden in the back of a truck", "Waved at a truck you didn't know",
 "Bought milk and bread for one snowflake", "Sat out a tornado in the hallway", "Worried when Spann's coat came off",
 "Been told \"bless your heart,\" not kindly", "Said \"might could\" and meant it", "Said Arab and Sylacauga right"]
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
NOVEL = 'I\'m Marvyn, and I write novels. '
COMMON_Q = [("Do I need to sign up?", "No. Tap, get your picture, post it. Nothing to download."),
            ("Who can see my answers?", "Only you. Your taps stay on your own phone until you decide to post the picture.")]

PAGES = [
 dict(file='alabama-counties-you-have-been-to.html', short='counties', key='alabama-counties', k='#f6b04e', k2='#ff8fb8',
  title="Alabama counties you've been to: tap the map, get your picture", og="How many Alabama counties have you been to?", ogd="Tap the map. There are 67.",
  desc="Tap every Alabama county you've been to and get a colored-in map to post. All 67 counties, free, no sign-up.",
  h1="How many Alabama counties <b>have you been to?</b>", lede="There are 67. Tap each one you've set foot in and get your own map to post. Driving through doesn't count unless you stopped.",
  T=dict(title='How many Alabama counties have you been to?', unit='counties', map=True, second='Lived there', secondCounts=True, secondSay='I’ve lived in #',
   say='I’ve been to # of Alabama’s 67 counties.', askBack='How many have you been to?', bbox=BBOX,
   tiers=[[0, 'Just passing through'], [6, 'Sticks to the interstate'], [16, 'Takes the back roads'], [31, 'Has a cousin everywhere'], [46, 'Knows every courthouse square'], [67, 'Every last one']],
   items=[dict(n=c['n'], d=c['d']) for c in sorted(base['counties'], key=lambda c: c['n'])]),
  body='''<h2>House rules</h2>
<p>You have to get out of the car. Gas stations count. So do ball games, funerals and wrong turns, as long as your feet touched the ground.</p>
<p>Lived somewhere? Switch to <b>Lived there</b> and those counties turn pink.</p>''',
  qa=[("How many counties are in Alabama?", "Alabama has 67 counties."), ("Which Alabama county is the biggest?", "Baldwin County, on the Gulf, covers the most land. Jefferson County, home to Birmingham, has the most people.")]+COMMON_Q,
  more='My next novel follows a woman from Huntsville, in Madison County, onto a flying saucer.',
  fine=''),
 dict(file='how-alabama-are-you.html', short='alabama', key='how-alabama', k='#ff7d6b', k2='#ffd06b',
  title='How Alabama are you? Give yourself a point for each one', og='How Alabama are you?', ogd='40 things. Give yourself a point for each one.',
  desc="White sauce, Vulcan's bare behind, milk and bread for one snowflake. Forty things people from Alabama have done. Tap yours, get your score and a picture to post.",
  h1='How Alabama <b>are you?</b>', lede='Forty things. Tap every one you\'ve done, give yourself a point for each, and see who in your family comes out on top.',
  T=dict(title='How Alabama are you?', unit='on the Alabama scale', cols=2, ask='A point for each one. What’s your number?', say='How Alabama am I? # out of 40.', askBack='What’s your number?',
   tiers=[[0, 'Bless your heart'], [9, 'Married into it'], [18, 'Raised right'], [27, 'Alabama to the bone'], [35, 'They should name a lake after you'], [40, 'You are the state fair']],
   items=[dict(n=x) for x in ALABAMA]),
  body='''<h2>If you're not from here</h2>
<p><b>White sauce</b> is mayonnaise and vinegar on barbecue chicken, and it started in Decatur. <b>Vulcan</b> is the giant iron man over Birmingham, and he's missing the back half of his outfit. The <b>Clanton peach</b> is a water tower that looks like something else from the interstate. <b>Spann</b> is James Spann, the weatherman. When his coat comes off, go find your shoes.</p>
<p><b>Arab</b> is said AY-rab. <b>Sylacauga</b> is silla-CAW-guh.</p>''',
  qa=[("What's a good score?", "Eighteen or more means you were raised right. Anything over 35, and somebody should name a lake after you."), ("Something's missing from the list.", "Probably. Say so in the comments when you post yours. That's half the fun.")]+COMMON_Q,
  more='My next novel sends a woman from Huntsville to a flying saucer.', fine=''),
 dict(file='school-books-you-really-read.html', short='schoolbooks', key='school-books', k='#d9333f', k2='#2f62b5', dark_k='#ff8088', dark_k2='#8db8ff',
  title='School books: which did you really read, and which did you fake?', og='Which school books did you really read?', ogd='And which ones did you fake? Be honest.',
  desc='Forty books teachers assign, from Romeo and Juliet to Hatchet. Tap the ones you read, own up to the ones you faked, and get a report card to post.',
  h1='Which school books did you <b>really read?</b>', lede='Forty books teachers love to assign. Tap the ones you read. Own up to the ones you faked. Get your report card.',
  T=dict(title='Which of these did you really read?', unit='books read', cols=2, paper=True, ask='Be honest. How many did you fake?', second='Faked it', secondSay='I faked #',
   say='I really read # of these 40 school books.', askBack='How many did you fake?',
   tiers=[[0, 'Copied somebody’s notes'], [8, 'Waited for the movie'], [16, 'Did the homework'], [25, 'Teacher’s favorite'], [33, 'Read ahead for fun'], [40, 'Straight A’s, no notes']],
   items=[dict(n=a, by=b) for a, b in BOOKS]),
  body='''<h2>What counts as faking it</h2>
<p>SparkNotes counts. So does the movie, the back cover, and nodding while somebody else talked. Reading it years later, on purpose, counts as reading it.</p>''',
  qa=[("Where did this list come from?", "Twenty-three are on Vocabulary.com's list of the books high school teachers assigned most in 2026. I added 17 more that a lot of us had in middle and high school."), ("What if I wasn't assigned one?", "Leave it blank. Only tap the ones you read or faked.")]+COMMON_Q,
  more='If The Hunger Games was the one you didn\'t have to fake, you might like mine.',
  fine='Most-assigned books: <a href="https://www.vocabulary.com/lists/zqe3wqrs/25-books-most-assigned-by-high-school-teachers-in-2026">Vocabulary.com, 2026</a>.'),
 dict(file='reality-shows-you-have-watched.html', short='realitytv', key='reality-shows', k='#ff7ac6', k2='#7be0c3',
  title='How many of these 48 reality shows have you watched?', og='How many of these reality shows have you watched?', ogd='48 shows. No judgment.',
  desc='Survivor to The Simple Life. Tap the reality shows you\'ve watched, mark the ones you\'d go on, and get a picture to post.',
  h1='How many of these reality shows <b>have you watched?</b>', lede='Forty-eight shows. Tap the ones you\'ve watched, and mark any you\'d go on yourself. One full episode counts.',
  T=dict(title='How many have you watched?', unit='reality shows', cols=3, ask='One episode counts. What’s your number?', second="I'd go on it", secondCounts=True, secondSay='I’d go on # of them',
   say='I’ve watched # of these 48 reality shows.', askBack='What’s your number?',
   tiers=[[0, 'Claims to hate reality TV'], [8, 'It was on in the background'], [17, 'Knows who got robbed'], [27, 'Runs the group chat'], [38, 'Should be casting the show'], [48, 'There’s nothing left to watch']],
   items=[dict(n=x) for x in SHOWS]),
  body='''<h2>House rules</h2>
<p>One whole episode counts. Clips don't. If you've only seen it over somebody's shoulder at the nail salon, that's between you and your conscience.</p>
<p>Marked one you'd go on? <a href="which-reality-contestant-are-you.html">Find out what kind of contestant you'd be</a>, or <a href="../the-monster-on-tv/reality-check-game.html">play a season and see how long you last</a>.</p>''',
  qa=[("My favorite show isn't here.", "I stopped at 48 so it would fit on one picture. Tell everybody what's missing when you post yours."), ("Do different countries count?", "Yes. Any version of the show counts.")]+COMMON_Q,
  more='', fine='Show names belong to their owners. This page isn\'t connected to any of them.'),
]

def esc(s): return html.escape(s, quote=True)
def page(p):
    T = dict(p['T'], key=p['key'], url='marvynmylk.com/' + p['short'], k=p['k'], k2=p['k2'])
    url = 'https://marvynmylk.com/articles/' + p['file']; img = f"https://marvynmylk.com/images/share-{p['key']}.jpg"
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p['qa']]}
    if T.get('map'):
        b = T['bbox']
        top = (f'<div class="mode" role="group" aria-label="What a tap means"><button type="button" aria-pressed="true">Been there</button><button type="button" aria-pressed="false">Lived there</button></div>\n'
               f'<svg class="map" viewBox="{b[0]-.5} {b[1]-.5} {b[2]+1} {b[3]+1}" aria-hidden="true">' + ''.join(f'<path data-n="{esc(i["n"])}" d="{i["d"]}"/>' for i in T['items']) + '</svg>\n'
               '<p class="said" role="status"></p>\n<details class="names"><summary>Rather tap names? All 67 counties</summary><ul class="rows"></ul></details>')
    else: top = '<ul class="rows"></ul>'
    faq = ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>\n' for q, a in p['qa'])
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
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="tally/tally.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>
:root{{--k:{p.get('dark_k', p['k'])};--k2:{p.get('dark_k2', p['k2'])}}}
</style>
</head>
<body>
<main>
<article>
<h1>{p['h1']}</h1>
<p class="lede">{p['lede']}</p>

<section class="tl" id="tally" aria-label="{esc(p['og'])}">
{top}
<div class="bar"><span class="n" aria-live="polite"><b>0</b> of {len(T['items'])}</span><button type="button" class="go" disabled>Get my picture</button></div>
<button type="button" class="again">Start over</button>
</section>
<dialog class="pic" id="pic" aria-labelledby="pic-h">
<header><h2 id="pic-h">Here's your picture</h2><button type="button" class="cl" aria-label="Close">×</button></header>
<img alt="">
<p class="hint"></p>
<div class="do"><button type="button" class="post main" hidden>Post my picture</button><a class="save" href="#">Save my picture</a><button type="button" class="copy">Copy words to go with it</button><a class="fb" href="{fb}" target="_blank" rel="noopener">Share this page on Facebook</a></div>
<p class="st2" role="status"></p>
</dialog>

{p['body']}

<h2>Who made this</h2>
<p>{NOVEL}{p['more'] + ' ' if p['more'] else ''}It's called <a href="../the-monster-on-tv/">The Monster on TV</a>, it's set on a reality show, and America votes on who stays.</p>

<h2>Questions people ask</h2><div class="faq">
{faq}</div>

<div class="fineprint">{'<p class="fine">' + p['fine'] + '</p>' if p['fine'] else ''}</div>
</article>
</main>
<script>window.TALLY={js};</script>
<script src="tally/tally.js"></script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
if __name__ == '__main__':
    for p in PAGES:
        n = len(p['T']['items']); assert len({i['n'] for i in p['T']['items']}) == n
        open(f"{R}/articles/{p['file']}", 'w').write(page(p)); print('articles/' + p['file'], n)
