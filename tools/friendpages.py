"""Short news-style articles about other authors (friends/*.html), each shown to that author first.
Until the author says yes, a page has live=False: noindex, a small 'draft' line on top, and it is left out of the
menu, site map and 'Keep going' feed. Once they say yes, set live=True (indexed) and list it like any other article.
Edit PAGES, then run: python3 tools/friendpages.py
Marvyn's brief: read like a news article, lift the author up, nothing that looks designed by a machine. So no drawings,
no gadgets, no cards. Every fact comes from the page it links to. Praise what the author has done, never how a book
reads, unless Marvyn has read it. Photos and covers only if the author sends them."""
import os, html, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape
A = lambda u, t: f'<a href="{u}">{t}</a>'

PAGES = [
 dict(f='lucia-de-la-cal', who='Lucía De La Cal', first='Lucía', live=False,
  title='Lucía De La Cal wrote a reality show where the audience decides who survives',
  desc='Lucía De La Cal is an Argentinian writer of dark science fiction and the author of LIVE, a finished novel about a deadly reality show, and Obedience.',
  body=[
   f"In {A('https://www.royalroad.com/fiction/102580/live', 'LIVE')}, the prison sentence is a TV show. The year is 2035. Contestants have to win over the public on social media, and the ones who can’t have to fight on camera.",
   "The woman at the center of it is Rebecca, a former ballet dancer sentenced for arson. She expected a cell. She wakes up in a glass capsule with cameras in the walls and a cheerful voice welcoming her to the show.",
   f"The author is Lucía De La Cal, an {A('https://luciasdystopia.substack.com/about', 'Argentinian writer')} of dark science fiction. LIVE is {A('https://luciasdystopia.substack.com/p/welcome-to-lucias-substack', 'her first novel in English')}. She didn’t start small. It runs 419 pages, she finished it, and she put the whole thing online for free.",
   "Readers found it. On Royal Road, a site where writers post novels a chapter at a time, LIVE has been viewed more than 43,000 times. It holds a 4.9 out of 5 from the 20 readers who rated it.",
   "“Writing may be a necessity for me, but knowing that someone on the other side is reading makes it all the more worthwhile,” De La Cal tells her subscribers.",
   f"She’s already on to the next one. {A('https://luciasdystopia.substack.com/archive', 'Obedience')} follows a woman named Annie who lives in a society run by an AI and starts to question it. De La Cal has posted seven chapters since late November.",
  ],
  where=[f"Read LIVE from {A('https://luciasdystopia.substack.com/p/live', 'the first chapter')}. It’s free, and it’s for adults, with graphic violence and sexual content.", f"Get new chapters of Obedience by email at {A('https://luciasdystopia.substack.com/', 'Lucía’s Dystopia')}."]),
 dict(f='katie-alyx', who='Katie Alyx', first='Katie', live=False,
  title='Katie Alyx took the reality show house and made it haunted',
  desc='Katie Alyx is a horror and dark romance author. Reality, about six contestants trapped in a mansion full of cameras, is pitched as Big Brother meets Paranormal Activity.',
  body=[
   f"Six contestants. Six weeks. One mansion in the Mojave Desert, with cameras everywhere. In {A('https://katiealyx.com/', 'Reality')}, by Katie Alyx, that’s the setup for a TV show called Shut In.",
   f"Then {A('https://www.bookzio.com/reality/', 'the crew disappears and the exits lock')}.",
   "Alyx pitches the novel as “Big Brother meets Paranormal Activity,” which is about the fastest way to sell a book to a reality TV fan. Each contestant is cast as a type from a horror movie. Sydney Monroe, a former child star whose career fell apart after a drunk driving crash, gets the part of the Final Girl.",
   f"{A('https://katiealyx.com/about', 'Alyx’s own introduction')} is “a horror and dark romance author who believes the scariest monsters are usually human.” A house full of cameras is a good place to test that idea.",
   "Reality is one of several books Alyx has out. The others go from a rock star romance to a mafia story, and House of Straw turns the Three Little Pigs into a dark story about an assassin. That’s a lot of ground for one writer to cover.",
   f"Alyx also makes room for readers behind the scenes. An {A('https://katiealyx.com/arc-team', 'early reader team')} gets new books before they come out, and Alyx tells them up front that a good review isn’t required.",
  ],
  where=[f"Find Reality and the rest of the books at {A('https://katiealyx.com/', 'katiealyx.com')}. They’re for adults, and some are explicit.", "Join the email list there and you get Uncovered, a psychological horror short story, for free."]),
 dict(f='cb-mason', who='CB Mason', first='CB', live=False,
  title='CB Mason is building a dystopian series and bringing other writers with her',
  desc='CB Mason is the Oregon author of the Forged series, young adult dystopian novels that include Shattered and Merged.',
  body=[
   f"CB Mason put out her first novel in April 2025. By the end of 2026 she had a second novel and a companion novella out too, and the last book in the series is {A('https://bycbmason.com', 'planned for 2027')}.",
   f"The {A('https://cbmason.substack.com/p/the-forged-series-table-of-contents', 'Forged series')} is young adult dystopian fiction set in what’s left of the Pacific Northwest. In {A('https://bookshop.org/p/books/shattered-cb-mason/7cf2c278d81e5bc7', 'Shattered')}, the year is 2134. Tessa Wright is 14, and her whole family has just died. She moves to Bannock, a high-tech city where the government promises to keep everybody safe, and her memories start telling her the deaths were no accident.",
   "Mason knows that part of the country. She grew up in Boise, Idaho, and lives near Portland, Oregon. She’s also been a yoga instructor and a chicken farmer.",
   f"Asked {A('https://cbmason.substack.com/p/how-to-answer-the-difficult-questions', 'why she wrote it')}, she kept it short: “Because Tessa’s story deserves to be told.”",
   f"What stands out just as much is how she treats other writers. In 2025, while launching her own first book, Mason {A('https://cbmason.substack.com/p/2025-wrap-up', 'sent her readers 48 newsletters')}. Six of them were reviews of other authors’ books. That’s a lot of room to give other people in the same year you’re selling your own.",
  ],
  where=[f"Start with {A('https://bookshop.org/p/books/shattered-cb-mason/7cf2c278d81e5bc7', 'Shattered')}, then {A('https://bookshop.org/p/books/merged-forged-2-cb-mason/4659cb814216d701', 'Merged')}. Signed copies are at {A('https://bycbmason.com', 'bycbmason.com')}.", f"Subscribers to {A('https://cbmason.substack.com/', 'her newsletter')} get free companion stories."]),
 dict(f='michael-g-williams', who='Michael G. Williams', first='Michael', live=False,
  title='From small-town Appalachia to a flying city: the books of Michael G. Williams',
  desc='Michael G. Williams is a North Carolina author of queer science fiction and horror, including A Fall in Autumn and Children of Solitude, and co-host of the Arcane Carolinas podcast.',
  body=[
   f"Six books were up for the Manly Wade Wellman Award in 2020, which honors science fiction and fantasy novels by North Carolina authors. One was by T. Kingfisher. {A('https://locusmag.com/2020/07/williams-wins-2020-manly-wade-wellman-award', 'The winner')} was A Fall in Autumn, by Michael G. Williams.",
   f"{A('https://falstaffbooks.com/catalog/a-fall-in-autumn/', 'The book')} is a detective story set thousands of years from now in Autumn, the last of the great flying cities. Valerius Bakhoum is a private eye who’s broke and worn out, and a stranger shows up with one more job.",
   f"Valerius is queer, and that’s on purpose. “I want queerness at the heart and in every vein of everything I write,” he told {A('https://horror.org/?p=21362', 'the Horror Writers Association')}.",
   "Williams grew up in Appalachia, in a family that prized storytelling, and he spent hours listening to relatives and neighbors tell theirs. He now lives in Pittsboro, North Carolina, with his husband.",
   f"He went back to the mountains for {A('https://tertulia.com/book/children-of-solitude-michael-g-williams/9798992974829', 'Children of Solitude')}, {A('https://www.writehivecon.org/speaker/michael-g-williams/', 'his thirteenth book')}. It’s a horror novel about a gay man who comes home to western North Carolina to clean out his late mother’s house and finds out it’s haunted.",
   "He gives other people’s stories a place too. He co-hosts Arcane Carolinas, a podcast about the myths and legends of the region, and he’s a trustee of the North Carolina Writers’ Network.",
   "There are a lot of queer kids in small Southern towns who never saw themselves in a book about the future. Williams has been writing those books for years.",
  ],
  where=[f"{A('https://falstaffbooks.com/catalog/a-fall-in-autumn/', 'A Fall in Autumn')} is the first book of a series, and it works on its own.", f"Sign up for his monthly email and find the podcast at {A('https://michaelgwilliamsbooks.com', 'michaelgwilliamsbooks.com')}."]),
]
DATE, ISO = 'December 25, 2026', '2026-12-25'
CSS = """*{box-sizing:border-box}body{margin:0;background:#fff;color:#1a1a1a;font:19px/1.6 Georgia,"Times New Roman",serif}
header{border-bottom:1px solid #1a1a1a;padding:14px 20px}header a{color:#1a1a1a;text-decoration:none;font-weight:700;font-size:20px}
.draft{margin:0;padding:10px 20px;background:#f1f1f1;font:15px/1.4 Arial,Helvetica,sans-serif}
main{max-width:660px;margin:0 auto;padding:30px 20px 60px}h1{margin:0 0 16px;font-size:clamp(31px,8vw,44px);line-height:1.14;font-weight:700;text-wrap:balance}
.by{margin:0 0 26px;font:15.5px/1.5 Arial,Helvetica,sans-serif;color:#555}p{margin:0 0 20px}a{color:#0b4f9e}a:focus-visible{outline:3px solid #0b4f9e;outline-offset:2px}
h2{margin:34px 0 10px;font-size:23px;line-height:1.25}.end{margin-top:34px;padding-top:18px;border-top:1px solid #ccc;font-size:17px;color:#444}"""

def build(d):
    u = f"https://marvynmylk.com/friends/{d['f']}.html"
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'Article', 'headline': d['title'], 'description': d['desc'], 'datePublished': ISO, 'url': u,
                     'about': {'@type': 'Person', 'name': d['who']}, 'author': {'@type': 'Person', 'name': 'Marvyn Mylk', 'url': 'https://marvynmylk.com/about/'}}, ensure_ascii=False)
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
<link rel="icon" href="../images/profile.webp" type="image/webp">
<script type="application/ld+json">{ld}</script>
<style>
{CSS}
</style>
</head>
<body>
{draft}<header><a href="../">Marvyn Mylk</a></header>
<main>
<article>
<h1>{e(d['title'])}</h1>
<p class="by">By <a href="../about/">Marvyn Mylk</a><br>{DATE}</p>
{chr(10).join(f'<p>{p}</p>' for p in d['body'])}
<h2>Where to find {e(d['who'])}</h2>
{chr(10).join(f'<p>{p}</p>' for p in d['where'])}
<p class="end">Marvyn Mylk is an author in North Alabama. His novel <a href="../the-monster-on-tv/">The Monster on TV</a> comes out March 9, 2027.</p>
</article>
</main>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
"""
if __name__ == '__main__':
    os.makedirs(R + '/friends', exist_ok=True)
    for d in PAGES: open(f"{R}/friends/{d['f']}.html", 'w').write(build(d)); print('friends/' + d['f'] + '.html')
