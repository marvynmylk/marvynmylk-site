"""Book review pages (books/<slug>.html), built from Marvyn's own written reviews.
Every sentence in TEXT is his (from his Goodreads reviews or his answers), trimmed, never added to.
Run: python3 tools/reviews.py [slug ...]   then python3 tools/rebuild.py
Each page copies the look of books/a-promised-land.html (the hand-made original) and swaps in
the head, top and review. Covers: images/books/<slug>.jpg (296x450). If a real cover isn't there,
a plain title card is drawn in its place (tools/review_thumb.py card()); swap in the real cover
later and re-run tools/review_thumb.py for the link picture.

Lines in TEXT: '<color>|text' is a paragraph, 'PULL <color>|text' is a big pull quote
(<b> in it gets the gradient), <mark> highlights a phrase. Colors: g joy, p warm, r anger,
c frustration, y mixed, b sad."""
import os, re, sys, json, html
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COL = {'g': '#4fd089', 'p': '#e8a3c3', 'r': '#ef3b45', 'c': '#f08a8a', 'y': '#e9c46a', 'b': '#7aa7e8'}
PUBLISHED = '2026-12-27'
REAL_COVERS = {'the-housemaid'}   # slugs whose images/books/<slug>.jpg is the real cover, not a title card

BOOKS = [
dict(slug='the-housemaid', title='The Housemaid', author='Freida McFadden', stars=2,
  seo='The Housemaid review: honest, but held back',
  desc="Marvyn Mylk's 2-star review of The Housemaid by Freida McFadden: a slow start, a turning point that grabs you, true-to-life narcissistic abuse, and big moments that happen off the page.",
  og='The Housemaid: it gets the abuse right.',
  when='I finished it <b>Jan 9, 2026</b>',
  yes="You only read a few books a year and want something fast. It gets gaslighting and manipulation right.",
  no="You read a lot. The pacing, characters and craft may feel a bit below average.",
  blurb='My 2-star review.',
  TEXT="""y|At the beginning, this book felt very run-of-the-mill to me. The setup didn't feel particularly fresh and reminded me a bit of Verity by Colleen Hoover.
y|Early on, I wasn't especially engaged and thought this might end up being <mark>a one-star read.</mark>
g|However, there is a turning point that genuinely grabbed my attention and made the story far more compelling. Once that shift happened, the book held my interest much more strongly, even though I still found the writing style somewhat frustrating.
g|The emotional and psychological dynamics became much more interesting and layered.
r|One area where the author truly succeeded was in portraying narcissistic abuse. The depiction of gaslighting, reactive abuse, and manipulation felt <mark>extremely accurate and grounded in reality.</mark>
r|It stirred up a lot of emotion for me and reflected patterns that many people who have experienced similar dynamics will recognize. It's clear the author did her homework in showing how damaging these behaviors can be.
c|That said, the execution held the book back for me. There are several small plot holes that were distracting, and I strongly feel this story could have benefited from more development.
c|Many of the most intense moments, especially near the climax, happen largely off the page. Chapters often begin after key action has already occurred, which weakens the tension and payoff.
PULL c|I wanted to <b>sit inside those moments.</b>
c|I wanted to feel the suspense build and experience the consequences in real time, rather than being told about them afterward.
p|The characters and their backstories also felt somewhat cookie-cutter, more in line with a quickly produced commercial thriller than a deeply developed psychological story.
p|For readers who only read a few books a year, this may be a satisfying and fast-paced read. For heavier readers, the pacing, character depth, and overall craftsmanship may feel a bit below average.
y|My rating shifted while reading. I started out thinking this might be a one-star book, then felt closer to three stars as the story improved, and <mark>ultimately landed at two stars</mark> when considering the full picture.
b|On a personal level, the themes were heavy and emotional. It's heartbreaking to know how many people experience this kind of abuse and are not believed.
b|Watching manipulation and blame-shifting unfold on the page can be deeply triggering, but also validating in its honesty. The book succeeds in provoking strong emotional responses, even if the execution didn't fully deliver for me."""),

dict(slug='red-rising', title='Red Rising', author='Pierce Brown', stars=2,
  seo="Red Rising review: five stars, then lost",
  desc="Marvyn Mylk's 2-star review of Red Rising by Pierce Brown: a first 20 percent good enough for five stars, then a whole franchise crammed into one novel.",
  og='Red Rising: a whole franchise in one book.',
  when='I stopped around halfway, <b>Jan 2026</b><br>Kindle first, then the paperback',
  yes="You love a huge sci-fi world. The first 20 percent is so good I was ready to give it five stars.",
  no="You get lost when lots of new names and ideas come fast. Around halfway I was reading chapter summaries.",
  blurb='My 2-star review.',
  TEXT="""g|I really loved Red Rising when I first started reading it on Kindle on my phone.
PULL g|I loved it so much that I went to Barnes & Noble <b>to buy the paperback so I could keep reading.</b>
g|At first, I was completely hooked. It was captivating, intense, and <mark>I was fully invested.</mark>
c|But the book expanded far faster than I could keep up with as a reader. It felt like <mark>an entire franchise crammed into a single novel.</mark>
c|There were so many new names, characters, and concepts introduced so quickly that I started getting really lost.
y|This is technically a DNF for me. Around the halfway point I had to start reading chapter summaries just to understand what was happening.
y|I'd read one chapter, then read a summary for the next, going back and forth, until eventually <mark>I was mostly just reading summaries.</mark> Even then, I still struggled to fully grasp everything.
p|Maybe this just isn't the type of sci-fi I usually read, because the first quarter of the book, probably the first 20 percent, is so good. I was ready to give it five stars early on.
b|But as I kept going, it slowly lost me more and more, until I completely disconnected from it. I ultimately landed at two stars.
g|That said, if this ever comes out as a movie or series, <mark>I'd absolutely watch it.</mark> The story itself is compelling, but the writing style past that initial stretch just kept pushing me further away instead of pulling me in."""),

dict(slug='fairy-tale', title='Fairy Tale', author='Stephen King', stars=4,
  seo="Fairy Tale review: my first Stephen King novel",
  desc="Marvyn Mylk's 4-star review of Fairy Tale by Stephen King: a strong first third, side quests of side quests, and an ending that landed.",
  og='Fairy Tale: Harry Potter-level potential.',
  when='I finished it <b>Dec 12, 2025</b>',
  yes="You want a big, imaginative story with an ending that lands. It's a good first Stephen King.",
  no="You want it tight. Some parts didn't need to be included, and it's very dense at times.",
  blurb='My 4-star review.',
  TEXT="""g|I really enjoyed this book, even though it was very dense at times. There's a lot going on here, and some parts didn't need to be included. Still, <mark>I'm really glad I read it.</mark>
p|This was actually my first Stephen King fiction novel. I've read On Writing, but I'd never fully finished one of his fictional stories before. I'm glad this was my entry point.
g|It's a strong, imaginative story, even when it starts to wander a bit.
g|The first third of the book is easily the strongest for me. That section really hooked me, and I loved the main character.
y|As the story went on, there were moments where it felt like we were in <mark>a side quest of a side quest of a side quest.</mark>
y|Those parts didn't ruin the experience, but they did pull me slightly out of the main story, like, okay Stephen, we get it, you have ideas.
g|What really worked for me was the message toward the end and how King wrapped everything up. I know he sometimes gets a bad rap for his endings, but this one landed for me. It felt <mark>thoughtful, intentional, and satisfying.</mark>
p|Visually, this book is fantastic. The images were so clear in my head that I could easily see this as a TV series or a multi-season adaptation.
p|There's enough here that it could have been several books.
PULL p|With a little trimming and tightening, this world had <b>Harry Potter-level potential.</b>
g|I don't think I'll reread this one, but I'm glad I experienced it. It also made me want to read more Stephen King.
y|It's probably a little odd that my first King fiction wasn't straight horror, but now I'm excited to see what else he has to offer."""),

dict(slug='the-grownup', title='The Grownup', author='Gillian Flynn', stars=3,
  seo="The Grownup review: read it, don't listen to it",
  desc="Marvyn Mylk's 3-star review of The Grownup by Gillian Flynn: stronger writing than Freida McFadden, and truly the worst audiobook he's ever listened to.",
  og="The Grownup: read it, don't listen to it.",
  when='I finished it <b>Jan 29, 2026</b><br>on audiobook',
  yes="You want a short Gillian Flynn story. The writing is stronger than Freida McFadden.",
  no="You were going to get the audiobook. Truly the worst one I've ever listened to.",
  blurb='My 3-star review.',
  TEXT="""g|The writing itself was stronger than Freida McFadden.
p|I've never read Flynn before, but I've seen Gone Girl and Sharp Objects, both of which I really liked. That alone makes me interested in reading more of her work.
y|I do wish she'd release something new, though. This story was fine, but <mark>it left me wanting more.</mark>
r|That said, the audiobook production was absolutely horrible. <mark>Truly the worst audiobook I've ever listened to.</mark>
r|There were pronunciation issues, and when the narrator messed up, you could clearly hear her stop and fix it. None of it felt edited properly.
r|You could hear every breath, pause, and random sound in a way that audiobooks usually smooth out. It felt like a school project.
y|At one point, I swear the narrator even broke from the story and said something like, "Oh my God, this is so me." It might have technically been part of the text, but the fact that I wasn't sure says everything about how messy the production was. 🤣
g|By about the halfway point, the story itself became enjoyable enough that the terrible audiobook started to <mark>almost amuse me instead of annoy me.</mark>
g|So overall, I liked the story, but the audiobook seriously did it no favors.
PULL g|I'd absolutely <b>read more Gillian Flynn.</b>
g|I just would not listen to this one again."""),

dict(slug='the-signal', title='The Signal', author='Eric Buchman', stars=5,
  seo="The Signal review: Paget Brewster is perfect",
  desc="Marvyn Mylk's 5-star review of The Signal, the Audible audiobook led by Paget Brewster: top-tier production, a captivating alien story, and an ending that surprised him.",
  og='The Signal: one of the best audiobooks I\u2019ve heard.',
  when='I finished it <b>Dec 20, 2025</b><br>on Audible',
  yes="You like alien stories and great voice acting. Paget Brewster leads it, and the production is top-tier.",
  no="You want a long series to sink into. It ends, and there's no sequel.",
  blurb='My 5-star review.',
  TEXT="""g|I really loved this audiobook, and a huge part of that comes down to the cast.
g|The voice acting is excellent, especially the lead performance by Paget Brewster as Dr. Veronica. She brings that same <mark>calm, intelligent, take-charge presence</mark> she's known for on Criminal Minds, and it works perfectly for this role.
g|Her voice immediately grounded the story and made it easy to trust the character.
p|It also made the experience even better knowing Paget Brewster is a longtime LGBTQ+ advocate who has been recognized by the Human Rights Campaign. That added an extra layer of appreciation for me and made hearing her lead this story feel especially meaningful.
g|The production quality is top-tier.
PULL g|This is easily <b>one of the better audiobooks I've listened to.</b>
g|Everything feels polished and intentional, from the pacing to the sound design, and it kept me fully engaged throughout.
p|The writing itself was captivating. I was pulled in and kept wanting more.
y|The ending surprised me in a good way. It went in a different direction than I expected, which made it feel fresh, <mark>especially for an alien-focused story.</mark>
b|That said, I'm a little sad it's over. If the ending had gone another way, there would have been so much room for a sequel or a deeper world to explore, and I would have loved to spend more time there.
g|Still, this was a strong, satisfying listen, and one I'm really glad I picked up."""),

dict(slug='the-coming-storm', title='The Coming Storm', author='Michael Lewis', stars=4, pol=1,
  seo="The Coming Storm review: weather should be free",
  desc="Marvyn Mylk's 4-star review of The Coming Storm by Michael Lewis: how forecasting really works, and how life-saving weather information got harder to reach.",
  og='The Coming Storm: weather warnings should be free.',
  when='I finished it <b>Nov 28, 2025</b><br>on audiobook',
  yes="You want to learn how weather, radar and forecasting really work, and why it matters.",
  no="You don't want to get angry. It made me angry in a way that feels necessary.",
  blurb='My 4-star review.',
  TEXT="""g|I really loved this audiobook, even though "loved" might not be the right word, because it also made me <mark>angry in a way that feels necessary.</mark>
p|It's fascinating, deeply educational, and heartbreaking.
g|I learned so much about weather, radar, how forecasting actually works, and why it matters.
r|More importantly, I learned how access to life saving weather information has been intentionally made more difficult for the average person.
r|Billionaires and Republicans in Congress helped shape a system where critical government weather data is harder to access, pushing people toward paid subscriptions like AccuWeather.
r|It's designed so that out of convenience, people pay a small fee that turns into <mark>billions of dollars for someone else.</mark>
b|The most disturbing part is the human cost. The book talks about people who receive warnings about dangerous storms and people who don't, simply because they can't afford or aren't paying for a subscription.
b|There are stories of people who had weather apps but didn't get alerts because they weren't premium users, while severe weather was literally approaching their homes. That is tragic.
PULL b|Access to weather and safety information should be <b>free and available at all times.</b>
c|What makes this even more upsetting is that this book came out in 2018, and things have only gotten worse since then. Government funding for weather and climate research has been slashed, even as our climate becomes more unstable.
c|As the planet warms and heat gets trapped in the atmosphere, the risks increase. The changes may not feel dramatic day to day, but they will be <mark>incredibly disruptive to our lives sooner than we think.</mark>
r|Reading this now, in a political environment where there is open hostility toward science, climate protection, and public good, makes it all feel even heavier.
r|It's infuriating to see greed and capitalism get in the way of something as basic as keeping people safe."""),

dict(slug='the-greatest-minds-and-ideas-of-all-time', title='The Greatest Minds and Ideas of All Time', short='The Greatest Minds and Ideas', author='Will Durant', stars=5,
  seo="The Greatest Minds and Ideas of All Time review",
  desc="Marvyn Mylk's 5-star review of The Greatest Minds and Ideas of All Time by Will Durant: a lifetime of history and philosophy in one big-picture look at where we're going.",
  og='Will Durant: not all stars shine at the same time.',
  when='I finished it <b>Dec 19, 2025</b><br>on audiobook',
  yes="You like big-picture history and philosophy that leaves you thinking long after.",
  no="You want something fast or flashy. It isn't.",
  blurb='My 5-star review.',
  TEXT="""g|What an incredible book. I listened to this as an audiobook and found it fascinating.
p|Will Durant spends a lifetime studying history, philosophy, and human behavior, then pulls it all together into <mark>a big-picture reflection</mark> on where humanity has been and where it might be going.
y|What stuck with me most was his take on education. He points out that widespread access to education is actually very new in human history, basically still in its infancy.
y|Because of that it hasn't yet proven it can withstand <mark>ignorance, dogma, and mob thinking.</mark> That idea feels especially relevant now.
g|At the same time, he's hopeful. He believes great thinkers will always emerge again.
PULL g|Not all stars shine <b>at the same time,</b> and I thought that was beautiful.
b|He also connects education, technology, and philanthropy in a way that feels both hopeful and sobering. When he wrote this, a huge amount of wealth was tied to philanthropy. Reading that today really made me pause.
p|This isn't a fast or flashy book, but it's <mark>thoughtful and quietly powerful.</mark> It left me thinking long after I finished, which is always the mark of a good read for me."""),

dict(slug='mindfulness-in-plain-english', title='Mindfulness in Plain English', author='Bhante Henepola Gunaratana', stars=5,
  seo="Mindfulness in Plain English review: one of my best",
  desc="Marvyn Mylk's 5-star review of Mindfulness in Plain English by Bhante Gunaratana: peace you can feel in your body, and a book he thinks should be required reading.",
  og='Mindfulness in Plain English: required reading.',
  when='I finished it <b>Jan 17, 2026</b>',
  yes="You want to understand what being mindful actually means, and feel it, not just read about it.",
  no="You only want meditation steps. It teaches you how to understand yourself, too.",
  blurb='My 5-star review.',
  TEXT="""g|Mindfulness in Plain English is <mark>one of the best books I've ever read.</mark>
p|It's deeply spiritual in a way that brings real peace and calm into your body, not in an abstract way, but in a way you can actually feel.
g|I truly understand what it means to be mindful now, and I'm already seeing changes in my life because of this book.
y|I can't encourage it enough, and I can't express how important I think this book is.
PULL y|This, along with emotional intelligence, should be <b>required reading in schools.</b>
p|It doesn't just teach you how to meditate, it teaches you how to understand yourself.
p|It helps you observe your own mind <mark>from a place of peace instead of confusion,</mark> and it gives you permission to examine your feelings and where they come from without judgment.
g|This is an incredible and beautiful book. I hope to read more by this author, because this one truly stayed with me."""),
]

def body(text):
    out = []
    for line in text.strip().splitlines():
        k, t = line.split('|', 1)
        if k.startswith('PULL'):
            out.append(f'<figure class="pull" data-c="{COL[k.split()[1]]}">{t}</figure>')
        else:
            out.append(f'<p data-c="{COL[k]}">{t}</p>')
    return '\n'.join(out)

def page(b):
    s = open(os.path.join(R, 'books/a-promised-land.html')).read()
    url = f"https://marvynmylk.com/books/{b['slug']}.html"
    e = html.escape
    head = f'''<title>{e(b['seo'])} | Marvyn Mylk</title>
<meta name="description" content="{e(b['desc'])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="review">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(b['og'])}">
<meta property="og:description" content="My {b['stars']}-star review of {e(b['title'])}.">
<meta property="og:image" content="https://marvynmylk.com/images/share-review-{b['slug']}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
'''
    s = s[:s.find('<title>')] + head + s[s.find('<link rel="icon"'):]
    first = re.sub(r'<[^>]+>', '', [l for l in b['TEXT'].splitlines() if l.startswith(('g|','p|','y|','r|','c|','b|'))][0].split('|',1)[1])
    ld = {"@context": "https://schema.org", "@type": "Review", "name": f"{b['title']} review",
          "reviewRating": {"@type": "Rating", "ratingValue": b['stars'], "bestRating": 5},
          "author": {"@type": "Person", "name": "Marvyn Mylk", "url": "https://marvynmylk.com/"},
          "datePublished": PUBLISHED,
          "itemReviewed": {"@type": "Book", "name": b['title'], "author": {"@type": "Person", "name": b['author']}},
          "reviewBody": first}
    s = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>', s, count=1, flags=re.S)
    real = b['slug'] in REAL_COVERS
    alt = f"Cover of {b['title']} by {b['author']}" if real else f"{b['title']} by {b['author']}"
    st = '★' * b['stars'] + (f'<span class="off">{"★" * (5 - b["stars"])}</span>' if b['stars'] < 5 else '')
    top = f'''<header class="bhero">
<div class="cov"><img src="../images/books/{b['slug']}.jpg" alt="{e(alt)}" width="296" height="450"></div>
<h1>{e(b['title'])}</h1>
<p class="by">by {e(b['author'])}</p>
<div class="stars" aria-label="{b['stars']} out of 5 stars">{st}</div>
<p class="when">{b['when']}</p>
<div class="rs">
<div class="y"><h2>Read it if</h2>{e(b['yes'])}</div>
<div class="n"><h2>Skip it if</h2>{e(b['no'])}</div>
</div>
<a class="start" href="#review">My review<i>↓</i></a>
</header>

<section class="read" id="review">
{body(b['TEXT'])}
</section>

'''
    a = s.find('<header class="bhero">'); z = s.find('<a class="me"')
    s = s[:a] + top + s[z:]
    s = re.sub(r'<div class="fineprint"><p class="fine">.*?</p></div>',
               '<div class="fineprint"><p class="fine">This review is my own opinion. I first posted it on Goodreads.</p></div>', s, flags=re.S)
    if '.stars .off' not in s:
        s = s.replace('.stars{', '.stars .off{opacity:.22}\n.stars{', 1)
    open(os.path.join(R, f"books/{b['slug']}.html"), 'w').write(s)
    return real

if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import review_thumb
    want = set(sys.argv[1:])
    for b in BOOKS:
        if want and b['slug'] not in want: continue
        if not os.path.exists(os.path.join(R, f"images/books/{b['slug']}.jpg")):
            review_thumb.card(b['slug'], b['title'], b['author']); b['card'] = 1
        page(b)
        review_thumb.build(b['slug'], b.get('short', b['title']), b['author'])
