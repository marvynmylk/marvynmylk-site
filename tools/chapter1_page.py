"""Builds the scroll-through Chapter 1 page, books/the-monster-on-tv.html. All the words are here.
Run: python3 tools/chapter1_page.py && python3 tools/page_end.py books/the-monster-on-tv.html
The book's words match the print edition exactly: change them only if the book changes. Each item in ONE and TWO is one
screen; a list inside it is more than one paragraph. The scene numbers in books/chapter1/reader.js count these screens in
order, so if you add or split one, move the numbers there too. The reader's vote is the 'VOTE' item.
Pictures: node tools/chapter1/runbake.js books/chapter1 (add a word, like jonah, to redo one set), then run this."""
import json, os, re, hashlib
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T); D = R + '/books/chapter1/'
ONE = [
 "Reality Check has many twists, but one rule will never change: every round, America votes to save a player. I am up for the first elimination.",
 "Twenty-four hours ago, America started voting on which of us to save: me or my opponent. Whoever they don’t save gets launched out of this spaceship and back down to Earth. The $10 million forever out of reach for whoever loses.",
 "Reality Check films in orbit, inside a ship shaped like the flying saucers from the old movies. The whole thing turns slow as it circles the Earth, and that spin is what keeps everyone’s feet on the floor.",
 "The living room sits toward the back — couches, soft light, like someone dropped a den into space. Past the couches there’s maybe ten feet of open floor, and then a glass wall, and past the glass, nothing. The cold. The dark. The infinite space.",
 "Our evacuation pods hang on the outside of that glass, stuck to the ship like barnacles. That’s where I am. That’s why my feet don’t touch anything.",
 "A thick sheet of glass separates me from space. The six safe cast members are all inside, viewing us through the glass like we’re floating fish in an aquarium.",
 "Those six lucky players don’t have to float in this glass box of “Does America hate me?” Their feet stay on the floor with the spin’s artificial gravity, waiting for the show to begin.",
 "I have already accepted that I will probably go home first. I’m just a Novus girl. And a lot of America doesn’t seem to want my kind to be involved in society at all, much less on their televisions.",
 "My opponent, Kelly, seems to be having the time of her life. She is smiling and drawing attention even as she floats, waiting for the vote results. My stomach, however, demands that I keep my grip on the frame.",
 "While the rest of the cast nervously waits by the couches on the results, Jonah walks over to my evacuation pod. He isn’t on my team, but I notice his handsome blue eyes keep catching a look my way.",
 "Jonah knows that either Kelly or I will be able to walk back onto the ship, but not both of us. But it’s still me he’s standing by in this moment.",
 "“It will be okay,” he mouths to me, nodding just enough for me, but not Kelly, to notice.",
 "I’m sure this is great TV. He’s giving them something like Romeo and Juliet. He should be with her, wanting her to survive this round. Jonah doesn’t care. And I like that.",
 "“Players, the live broadcast has begun,” Autumn, the young production assistant, says over the speaker. “Game faces on.",
 "Remember, this is the first elimination of the game. Anything you say or do could be broadcast live to our millions of viewers. Look alive!”",
 "The lights around the edge of the evacuation pods turn on. It’s bright, like a flash from a camera that won’t go away. I guess that means it’s showtime.",
 "“Good evening, players,” Nete’s calming and steady voice rings out through the speakers. His holograms appear on the screen inside the flying saucer, my box, and Kelly’s.",
 "“It has been an eventful first round of the game. And the eight of you will soon become seven. How are you doing out there, Kelly and Lora?”",
 "“Uhhhh, I’m trying my best, Nete,” I strain out with a shaky voice. I feel the tips of my shoes hit the back of the pod. My legs keep drifting. I feel like a hockey puck on an air hockey table.",
 "“As you know, fans of Reality Check have been voting to decide who will be the first player ever eliminated from this novel game.",
 "Will Lora be the first player to have her game crumble back to Earth? Or will Kelly protect her game no more?",
 "VOTE",
 "“Players, I can go ahead and reveal some interesting news… the vote was close. In fact, the difference between you two was only 14 percentage points.",
 "Out of the millions and millions of public votes, someone pulled in 57% while the other grabbed a noticeable 43%.",
 ["Players, please prepare yourself for evacuation.”", "The lights slowly change to red both inside the flying saucer and inside our boxes."],
 "The cold air rushes into my lungs as I gasp to prepare myself. Here we go. How did America vote?",
]
TWO = [
 "I squint my eyes. I can’t let them see the light from my pupils.",
 ["<i>To hide, no need</i>", "<i>If you just breathe</i>"],
 "I tell myself over and over again while we wait for the results. This trick usually keeps my eyes hidden. I don’t have my pills. I know I packed them, but they somehow, “allegedly,” didn’t make it onto the ship.",
 "I can feel my eyes starting to warm like a freshly lit match behind my eyes. My fear will bubble up and glow Halloween orange in my bioluminescent pupils. I see the camera zooming in.",
 "My biggest nightmare has always been that I’d be some monster on TV. And here I am.",
 "I close my eyes. The more I think about it, the worse it will get. I can’t stand it when people can see it. No. No. Don’t let them see.",
 "Just do it already! I know it’s me! My eyes get warmer. I squeeze as hard as I can.",
 "“The player with the least amount of votes, and the first player eliminated from Reality Check, is…”",
 "The lights linger. The silence is deafening and makes every second feel like an hour.",
 "“Kelly.”",
 "My box shakes. I grind my teeth. Wince.",
 "I open my eyes. Jonah’s bright eyes have a sparkle of happiness in them. His smile is huge, peeking through his thick but groomed beard.",
 "The other two players on his team do not share the same expression. Their jaws are on the floor.",
 "The corners of Kelly’s box are shooting small streams of gas to propel it away from the saucer. She floats to the back of her glass box, her body bouncing off the glass, still floating in space.",
 "I look back at the flying saucer. My team, with Ruby Montgomery standing out front, is cheering and clapping.",
 "“Congratulations, Lora! The public has decided that your stay in Reality Check should continue for another round.”",
 "What did he say? Is this serious? The public, millions and millions of people, decided to keep me over Kelly? The consensus of the cast is not always the same as the outside world.",
 "<i>Oh no. My eyes.</i> My head is getting warmer. I see my floating reflection in the glass. A shallow light flickers from my pupils—a greenish-yellow of excitement and also anxiety.",
 "I slam my eyelids shut and pivot my head away from the camera. I’m alive. I’m still in the game. I’m safe… for now.",
 "The Protector who looks like she’s trying to hide her anger is far more pissed than she was even just a moment ago. Jonah is obviously not upset the way they are, and it’s not lost on her.",
 "When the screen goes back to the game’s logo, she yanks her hand back and slaps Jonah’s arm. Judging by her face, her slap is harder than she meant. He doesn’t even flinch.",
 "“What the hell are you smiling about? She is not on your team,” Trianna quickly says to him. It’s muffled through the glass, but I think that’s what she said.",
 "“What, Tri? I didn’t mean to, okay?” He widens his eyes, shaking his head as he inches toward his team. His shoulders get tighter with every inch he moves toward them.",
 "“This is your team. And Kelly just got eliminated. You need to wipe that smug smile off your face,” Trianna snaps back. Trianna is more of a chameleon than I thought.",
 "Trianna, from the moment I met her, has been a great friend. The words falling out of her mouth now seem like a totally different person. My gut tells me this is the real Trianna.",
 ["“Tri, I am allowed to do whatever I want. We’re on the same team, but I can’t be happy for–”", "The other team member, Howie, scoffs and cuts him off. “I mean, Trianna has a point. Whose team are you on, man? I’d hate to be the next person in that box.”"],
 "Howie points at the area where Kelly’s evacuation pod used to be, then his eyes fall back on Jonah. A threat.",
 "“I’m a Protector just like you guys. What? A man can’t fucking smile?” Jonah shrugs his shoulders.",
 "“Oh, you know I’m playing.” Trianna’s smile is back, like a computer that reconnected to the internet. “We’re all on the same team. And we will be okay.” She nods, patting Jonah on the back.",
 "I watch Ruby cross her arms on the couch. She shakes her head with a quiet laugh. I’m so glad I get to spend more time with her. She is the oldest Novus person I’ve ever encountered in person—she’s only 35 but she has so much to say.",
 "As a Novus woman, she used to be in the army! My dad would make sure I never let myself get too close to them. Somehow, even though I am also a Novus person, any time I saw another Novus person, I would impulsively pull away.",
 "My pod wiggles on a track and starts to rotate around the ship. It passes through an external tunnel and into the ship like a slow-moving theme park ride. As it transitions back through the gravity locks, I let my mind drift.",
 "Novus people were getting more and more coverage in the news before the game started. Nete Charles, the host and creator, was even going on talk shows, mostly to promote this game show. But as he did, more and more ignorant people came foaming at the mouth with more bullshit to say.",
 "It’s politically a hot time in our country. Over half a century ago, our country hit the first domino: The Nightlight Act. Over half a century later and those dominoes are piling up.",
 "I’m scared something will give and all the dominoes will just come crashing down. Because I know a crash is coming.",
 "The question is not if… but when.",
]
# pictures each screen needs, so a phone only fetches what is a few screens away
NEED = {0: 'earth saucer', 1: 'room podback podglass lf lfs kf', 2: 'ruby alan spencer trianna howie jonah', 8: 'lfp jprof lprof lprofs', 11: 'lens blade', 14: 'nete', 17: 'phones0 phones1 phones2', 22: 'lfr lfrs lc lcs'}
NEED2 = {0: 'lcd room podback podglass', 2: 'wall', 4: 'lfr lfrs lf lfs kf', 7: 'ruby jonahsmile triannajaw howiejaw', 9: 'earth kfo rubyclap spencerup alanclap', 13: 'lcg lcgs', 15: 'triannamad triannasmile trianna howie howiepoint jonah jonahshrug', 25: 'rubysit saucer', 28: 'nete domino'}
TWO0 = len(ONE) + 1   # one spare number for the sign-up between the chapters

def check():
    "the words must still be the book's words"
    w = re.sub(r'<[^>]+>', '', ' '.join(' '.join(x) if isinstance(x, list) else x for x in ONE + TWO if x != 'VOTE'))
    h = hashlib.sha256(re.sub(r'\s+', '', w).encode()).hexdigest()[:16]
    want = open(D + 'words.sha').read().strip() if os.path.exists(D + 'words.sha') else h
    if h != want: raise SystemExit('The chapter text changed. If the book really changed, delete books/chapter1/words.sha and run this again.')
    open(D + 'words.sha', 'w').write(h)

def beat(i, x):
    if x == 'VOTE':
        return f'''<section class="b vote" data-t="{i}"><div><h2>Who would you save?</h2><div class="pick" role="group" aria-label="Save Lora or Kelly"><button type="button" data-save="Lora" aria-pressed="false">Save Lora</button><button type="button" data-save="Kelly" aria-pressed="false">Save Kelly</button></div><p id="said" role="status">Pick one. America already has.</p></div></section>'''
    ps = x if isinstance(x, list) else [x]
    c = ' poem' if x == TWO[1] else ' name' if x == TWO[9] else ''
    return f'<section class="b{c}" data-t="{i}"><div>' + ''.join(f'<p>{p}</p>' for p in ps) + '</div></section>'

CSS = open(T + '/chapter1/page.css').read()
def page():
    check()
    m = json.load(open(D + 'pieces.json'))
    have = set(m)
    need = {k: [n for n in v.split() if n in have] for k, v in NEED.items()}
    need.update({TWO0 + k: [n for n in v.split() if n in have] for k, v in NEED2.items()})
    one = '\n'.join(beat(i, x) for i, x in enumerate(ONE)); two = '\n'.join(beat(TWO0 + i, x) for i, x in enumerate(TWO))
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Read Chapter 1 of The Monster on TV, by Marvyn Mylk</title>
<meta name="description" content="Two players float outside a flying saucer while America decides which one to save. Scroll through Chapter 1 of The Monster on TV, a sci-fi thriller out March 9, 2027.">
<link rel="canonical" href="https://marvynmylk.com/books/the-monster-on-tv.html">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#05060f">
<meta name="mm:ending" content="reader">
<meta property="og:type" content="book">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="https://marvynmylk.com/books/the-monster-on-tv.html">
<meta property="og:title" content="Who would you save, Lora or Kelly?">
<meta property="og:description" content="Read Chapter 1 of The Monster on TV. America already voted.">
<meta property="og:image" content="https://marvynmylk.com/images/share-chapter-1.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preload" href="chapter1/eb-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Karla:wght@400;500;700&display=swap" rel="stylesheet">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Book","name":"The Monster on TV","author":{{"@type":"Person","name":"Marvyn Mylk","url":"https://marvynmylk.com/"}},"genre":"Science fiction thriller","datePublished":"2027-03-09","url":"https://marvynmylk.com/books/the-monster-on-tv.html","description":"Eight players. One flying saucer. Ten million dollars. And every round, America votes on who gets to stay."}}</script>
<style>
{CSS}</style>
</head>
<body>
<canvas id="shot" aria-hidden="true"></canvas>
<div id="prog" aria-hidden="true"></div>
<main>
<header id="top"><div>
<h1>The Monster on TV</h1>
<p class="ch">Chapter 1</p>
<a class="go" href="#ch1">Start reading</a>
<button type="button" id="plain" aria-pressed="false">Just the words</button>
</div></header>
<article id="ch1" aria-label="Chapter 1">
{one}
</article>
<section id="gate" aria-labelledby="gate-h"><div class="card">
<h2 id="gate-h">How did America vote?</h2>
<p>Put in your email and Chapter 2 opens right here.</p>
<form class="vgate" name="book-news" method="POST" data-netlify="true" netlify-honeypot="bot-field">
<input type="hidden" name="form-name" value="book-news"><input type="hidden" name="signup-spot" value="monster-chapter-1">
<p hidden><label>Leave this empty <input name="bot-field"></label></p>
<label for="vemail" class="sr">Email address</label>
<input id="vemail" name="email" type="email" placeholder="Your email" required autocomplete="email">
<button type="submit">See how America voted</button>
</form>
<p id="st" role="status"></p>
<p class="small">You’ll also get book news and first word on signed copies. I’ll never sell your email.</p>
</div></section>
<div id="two" hidden>
<h2 class="chap">Chapter 2</h2>
<article aria-label="Chapter 2">
{two}
</article>
<section class="fin"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV by Marvyn Mylk, book cover" width="420" height="670" loading="lazy">
<h2>The game is just getting started.</h2>
<p class="out">The Monster on TV is out March 9, 2027.</p>
<div class="nx"><a href="../the-monster-on-tv/reality-check-game.html">Play Reality Check yourself</a><a href="../the-monster-on-tv/characters.html">Meet the cast</a></div></section>
</div>
<div class="fineprint"><p class="fine">The Monster on TV is a work of fiction.</p></div>
</main>
<script>window.CH1={{dir:"chapter1/",two:{TWO0},m:{json.dumps(m, separators=(',', ':'))},need:{json.dumps(need, separators=(',', ':'))}}};</script>
<script src="chapter1/reader.js"></script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
if __name__ == '__main__':
    open(R + '/books/the-monster-on-tv.html', 'w').write(page()); print('chapter 1 page ok', len(ONE), len(TWO), 'two starts at', TWO0)
