"""The four simulator pages: the hub (all three games) and one page each for Big Brother, Survivor and The Traitors.
The hub, articles/reality-show-simulator.html, holds the styles and the page frame; the other three are copied from it.
The season itself is in articles/sim/: season.js (house and island), traitors.js, icons.js (the icons people swipe through), sim.js (buttons, charts, pictures).
season.js must never change what an old link plays: shared links hold only the names and a seed.
Edit PAGES, then: python3 tools/simpages.py && node tools/simtest.js, then more.py and page_end.py on each page.
The chart numbers come from tools/simtest.js (10,000 seasons each). Fan pages: never use a show's logo, photos or lines from an episode."""
import os, re, json, html, hashlib
from simart import ART
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); A = R + '/articles/'; e = html.escape
HUB = 'reality-show-simulator.html'
V = hashlib.md5(b''.join(open(A+'sim/'+f, 'rb').read() for f in ('season.js', 'traitors.js', 'icons.js', 'sim.js'))).hexdigest()[:8]
REPLAY = ('Can I replay a season or send it to someone?', 'Yes. The link holds the cast and the season, so anyone who opens it sees the exact same episodes and the same winner.')
PRIV = ('Are the names I type sent anywhere?', 'No. The season runs in your browser. The names and icons are only in the link, and the link only goes where you send it. Your own phone or computer remembers the icon you gave each name, so you don\'t have to pick it again.')
ICONS = ('Can I change the pictures of the people?', 'Yes. After you pick a cast, tap a person and swipe through the icons: people, characters, animals and things. People can have any skin and hair color. The icons stay with them all season, and anyone you send the season to sees them too.')
FORUM = ('Can I use the results in a fan season or a forum game?', "Yes, for anything. Copy the results for Reddit and you get a table that's ready to paste.")
JURY = [('They talk', "Players get close or get on each other's nerves. That changes how they feel, and it sticks."), ('They team up', 'People who like each other start alliances. Allies protect each other, most of the time.')]
PAGES = [
dict(f=HUB, share='share-season-sim.jpg', name='Reality show simulator', h1='Reality show <b>simulator</b>', date='2026-12-24',
  title='Reality show simulator: Big Brother, Survivor and Traitors, free',
  desc='Free reality show simulator. Type in 6 to 20 names, pick a Big Brother, Survivor or Traitors style game, and watch a full season until somebody wins. Fan-made, no sign-up.',
  og='Type in your own cast. Watch a full season until somebody wins.',
  lede="Pick a game and a cast, then watch a whole season until somebody wins. It's free, fan-made and not connected to any of the shows.",
  cfg=dict(name='Reality show simulator', short='simulator'), css='',
  sh='What decides who wins', sp="Nobody's picked ahead of time. Every player has skills you can't see, like strength, charm and slyness. They also walk in with a first impression of everybody else.",
  steps=JURY+[('They compete', 'Skill helps, but a weaker player can have a great day.'), ('They vote', "Everybody votes for the person they'd miss the least. The fewer people left, the more they worry about whoever keeps winning."), ('They remember', "If your own ally votes you out, you'll be thinking about it on the jury.")],
  kith='Good casts to try', kit=[('Your group chat', 'Send the link before you tell them who won.'), ('The office', "Everybody already knows who'd win. Check."), ('One book', 'Put a whole novel in there and see who the author got wrong.'), ('All winners', 'Fill it with winners from your favorite show.'), ('All villains', 'Nobody has a good time.'), ('Your D&D party', 'Add the shopkeeper. The shopkeeper does well.')],
  faq=[('Is this a Big Brother, Survivor or Traitors simulator?', "All three. Big Brother style has one person in power and two people in danger while the rest vote. Survivor style has teams, a merge, immunity and a hidden idol. Traitors style has secret Traitors, murders and a round table. It's a fan page and it isn't connected to any of the shows."),
       ('Is the winner random?', 'Partly. Each player gets hidden skills and opinions of everybody else. Then friendships, fights, alliances and competitions change them. Luck decides close calls. At the end you can run the same cast 1,000 times to see who usually wins.'),
       ICONS, REPLAY, ('How many people can I put in?', 'Six to twenty. Twelve to sixteen gives you the longest stretch where alliances matter.'), PRIV, FORUM],
  fine='A fan-made simulator. Not connected to Big Brother, Survivor, The Traitors or any network that airs them. The drama is made up, so go easy if you use real people.'),

dict(f='big-brother-simulator.html', share='share-sim-big-brother.jpg', name='Big Brother simulator', h1='Big Brother <b>simulator</b>', date='2026-12-31', card='Somebody’s bed is already empty.',
  title='Big Brother simulator: free, with your own cast',
  desc='Free Big Brother simulator. Type in 6 to 20 houseguests and watch a full season: Head of Household, nominations, the veto, evictions and a jury vote. Fan-made, no sign-up.',
  og='Put your own cast in the house. See who the jury picks.',
  lede="Put 6 to 20 people in the house and watch the whole season, from move-in day to the jury vote. It's free and fan-made.",
  cfg=dict(f='house', lock=1, hoh=1, name='Big Brother simulator', short='bigbrother', casts=[
    ['Bad roommates', 'Goldilocks, The Big Bad Wolf, Mr. Hyde, Heathcliff, Miss Havisham, Scrooge, The Mad Hatter, The Queen of Hearts, Dracula, Humpty Dumpty, The Phantom, Tom Sawyer'],
    ['Famous villains', 'Dracula, Captain Hook, Medusa, The Queen of Hearts, Mr. Hyde, Lady Macbeth, Long John Silver, The Big Bad Wolf, Professor Moriarty, Scrooge, Captain Ahab, The Evil Stepmother'],
    ['Old book legends', 'Dracula, Elizabeth Bennet, Sherlock Holmes, Medusa, Jay Gatsby, Lady Macbeth, Robin Hood, Captain Ahab, Cleopatra, Scrooge, Dorothy Gale, The Creature']]),
  css='#sim{background:radial-gradient(110% 80% at 50% 0,#1f4a8f 0,#1a2a5a 55%,#141a35 100%);border-color:rgba(127,176,255,.4)}h1 b{background:linear-gradient(90deg,#7fb0ff,#c9a7e8 60%,#f3b37a);-webkit-background-clip:text;background-clip:text}',
  sh='How a week works', sp="It's the week you know from the show, with two people on the block.",
  steps=[('Head of Household', "Somebody wins a competition and gets the power. Last week's winner has to sit out."), ('Nominations', "They put up two people. It's usually somebody they don't like, or somebody who keeps winning."), ('The veto', 'Six people play for it. The winner can pull a friend off the block, and then somebody else goes up.'), ('The vote', 'Everybody else votes. If it ties, the Head of Household decides.'), ('The jury', "The last people out pick the winner. They remember who voted for them.")],
  chart=dict(h='Do you need to win competitions?', p='In this simulator, yes. I ran 10,000 seasons with 12 people. The bars show how many competitions the winner had won.', rows='HOUSE', after='Sitting quietly gets you far. It almost never gets you the money.'),
  kith='Houses to try', kit=[('Your group chat', 'Send the link before you tell them who won.'), ('The whole family', 'Do it before Thanksgiving, not during.'), ('The office', "Everybody already knows who'd win. Check."), ('All winners', 'Sixteen people who all think they run the house.'), ('A season that broke your heart', 'Put the same cast back in and fix it.'), ('Your exes', 'I said what I said.')],
  faq=[('How do I use the Big Brother simulator?', 'Type 6 to 20 names with commas between them and tap Start the season. Each tap plays one episode, or you can skip to the end. At the end you get the full voting chart.'),
       ('Does it follow the real rules?', "It follows the classic week: Head of Household, two nominations, a veto, a live vote and a jury at the end. It skips the have-nots and the newer twists. You can turn on a double eviction and a player coming back."),
       ('Is the winner random?', 'Partly. Each houseguest gets hidden skills and opinions of everybody else, and those change as the season goes. Luck decides close calls. You can run the same cast 1,000 times to see who usually wins.'),
       ICONS, REPLAY, PRIV, FORUM],
  fine='A fan-made simulator. Not connected to Big Brother, CBS or anybody who makes the show. The drama is made up, so go easy if you use real people.'),

dict(f='survivor-simulator.html', share='share-sim-survivor.jpg', name='Survivor simulator', h1='Survivor <b>simulator</b>', date='2026-12-31', card='One of these torches just went out.',
  title='Survivor simulator: free, with your own cast',
  desc='Free Survivor simulator. Type in 6 to 20 castaways and watch a full season: two tribes, a merge, immunity, a hidden idol, tribal councils and a final jury vote. Fan-made, no sign-up.',
  og='Put your own cast on the island. See who gets voted out.',
  lede="Put 6 to 20 people on an island and watch the whole season, from two teams to one winner. It's free and fan-made.",
  cfg=dict(f='island', lock=1, name='Survivor simulator', short='survivor', casts=[
    ['Shipwrecked', 'Robinson Crusoe, Friday, Long John Silver, Captain Ahab, Ishmael, Gulliver, Captain Nemo, Prospero, Ariel, Odysseus, Sinbad, Jim Hawkins'],
    ['Heroes and villains', 'Robin Hood, Joan of Arc, Sherlock Holmes, Elizabeth Bennet, Zorro, Dorothy Gale, Dracula, Lady Macbeth, Captain Hook, Medusa, Professor Moriarty, The Evil Stepmother'],
    ['Fairy tale people', 'Cinderella, Pinocchio, Goldilocks, Snow White, Rapunzel, Hansel, Gretel, Jack, Red Riding Hood, The Frog Prince, Rumpelstiltskin, Humpty Dumpty']]),
  css='#sim{background:radial-gradient(110% 80% at 50% 0,#1d6a5c 0,#1a3f42 55%,#141f2b 100%);border-color:rgba(243,147,74,.45)}h1 b{background:linear-gradient(90deg,#5fd0a8,#f3d27a 55%,#f3934a);-webkit-background-clip:text;background-clip:text}',
  sh='How the season works', sp='Eight or more people start in two teams. Smaller casts skip straight to every player for themselves.',
  steps=[('Two teams', 'The teams compete. The losing team has to vote somebody out.'), ('The merge', "When a little more than half the cast is left, the teams are gone and it's everybody for themselves."), ('Immunity', 'One person wins every round, and nobody can vote for them.'), ('The hidden idol', "Somebody finds it and tells nobody. If they play it, the votes against them don't count."), ('The jury', 'The last people voted out pick the winner. They remember who wrote their name down.')],
  chart=dict(h='Can you win without winning anything?', p='You can here. I ran 10,000 seasons with 12 people. The bars show how many times the winner had won immunity.', rows='ISLAND', after='If you keep winning immunity, people notice. The day you lose, they vote for you.'),
  kith='Tribes to try', kit=[('Your group chat', "Find out who'd write your name down."), ('Cousins', 'One side of the family against the other.'), ('The office', "HR isn't on the island."), ('All winners', 'Everybody there knows how to do this.'), ('People who hate camping', 'Me. Put me in.'), ('One book', 'Put a whole novel out there and see who makes the merge.')],
  faq=[('How do I use the Survivor simulator?', 'Type 6 to 20 names with commas between them and tap Start the season. Each tap plays one episode, or you can skip to the end. At the end you get a chart of every vote.'),
       ('Does it have a merge and idols?', 'Yes. Casts of eight or more start in two teams and merge when a little more than half are left. There’s one hidden idol, and whoever finds it can play it at a vote.'),
       ('What happens when a vote ties?', 'They vote again, and only the tied people can get votes. If it ties twice, they draw rocks.'),
       ('Is the winner random?', 'Partly. Each castaway gets hidden skills and opinions of everybody else, and those change as the season goes. Luck decides close calls. You can run the same cast 1,000 times to see who usually wins.'),
       ICONS, REPLAY, PRIV, FORUM],
  fine='A fan-made simulator. Not connected to Survivor, CBS or anybody who makes the show. The drama is made up, so go easy if you use real people.'),

dict(f='traitors-simulator.html', share='share-sim-traitors.jpg', name='Traitors simulator', h1='Traitors <b>simulator</b>', date='2026-12-31', card='Two of these people did it. Good luck.',
  title='Traitors simulator: free, with your own cast',
  desc='Free Traitors simulator. Type in 6 to 20 names and watch a full season: secret Traitors, murders at night, missions, shields, round table banishments and a finale. Fan-made, no sign-up.',
  og="Put your own cast in the castle. Find out who's lying.",
  lede="Put 6 to 20 people in a castle. A few of them are secretly Traitors. Watch the whole season and see who takes the money. It's free and fan-made.",
  cfg=dict(f='traitors', lock=1, name='Traitors simulator', short='traitors', casts=[
    ['Famous backstabbers', 'Brutus, Iago, Lady Macbeth, Sherlock Holmes, Dr. Watson, Irene Adler, Professor Moriarty, Father Brown, Arsène Lupin, Auguste Dupin, Dracula, Medusa'],
    ['Fairy tale people', 'Cinderella, Pinocchio, Goldilocks, Snow White, Rapunzel, Hansel, Gretel, Jack, Red Riding Hood, The Frog Prince, Rumpelstiltskin, Humpty Dumpty'],
    ['Old book legends', 'Dracula, Elizabeth Bennet, Sherlock Holmes, Medusa, Jay Gatsby, Lady Macbeth, Robin Hood, Captain Ahab, Cleopatra, Scrooge, Dorothy Gale, The Creature']]),
  css='#sim{background:radial-gradient(110% 80% at 50% 0,#6b1528 0,#3a1226 55%,#1a1020 100%);border-color:rgba(232,93,108,.5)}h1 b{background:linear-gradient(90deg,#ff7a86,#e85d6c 45%,#f3b37a);-webkit-background-clip:text;background-clip:text}',
  sh='How the season works', sp='Casts of six to eight get two Traitors. Bigger casts get three.',
  steps=[('Breakfast', 'Everybody finds out who was murdered in the night. The empty chair tells them.'), ('The mission', 'They work together to put money in the pot. Sometimes somebody comes back with a shield, and a shield stops one murder.'), ('The round table', 'They argue about who’s lying, then vote somebody out. That person says what they really were.'), ('The tower', 'The Traitors choose who to murder. If there’s only one Traitor left, they can ask somebody to join them.'), ('The last fire', 'The people left can stop or banish again. If any Traitor is still there when they stop, the Traitors take all the money.')],
  chart=dict(h='How often do the Traitors win?', p='About half the time here. I ran 10,000 seasons for each size of cast. The bars show how often the Traitors got away with it.', rows='TRAITORS', after='The real problem is getting people to agree. One person usually knows, and nobody listens to them.'),
  kith='Castles to try', kit=[('Your group chat', 'You already know who the liar is.'), ('Book club', "Somebody didn't read it. Somebody lied about it."), ('The new season', 'Put the new cast in before it airs and see who makes it.'), ('The whole family', 'Turn the reveal off and make everybody guess.'), ('All detectives', 'Eleven people solving it eleven ways.'), ('Your D&D party', 'The rogue is a Faithful. Nobody will believe it.')],
  faq=[('How do I use the Traitors simulator?', "Type 6 to 20 names with commas between them and tap Start the season. Each tap plays one episode, or you can skip to the end. At the end you get everybody's side and every round table vote."),
       ('Can I play without knowing who the Traitors are?', "Yes. Turn off “Tell me who the Traitors are” before you start. You'll find out the same way the players do."),
       ('Can I pick the Traitors?', "No, they're chosen by luck when the season starts. If you run the same cast 1,000 times at the end, the first Traitors stay the same."),
       ('What happens if every Traitor is caught?', 'If there are still more than five people, a letter goes to somebody’s room and the game gets a new Traitor. Later than that, the Faithfuls have won and they split the money.'),
       ('When does the new season of The Traitors start?', 'Season 5 of the US show starts January 14, 2027, on Peacock.'),
       ICONS, REPLAY, PRIV, FORUM],
  fine='A fan-made simulator. Not connected to The Traitors, Peacock, NBCUniversal or anybody who makes the show. The drama is made up, so go easy if you use real people.'),
]
# from: node tools/simtest.js 10000
ROWS = json.load(open(R+'/tools/simnumbers.json'))
XCSS = """/*sim*/.ep .secret{color:#ffb3bb;padding-left:12px;border-left:3px solid #e2485a}.ep .champ2{margin:14px 0 4px;padding:12px 14px;border-radius:12px;background:rgba(243,179,122,.2);color:#ffe7cf;font-weight:700}
.wall .tr .fc,.fc.tr{box-shadow:0 0 0 3px #ff5a68}.wall .won.tr .fc{box-shadow:0 0 0 4px #f3b37a,0 0 0 7px #ff5a68}.tb td.tt{color:#ff8a94;font-weight:700}.faces{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.champ .many .fc{width:60px;height:60px;font-size:26px}.tw[hidden]{display:none}@media(min-width:560px){#sim .fm{grid-template-columns:repeat(3,1fr)}}
.shows{display:grid;gap:26px;margin:20px -20px 12px}.shows a{display:block;color:var(--cream);text-decoration:none}.shows svg{display:block;width:100%;height:auto}.shows b{display:block;padding:12px 20px 0;font:800 clamp(38px,10.5vw,56px)/.92 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase}.shows span{display:block;padding:5px 20px 0;font-size:18px;line-height:1.35;color:#e9e0d0}.shows a:hover b{text-decoration:underline;text-decoration-thickness:4px;text-underline-offset:6px}
@media(min-width:680px){.shows{margin:20px 0 12px}.shows svg{border-radius:6px}.shows b,.shows span{padding-left:0;padding-right:0}}
.figs{margin:16px 0 10px;padding:18px 16px 12px;border-radius:18px;background:var(--ink-2);border:1px solid var(--line)}.figs u{background:var(--grad)}.figs .bar:last-child{margin-bottom:4px}.fc{overflow:hidden}.fc svg{display:block;width:100%;height:100%}.gone .fc svg,.fc.gone svg{filter:grayscale(1);opacity:.6}
.wall .pk{display:block;width:100%;padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.pick .pk .fc{width:62px;height:62px;font-size:26px;transition:box-shadow .2s}.pk[aria-expanded=true] .fc{box-shadow:0 0 0 4px #f3b37a}.pk[aria-expanded=true] span{font-weight:700}
.wall .pn{grid-column:1/-1;position:relative;margin:2px -18px 6px;padding:16px 0 12px;background:#130f22;text-align:left}.pn:before{content:"";position:absolute;top:-9px;left:calc(18px + (100% - 36px)*var(--p,.5));border:10px solid transparent;border-top:0;border-bottom-color:#130f22;margin-left:-10px}.wall .pn div{text-align:left}.wall .pn span{display:inline;margin:0}
.pt{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 18px}#sim .pt h3{margin:0;min-width:0;font:800 30px/1 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;overflow-wrap:anywhere}.pt .all{flex:none;min-height:44px;padding:0 4px;border:0;background:none;color:#f3b37a;font:700 16px Karla,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.pn .ttab{margin:8px 18px 8px}.sb{position:relative}.sg{display:grid;grid-template-rows:repeat(2,auto);grid-auto-flow:column;grid-auto-columns:max-content;gap:4px 2px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-left:14px;padding:6px 14px;scrollbar-width:none;overscroll-behavior-x:contain;position:relative}.sg::-webkit-scrollbar{display:none}.sg button{padding:3px;border:0;background:none;border-radius:50%;cursor:pointer;scroll-snap-align:start}.sg .fc{width:68px;height:68px;font-size:30px}.sg button[aria-pressed=true] .fc{box-shadow:0 0 0 4px #f3b37a}
.sb .ar{display:none}@media(hover:hover) and (pointer:fine){.sb .ar{display:block;position:absolute;top:50%;margin-top:-24px;width:38px;height:48px;border:0;border-radius:12px;background:#f3b37a;color:#1b1530;font:700 26px/1 Karla,sans-serif;cursor:pointer}.ar.l{left:4px}.ar.r{right:4px}}
.pn .ty{padding:0 18px;min-height:80px}.pf{display:flex;gap:8px;padding:6px 18px 0}.pf .alt{flex:1}.pf .lnk{flex:0 1 auto}.pk:focus-visible,.sg button:focus-visible,.tray button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.nm b{font-weight:700;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;-webkit-box-decoration-break:clone;box-decoration-break:clone}.nb{white-space:nowrap}.fc.in{display:inline-grid;width:1.6em;height:1.6em;margin:0 .3em 0 0;vertical-align:-.45em;font-size:1em}.fc.in:not(:has(svg)){font-size:.68em;width:2.35em;height:2.35em;vertical-align:-.72em}.tb td.nw{white-space:nowrap}#end .tb:not(.vc) td,#end .tb:not(.vc) th{padding:10px 7px}.vc tr th:first-child{max-width:150px}.odd .bar{grid-template-columns:minmax(0,132px) 1fr 52px}
html.tr-open{overflow:hidden}.tray{position:fixed;inset:auto 0 0 0;width:100%;max-width:520px;margin:0 auto;padding:16px 16px calc(14px + env(safe-area-inset-bottom,0px));border:0;border-radius:24px 24px 0 0;background:#221b33;color:var(--cream);box-shadow:0 -20px 60px #000}.tray::backdrop{background:rgba(8,5,14,.66)}.tray[open]{display:flex;flex-direction:column;height:min(92vh,720px);height:min(92dvh,720px);animation:up .3s both}
.th{display:flex;align-items:center;gap:14px}.th .fc{width:64px;height:64px;margin:0;flex:none;font-size:27px}.th h3{flex:1;min-width:0;margin:0;font:800 32px/1 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;overflow-wrap:anywhere}.th .x{width:44px;height:44px;border:0;border-radius:50%;background:rgba(251,239,216,.1);color:var(--cream);font:400 26px/1 Karla,sans-serif;cursor:pointer}
.ttab{display:grid;grid-template-columns:repeat(4,auto);gap:6px;margin:14px 0 10px}.ttab button{min-height:44px;padding:0 4px;border:0;border-radius:12px;background:rgba(251,239,216,.08);color:var(--cream);font:700 15px Karla,sans-serif;cursor:pointer}.ttab button[aria-pressed=true]{background:#f3b37a;color:#1b1530}
.tg{display:grid;grid-template-columns:repeat(4,1fr);align-content:start;gap:8px 4px;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 0}.tg button{padding:4px;border:0;background:none;cursor:pointer;border-radius:50%;justify-self:center}.tg .fc{width:72px;height:72px;font-size:30px}.tg button[aria-pressed=true] .fc{box-shadow:0 0 0 4px #f3b37a}
.dots{display:flex;align-items:center;gap:2px;min-height:40px}.dots span{width:44px;font-size:15px;color:#d9cfe6}.dots button{width:30px;height:30px;padding:0;border:3px solid #221b33;border-radius:50%;cursor:pointer;box-shadow:0 0 0 1px rgba(251,239,216,.35)}.dots button[aria-pressed=true]{box-shadow:0 0 0 3px #f3b37a}.tf{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:8px}
/*/sim*/"""
def main(p):
    o = ['<article>', f'<h1>{p["h1"]}</h1>', f'<p class="lede">{e(p["lede"],0)}</p>',
     '<section id="sim" aria-label="Season simulator"><div class="pad"><h2>Who\'s on the show?</h2><p>The simulator needs JavaScript turned on.</p></div></section>',
     '<div id="eps"></div><div id="end"></div>', '<p class="cap">Free, no sign-up. Everything runs in your browser.</p>']
    links = lambda ps: '<div class="shows">'+''.join(f'<a href="{q["f"]}">{ART[q["f"]]()}<b>{q["name"]}</b><span>{q["card"]}</span></a>' for q in ps)+'</div>'
    if p['f'] == HUB: o += ['<h2>Just want one show?</h2>', links(PAGES[1:])]
    o += [f'<h2>{p["sh"]}</h2>', f'<p>{e(p["sp"],0)}</p>', '<ol class="steps">'+''.join(f'<li class="rv"><h3>{a}</h3><p>{e(b,0)}</p></li>' for a, b in p['steps'])+'</ol>']
    if 'chart' in p:
        c = p['chart']; rows = ROWS[c['rows']]; mx = max(v for _, v in rows)
        o += [f'<h2>{c["h"]}</h2>', f'<p>{c["p"]}</p>', '<div class="figs">'+''.join(f'<div class="bar"><span>{a}</span><i><u style="width:{max(1,v/mx*100):.1f}%"></u></i><b>{v:.0f}%</b></div>' for a, v in rows)+'</div>', f'<p>{c["after"]}</p>']
    o += [f'<h2>{p["kith"]}</h2>', '<div class="kit">'+''.join(f'<div class="rv"><b>{e(a,0)}</b><p>{e(b,0)}</p></div>' for a, b in p['kit'])+'</div>']
    o += ['<div class="what rv"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV cover" width="92" height="138"><div><h2>What if America voted?</h2><p>That\'s the game in my novel, The Monster on TV: eight players on a flying saucer in orbit, and every round America votes on who stays.</p><a class="go" href="../the-monster-on-tv/">See The Monster on TV →</a></div></div>']
    if p['f'] != HUB: o += ['<h2>Try another show</h2>', links([q for q in PAGES[1:] if q is not p])]
    o += ['<h2>Questions people ask</h2><div class="faq">'+''.join(f'<details><summary>{e(q,0)}</summary><p>{e(a,0)}</p></details>' for q, a in p['faq'])+'</div>']
    return '\n'.join(o)+'\n'
def ld(p, url):
    img = 'https://marvynmylk.com/images/'+p['share']
    a = {"@context": "https://schema.org", "@type": "WebApplication", "name": p['name'], "applicationCategory": "EntertainmentApplication", "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "url": url, "description": p['desc'], "datePublished": p['date'], "dateModified": "2027-01-01", "image": img, "author": {"@type": "Person", "name": "Marvyn Mylk", "url": "https://marvynmylk.com/about/"}, "mainEntityOfPage": url}
    b = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": t}} for q, t in p['faq']]}
    return ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in (a, b))
src = open(A+HUB).read()
def sub(pat, new, s, n=1):
    s2, k = re.subn(pat, lambda m: new, s, count=n, flags=re.S); assert k, pat; return s2
for p in PAGES:
    s = src; url = 'https://marvynmylk.com/articles/'+p['f']; at = lambda x: e(x, True).replace('&#x27;', "'")
    s = sub(r'<title>.*?</title>', f'<title>{at(p["title"])} | Marvyn Mylk</title>', s)
    s = sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{at(p["desc"])}">', s)
    s = sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s)
    for k, v in (('og:url', url), ('og:title', p['name']), ('og:description', at(p['og'])), ('og:image', 'https://marvynmylk.com/images/'+p['share'])):
        s = sub(rf'<meta property="{k}" content="[^"]*">', f'<meta property="{k}" content="{v}">', s)
    s = sub(r'(<script type="application/ld\+json">.*?</script>)+', ld(p, url), s)
    s = re.sub(r'\n?/\*sim\*/.*?/\*/sim\*/(/\*own\*/.*?/\*/own\*/)?', '', s, flags=re.S)
    s = sub(r'\n/\*chrome\*/', '\n'+XCSS+'/*own*/'+p['css']+'/*/own*/\n/*chrome*/', s)
    s = sub(r'<article>.*?(?=<!--storymap-->)', main(p), s)
    s = sub(r'name="signup-spot" value="[^"]*"', f'name="signup-spot" value="{p["f"][:-5]}"', s)
    s = sub(r'<div class="fineprint">.*?</div>', f'<div class="fineprint"><p class="fine">{e(p["fine"],0)}</p></div>', s)
    js = f'<!--simjs--><script>window.SIM={json.dumps(p["cfg"], ensure_ascii=False)}</script>'+''.join(f'<script src="sim/{f}.js?v={V}"></script>' for f in ('season', 'traitors', 'icons', 'sim'))+'<!--/simjs-->'
    s = sub(r'<!--simjs-->.*?<!--/simjs-->' if '<!--simjs-->' in s else r'<script>\n\(function\(\)\{\n/\* One full reality show season.*?</script>', js, s)
    open(A+p['f'], 'w').write(s); print(p['f'], len(s))
