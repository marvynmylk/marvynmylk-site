"""Short news-style articles about other authors (friends/*.html), each shown to that author first.
Until the author says yes, a page has live=False: noindex, a small 'draft' line on top, and it is left out of the
menu, site map and 'Keep going' feed. Once they say yes, set live=True (indexed) and list it like any other article.
Edit PAGES, then run: python3 tools/friendpages.py
Marvyn's brief: read like a news article and lift the author up, in the site's own look but calmer (friends/article.css).
A branded cover picture on top (tools/friend_covers.js, one template for everybody), then their own photos and covers in
the story. After it, one two-button question, big links to the author, a share button and Marvyn's book. That's all
the extras: no drawings, gadgets or cards. Every fact comes from the page it links to. Praise what the author has done,
never how a book reads, unless Marvyn has read it.
Pictures are ones the author or publisher already posted. Never change a face, say where each came from in 'credit',
strip the photo data (phones save the location in it), and swap or drop any picture the author asks about."""
import os, html, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape
A = lambda u, t: f'<a href="{u}">{t}</a>'
def size(n):
    from PIL import Image
    return '%d" height="%d' % Image.open(f'{R}/friends/img/{n}').size
IMG = lambda n, alt: f'<img src="img/{n}" width="{size(n)}" alt="{e(alt)}" loading="lazy">'
PIC = lambda n, alt, cap: f'<figure>{IMG(n, alt)}<figcaption>{cap}</figcaption></figure>'            # a photo across the page
BOOK = lambda n, alt, cap: f'<figure class="book">{IMG(n, alt)}<figcaption>{cap}</figcaption></figure>'  # a cover beside a line of text
SAYS = lambda q, who: f'<blockquote><span>“{q}”</span><cite>{who}</cite></blockquote>'
def DOTS(n, on, label, cap):  # one dot per thing, the first `on` of them lit
    return f'<figure><div class="dots" role="img" aria-label="{e(label)}">{"<i class=on></i>"*on}{"<i></i>"*(n-on)}</div><figcaption>{cap}</figcaption></figure>'

PAGES = [
 dict(f='lucia-de-la-cal', who='Lucía De La Cal', first='Lucía', live=False,
  title='Lucía De La Cal wrote a reality show where the audience decides who survives',
  desc='Lucía De La Cal is an Argentinian writer of dark science fiction and the author of LIVE, a finished novel about a deadly reality show, and Obedience.',
  body=[
   f"In {A('https://www.royalroad.com/fiction/102580/live', 'LIVE')}, the prison sentence is a TV show. The year is 2035. Contestants have to win over the public on social media, and the ones who can’t have to fight on camera.",
   "The woman at the center of it is Rebecca, a former ballet dancer sentenced for arson. She expected a cell. She wakes up in a glass capsule with cameras in the walls and a cheerful voice welcoming her to the show.",
   f"The author is Lucía De La Cal, an {A('https://luciasdystopia.substack.com/about', 'Argentinian writer')} of dark science fiction. LIVE is {A('https://luciasdystopia.substack.com/p/welcome-to-lucias-substack', 'her first novel in English')}. She didn’t start small. It runs 419 pages, she finished it, and she put the whole thing online for free.",
   "Readers found it. On Royal Road, a site where writers post novels a chapter at a time, LIVE has been viewed more than 43,000 times. It holds a 4.9 out of 5 from the 20 readers who rated it.",
   SAYS("Writing may be a necessity for me, but knowing that someone on the other side is reading makes it all the more worthwhile.", "Lucía De La Cal, to her subscribers"),
   f"She’s already on to the next one. {A('https://luciasdystopia.substack.com/archive', 'Obedience')} follows a woman named Annie who lives in a society run by an AI and starts to question it. De La Cal has posted seven chapters since late November.",
   PIC('obedience.jpg', "Obedience as a hardcover and on a phone, with a close-up of an eye on the cover", "Obedience, the novel she’s posting now."),
  ],
  cover='live.jpg', cover_alt="Cover of LIVE by Lucía De La Cal", credit="Photo and book art from Lucía De La Cal’s Substack.",
  note='LIVE is free to read. It’s for adults, with graphic violence and sexual content.',
  go=[('Read chapter one', 'https://luciasdystopia.substack.com/p/live'), ('Get new chapters by email', 'https://luciasdystopia.substack.com/')],
  ask=('Your prison sentence is a TV show. What’s your plan?', [('Win over the public', 'Good plan. In LIVE, the contestants who can’t do it have to fight on camera.'), ('Come out fighting', 'You’d get your chance. In LIVE, the contestants who can’t win over the public have to fight on camera.')])),
 dict(f='katie-alyx', who='Katie Alyx', first='Katie', live=False,
  title='Katie Alyx took the reality show house and made it haunted',
  desc='Katie Alyx is a horror and dark romance author. Reality, about six contestants trapped in a mansion full of cameras, is pitched as Big Brother meets Paranormal Activity.',
  body=[
   f"Six contestants. Six weeks. One mansion in the Mojave Desert, with cameras everywhere. In {A('https://katiealyx.com/', 'Reality')}, by Katie Alyx, that’s the setup for a TV show called Shut In.",
   f"Then {A('https://www.bookzio.com/reality/', 'the crew disappears and the exits lock')}.",
   "Alyx pitches the novel as “Big Brother meets Paranormal Activity,” which is about the fastest way to sell a book to a reality TV fan. Each contestant is cast as a type from a horror movie. Sydney Monroe, a former child star whose career fell apart after a drunk driving crash, gets the part of the Final Girl.",
   SAYS("A horror and dark romance author who believes the scariest monsters are usually human.", f"From {A('https://katiealyx.com/about', 'Katie Alyx’s own introduction')}"),
   "A house full of cameras is a good place to test that idea.",
   "Reality is one of several books Alyx has out. The others go from a rock star romance to a mafia story, and House of Straw turns the Three Little Pigs into a dark story about an assassin. That’s a lot of ground for one writer to cover.",
   PIC('katie-dog.jpg', "Katie Alyx smiling with a yellow Labrador guide dog beside a lake", "Alyx with a guide dog, from the author’s website."),
   f"Alyx also makes room for readers behind the scenes. An {A('https://katiealyx.com/arc-team', 'early reader team')} gets new books before they come out, and Alyx tells them up front that a good review isn’t required.",
  ],
  cover='reality.jpg', cover_alt="Cover of Reality by Katie Alyx", credit="Photos and book cover from Katie Alyx’s website.",
  note='The books are for adults, and some are explicit. Join the email list and you get Uncovered, a psychological horror short story, for free.',
  go=[('Find Reality', 'https://katiealyx.com/'), ('Join the early readers', 'https://katiealyx.com/arc-team')],
  ask=('Six weeks in a mansion full of cameras. Are you going in?', [('I’m in', 'So were the six contestants in Reality. Then the crew disappeared and the exits locked.'), ('No way', 'Good call. In Reality, the crew disappears and the exits lock.')])),
 dict(f='cb-mason', who='CB Mason', first='CB', live=False,
  title='CB Mason is building a dystopian series and bringing other writers with her',
  desc='CB Mason is the Oregon author of the Forged series, young adult dystopian novels that include Shattered and Merged.',
  body=[
   f"CB Mason put out her first novel in April 2025. By the end of 2026 she had a second novel and a companion novella out too, and the last book in the series is {A('https://bycbmason.com', 'planned for 2027')}.",
   f"The {A('https://cbmason.substack.com/p/the-forged-series-table-of-contents', 'Forged series')} is young adult dystopian fiction set in what’s left of the Pacific Northwest. In {A('https://bookshop.org/p/books/shattered-cb-mason/7cf2c278d81e5bc7', 'Shattered')}, the year is 2134. Tessa Wright is 14, and her whole family has just died. She moves to Bannock, a high-tech city where the government promises to keep everybody safe, and her memories start telling her the deaths were no accident.",
   "Mason knows that part of the country. She grew up in Boise, Idaho, and lives near Portland, Oregon. She’s also been a yoga instructor and a chicken farmer.",
   SAYS("Because Tessa’s story deserves to be told.", f"CB Mason, on {A('https://cbmason.substack.com/p/how-to-answer-the-difficult-questions', 'why she wrote the book')}"),
   PIC('cb-merged.jpg', "CB Mason outside, holding a copy of Merged", "Mason with Merged, the second book in the series."),
   f"What stands out just as much is how she treats other writers. In 2025, while launching her own first book, Mason {A('https://cbmason.substack.com/p/2025-wrap-up', 'sent her readers 48 newsletters')}. Six of them were reviews of other authors’ books. That’s a lot of room to give other people in the same year you’re selling your own.",
   DOTS(48, 6, "48 dots, one for each newsletter. 6 are orange.", "Each dot is one newsletter Mason sent in 2025. The orange ones reviewed another author’s book."),
  ],
  cover='shattered.jpg', cover_alt="Cover of Shattered by CB Mason", credit="Photos from CB Mason’s website and Substack. Shattered cover from Apple Books.",
  note='Start with Shattered, then Merged. Newsletter subscribers get free companion stories, and signed copies are on Mason’s website.',
  go=[('Get Shattered', 'https://bookshop.org/p/books/shattered-cb-mason/7cf2c278d81e5bc7'), ('Get the newsletter', 'https://cbmason.substack.com/'), ('Signed copies', 'https://bycbmason.com')],
  ask=('A high-tech city promises to keep you safe. Do you move in?', [('Sign me up', 'Tessa moves in too. Then her memories start telling her that her family’s deaths were no accident.'), ('What’s the catch?', 'That’s the right question. Once Tessa moves in, her memories start telling her that her family’s deaths were no accident.')])),
 dict(f='michael-g-williams', who='Michael G. Williams', first='Michael', live=False,
  title='From small-town Appalachia to a flying city: the books of Michael G. Williams',
  desc='Michael G. Williams is a North Carolina author of queer science fiction and horror, including A Fall in Autumn and Children of Solitude, and co-host of the Arcane Carolinas podcast.',
  body=[
   f"Six books were up for the Manly Wade Wellman Award in 2020, which honors science fiction and fantasy novels by North Carolina authors. One was by T. Kingfisher. {A('https://locusmag.com/2020/07/williams-wins-2020-manly-wade-wellman-award', 'The winner')} was A Fall in Autumn, by Michael G. Williams.",
   f"{A('https://falstaffbooks.com/catalog/a-fall-in-autumn/', 'The book')} is a detective story set thousands of years from now in Autumn, the last of the great flying cities. Valerius Bakhoum is a private eye who’s broke and worn out, and a stranger shows up with one more job.",
   "Valerius is queer, and that’s on purpose.",
   SAYS("I want queerness at the heart and in every vein of everything I write.", f"Michael G. Williams, to {A('https://horror.org/?p=21362', 'the Horror Writers Association')}"),
   "Williams grew up in Appalachia, in a family that prized storytelling, and he spent hours listening to relatives and neighbors tell theirs. He now lives in Pittsboro, North Carolina, with his husband.",
   BOOK('solitude.jpg', "Cover of Children of Solitude, a white farmhouse with red windows below the mountains", "Children of Solitude is set in the mountains of western North Carolina."),
   f"He went back to the mountains for {A('https://tertulia.com/book/children-of-solitude-michael-g-williams/9798992974829', 'Children of Solitude')}, {A('https://www.writehivecon.org/speaker/michael-g-williams/', 'his thirteenth book')}. It’s a horror novel about a gay man who comes home to western North Carolina to clean out his late mother’s house and finds out it’s haunted.",
   "He gives other people’s stories a place too. He co-hosts Arcane Carolinas, a podcast about the myths and legends of the region, and he’s a trustee of the North Carolina Writers’ Network.",
   "There are a lot of queer kids in small Southern towns who never saw themselves in a book about the future. Williams has been writing those books for years.",
  ],
  cover='fall.jpg', cover_alt="Cover of A Fall in Autumn, with the Manly Wade Wellman Award seal", credit="Photo and book covers from Michael G. Williams’s website.",
  note='A Fall in Autumn is the first book of a series, and it works on its own. His website has his monthly email and his podcast.',
  go=[('Get A Fall in Autumn', 'https://falstaffbooks.com/catalog/a-fall-in-autumn/'), ('Get his monthly email', 'https://michaelgwilliamsbooks.com')],
  ask=('You’re a broke detective, and a stranger offers you one more job. Do you take it?', [('Take the job', 'Then you’d fit right in with Valerius Bakhoum, the worn-out private eye in A Fall in Autumn.'), ('Walk away', 'Probably wise. Valerius Bakhoum, the private eye in A Fall in Autumn, is broke and worn out when that stranger shows up.')])),
]
DATE, ISO = 'December 25, 2026', '2026-12-25'
def build(d):
    u = f"https://marvynmylk.com/friends/{d['f']}.html"
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'Article', 'headline': d['title'], 'description': d['desc'], 'datePublished': ISO, 'url': u,
                     'image': f"https://marvynmylk.com/friends/img/{d['f']}-cover.jpg", 'about': {'@type': 'Person', 'name': d['who']}, 'author': {'@type': 'Person', 'name': 'Marvyn Mylk', 'url': 'https://marvynmylk.com/about/'}}, ensure_ascii=False)
    draft = '' if d['live'] else f"<p class=\"draft\">Draft for {e(d['first'])} to look over. It isn’t listed on my site or in search.</p>\n"
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(d['title'])}</title>
<meta name="description" content="{e(d['desc'])}">
<link rel="canonical" href="{u}">
<meta name="robots" content="{'index,follow,max-image-preview:large' if d['live'] else 'noindex,nofollow'}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{u}">
<meta property="og:title" content="{e(d['title'])}">
<meta property="og:description" content="{e(d['desc'])}">
<meta property="og:image" content="https://marvynmylk.com/friends/img/{d['f']}-cover.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<script type="application/ld+json">{ld}</script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=Karla:wght@400;700&display=swap">
<link rel="stylesheet" href="article.css">
</head>
<body>
{draft}<header><a href="../"><img src="img/wordmark.svg" alt="Marvyn Mylk" width="150" height="23"></a></header>
<main>
<article>
<img class="cover" src="img/{d['f']}-cover.jpg" width="1200" height="630" alt="{e(d['who'])} beside {e(d['cover_alt'][0].lower()+d['cover_alt'][1:])}">
<h1>{e(d['title'])}</h1>
<p class="by">By <a href="../about/">Marvyn Mylk</a><br>{DATE}</p>
{chr(10).join(p if p.startswith(('<figure', '<blockquote')) else f'<p>{p}</p>' for p in d['body'])}
<section class="ask"><h2>{e(d['ask'][0])}</h2><div>{''.join(f'<button type="button" data-a="{e(a)}">{e(b)}</button>' for b, a in d['ask'][1])}</div><p role="status"></p></section>
<section class="where">{IMG(d['cover'], d['cover_alt'])}<div><h2>Where to find {e(d['who'])}</h2>
<p>{e(d['note'])}</p></div>
<div class="go">{''.join(f'<a href="{u2}">{e(t)}</a>' for t, u2 in d['go'])}<button type="button" class="share" data-u="{u}" data-t="{e(d['title'])}">Send this to a friend who’d like it</button></div></section>
<a class="mine" href="../the-monster-on-tv/"><img src="img/monster.jpg" width="{size('monster.jpg')}" alt="Cover of The Monster on TV by Marvyn Mylk" loading="lazy"><span><b>I wrote a book too.</b> The Monster on TV puts eight players on a flying saucer, and America votes on who stays. It comes out March 9, 2027. <u>See what it’s about</u></span></a>
<p class="credit">{e(d['credit'])}</p>
</article>
</main>
<script>
document.querySelectorAll('.ask button').forEach(function(b){{b.onclick=function(){{document.querySelectorAll('.ask button').forEach(function(x){{x.setAttribute('aria-pressed',x===b)}});document.querySelector('.ask p').textContent=b.dataset.a}}}});
var s=document.querySelector('.share');s.onclick=async function(){{
if(navigator.share){{try{{await navigator.share({{title:s.dataset.t,url:s.dataset.u}});return}}catch(x){{if(x.name==='AbortError')return}}}}
try{{await navigator.clipboard.writeText(s.dataset.u);s.textContent='Link copied. Now paste it to them.'}}catch(x){{s.textContent=s.dataset.u.replace('https://','')}}}};
</script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
"""
if __name__ == '__main__':
    os.makedirs(R + '/friends', exist_ok=True)
    for d in PAGES: open(f"{R}/friends/{d['f']}.html", 'w').write(build(d)); print('friends/' + d['f'] + '.html')
