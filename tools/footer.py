import sys
import os
import html
SP=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,SP)
W,H,D=open(SP+'/wordmark_path.txt').read().split(None,2)
def mark(cls='wm'):
    return f'<svg class="{cls}" viewBox="0 0 {W} {H}" role="img" aria-label="Marvyn Mylk"><defs><linearGradient id="wmg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#c9a7e8"/><stop offset=".55" stop-color="#e8a3c3"/><stop offset="1" stop-color="#f3b37a"/></linearGradient></defs><path fill="url(#wmg)" fill-rule="evenodd" d="{D.strip()}"/></svg>'
CSS='''
/*foot*/.sitefoot{margin-top:40px;padding:30px max(20px,env(safe-area-inset-left,0px)) 40px;text-align:center;background:#1f1a2b;border-top:1px solid rgba(251,239,216,.14)}
.sitefoot .wm{display:block;width:min(210px,58vw);height:auto;margin:0 auto 12px;overflow:visible;filter:drop-shadow(0 0 18px rgba(232,163,195,.35))}
.sitefoot .sl{margin:0 auto;max-width:30ch;font:600 17px/1.35 "Fraunces",Georgia,serif;color:#fbefd8}
.sitefoot .sl b{font-weight:600;background:linear-gradient(90deg,#c9a7e8,#e8a3c3 55%,#f3b37a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.sitefoot .vm{display:inline-block;margin-top:18px;font:700 16px Karla,sans-serif;color:#fbefd8;text-decoration:underline;text-decoration-color:#e8a3c3;text-decoration-thickness:2px;text-underline-offset:5px}
.sitefoot small{display:block;margin-top:12px;font:12.5px Karla,sans-serif;color:#7d7489}
.sitefoot details.smw{max-width:600px;margin:16px auto 0}
.sitefoot details.smw summary{list-style:none;cursor:pointer;display:inline-block;font:700 14px Karla,sans-serif;color:#bdb4c7;text-decoration:underline;text-decoration-color:#e8a3c3;text-underline-offset:4px}
.sitefoot details.smw summary::-webkit-details-marker{display:none}
.sitefoot .smap{display:grid;grid-template-columns:1fr 1fr;gap:16px 14px;margin:16px 0 0;padding-top:16px;border-top:1px solid rgba(251,239,216,.1);text-align:left}
.sitefoot .smap h3{margin:0 0 8px;font:600 14px "Fraunces",Georgia,serif;color:#fbefd8}
.sitefoot .smap ul{list-style:none;margin:0;padding:0}
.sitefoot .smap li{margin:0 0 6px}
.sitefoot .smap a{font:500 12.5px/1.35 Karla,sans-serif;color:#bdb4c7;text-decoration:none}
.sitefoot .smap a:hover{color:#e8a3c3}
@media (min-width:700px){.sitefoot .smap{grid-template-columns:repeat(4,1fr)}}
/*/foot*/
'''

MAP=[("County results",[("Jefferson County","jefferson-county/jefferson-county-2026.html"),("Mobile County","mobile-county/mobile-county-2026.html"),("Madison County","madison-county/madison-county-2026.html"),("Baldwin County","baldwin-county/baldwin-county-2026.html"),("Tuscaloosa County","tuscaloosa-county/tuscaloosa-county-2026.html"),("Montgomery County","montgomery-county/montgomery-county-2026.html"),("Shelby County","shelby-county/shelby-county-2026.html"),("Lee County","lee-county/lee-county-2026.html"),("Morgan County","morgan-county/morgan-county-2026.html"),("Calhoun County","calhoun-county/calhoun-county-2026.html")]),("A Better Argument",[("All articles","articles/"),("The Alabama voter report","articles/alabama-voter-report-2026.html"),("Did your county move left?","articles/did-your-county-move-left-alabama-2026.html"),("Auburn voted against Tommy Tuberville","articles/auburn-voted-against-tuberville.html"),("Is Alabama turning blue?","articles/is-alabama-turning-blue.html"),("Holidays when your family votes differently","articles/holidays-family-votes-differently.html"),("Alabama almost elected a Democratic governor","articles/alabama-governor-2026-tuberville-jones-county-results.html"),("Every precinct in Madison County moved left","articles/madison-county-precinct-shifts-2026.html"),("How many Alabamians didn't vote in 2024?","articles/alabama-voters-who-stayed-home-2024.html"),("Madison County's closest polling places","articles/madison-county-closest-polling-places-2026.html"),("501 places decided by 100 votes or fewer","articles/alabama-polling-places-100-votes-or-fewer-2026.html"),("Alabama's closest polling places","articles/alabama-closest-polling-places-2026.html"),("Mobile County's closest polling places","articles/mobile-county-closest-polling-places-2026.html"),("Baldwin County's closest polling places","articles/baldwin-county-closest-polling-places-2026.html"),("Is Huntsville turning blue?","articles/is-huntsville-turning-blue.html"),("Alabama's 5th District, 2026","articles/alabama-5th-congressional-district-2026.html"),("Morgan County: Strong vs. Sneed","articles/morgan-county-dale-strong-andrew-sneed-2026.html"),("Healthcare not tied to your job","articles/universal-healthcare-small-business.html"),("Alabama small businesses and healthcare","articles/alabama-universal-healthcare-small-business.html"),("Small business health insurance options","articles/alabama-small-business-health-insurance-options.html")]),
 ("Explore",[("Explore Alabama politics","explore/"),("How close was your race?","play/how-close-alabama-2026.html"),("Alabama county map","articles/alabama-county-map.html"),("How many Alabama counties have you been to?","articles/alabama-counties-you-have-been-to.html"),("40 Alabama places","articles/alabama-places-you-have-been-to.html"),("Free county vote data","articles/alabama-2026-governor-results-by-county-data.html"),("Who is my state representative?","articles/who-represents-your-alabama-county.html"),("Jones won 6 districts where no Democrat ran","articles/jones-won-no-democrat-ran-alabama-2026.html"),("How to run for office","articles/how-to-run-for-office-in-alabama.html"),("How to vote in Alabama","guides/how-to-vote-in-alabama.html"),("How to get early voting","guides/early-voting-in-alabama.html"),("Want early voting? Do this","guides/want-early-voting-do-this.html"),("Alabama election dates","guides/alabama-election-dates-2027-2028.html"),("House District 10","districts/alabama-house-district-10.html"),("House District 25","districts/alabama-house-district-25.html"),("Senate District 7","districts/alabama-senate-district-7.html"),("House District 8","districts/alabama-house-district-8.html"),("House District 21","districts/alabama-house-district-21.html"),("County Commission District 1","districts/madison-county-commission-district-1.html"),("Madison, town by town","madison-county/madison.html"),("Monrovia, town by town","madison-county/monrovia.html"),("Hampton Cove","madison-county/hampton-cove.html"),("Decatur","morgan-county/decatur.html"),("South Huntsville","madison-county/south-huntsville.html"),("Athens","limestone-county/athens.html"),("Florence","lauderdale-county/florence.html"),("Muscle Shoals","colbert-county/muscle-shoals.html"),("Pelham","shelby-county/pelham.html"),("Gadsden","etowah-county/gadsden.html"),("Jasper","walker-county/jasper.html"),("Hartselle","morgan-county/hartselle.html"),("Guntersville","marshall-county/guntersville.html"),("Scottsboro","jackson-county/scottsboro.html"),("Jackson County","jackson-county/jackson-county-2026.html"),("Limestone County","limestone-county/limestone-county-2026.html"),("Meridianville, town by town","madison-county/meridianville.html")]),
 ("Tennessee",[("Stop the Tennessee marriage bill","guides/tennessee-marriage-bill-hb41.html"),("Tennessee came within 54,183 votes","articles/tennessee-governor-2026-blackburn-green.html"),("Senate District 31","districts/tennessee-senate-district-31.html"),("Jerri Green","people/jerri-green.html"),("Marsha Blackburn","people/marsha-blackburn.html")]),
 ("People",[("Doug Jones","people/doug-jones.html"),("Tommy Tuberville","people/tommy-tuberville.html"),("Dale Strong","people/dale-strong.html"),("Tim Wadsworth","people/tim-wadsworth.html"),("Andrew Sneed","people/andrew-sneed.html"),("Jared Sluss","people/jared-sluss.html"),("Sam Givhan","people/sam-givhan.html"),("Allison Montgomery","people/allison-montgomery.html"),("Phillip Rigsby","people/phillip-rigsby.html"),("Marilyn Lands","people/marilyn-lands.html"),("Aaron Thomas","people/aaron-thomas.html"),("Janine Jordan","people/janine-jordan.html"),("Patrick Johnson","people/patrick-johnson.html"),("Forrest Satterfield","people/forrest-satterfield.html"),("Rex Reynolds","people/rex-reynolds.html")]),
 ("Books",[("My books","books/"),("Books for reality TV fans","articles/books-for-reality-tv-fans.html"),("Book club picks for reality TV fans","articles/book-club-books-for-reality-tv-fans.html"),("Novels set in Huntsville","articles/novels-set-in-huntsville-alabama.html"),("Books like The Hunger Games, for grown-ups","articles/books-like-the-hunger-games-for-adults.html"),("Books like Dungeon Crawler Carl","articles/books-like-dungeon-crawler-carl.html"),("Books like 1984 and Animal Farm","articles/books-like-1984.html"),("Dystopian romance books","articles/dystopian-romance-books.html"),("Books like Divergent","articles/books-like-divergent.html"),("Books like Red Rising","articles/books-like-red-rising.html"),("Books like The Giver","articles/books-like-the-giver.html"),("Books like The Handmaid's Tale","articles/books-like-the-handmaids-tale.html"),("Books like K-Pop: The Debut","articles/books-like-k-pop-the-debut.html"),("Books like Sunrise on the Reaping","articles/books-like-sunrise-on-the-reaping.html"),("Books like Children of Blood and Bone","articles/books-like-children-of-blood-and-bone.html"),("Books like Not Alone, the alien movie","articles/books-like-not-alone-movie.html"),("Space books if you don't read sci-fi","articles/space-books-for-people-who-dont-read-sci-fi.html"),("Books if you grew up different","articles/books-for-anyone-who-grew-up-different.html"),("What book should I give a friend?","articles/what-book-should-i-give-a-friend.html"),("How to throw a book swap","articles/how-to-host-a-book-swap-party.html"),("How reality TV voting works","articles/how-audience-voting-works-on-reality-tv.html"),("Which reality contestant are you?","articles/which-reality-contestant-are-you.html"),("A Promised Land review","books/a-promised-land.html"),("How to finish your book","articles/how-to-finish-writing-a-book.html"),("No Takebacks writing page","no-takebacks/"),("Reality show simulator","articles/reality-show-simulator.html"),("Big Brother simulator","articles/big-brother-simulator.html"),("Survivor simulator","articles/survivor-simulator.html"),("Traitors simulator","articles/traitors-simulator.html"),("Play Big Brother at home","articles/how-to-play-big-brother-at-home.html"),("Plan your own reality game","articles/reality-game-planner.html"),("Reality TV bingo","articles/reality-tv-bingo.html"),("Closest reality TV votes","articles/closest-reality-tv-votes.html"),("Reality shows you've watched","articles/reality-shows-you-have-watched.html"),("School books you really read","articles/school-books-you-really-read.html"),("Rocket City quiz","articles/huntsville-space-quiz.html"),("Signed-copy giveaway","articles/signed-copy-giveaway.html"),("Have your own gravity","articles/have-your-own-gravity.html"),("About Marvyn","about/"),("For media","about/#media")]),
 ("The Monster on TV",[("The Monster on TV","the-monster-on-tv/"),("Read Chapter 1","books/the-monster-on-tv.html"),("Play a season of Reality Check","the-monster-on-tv/reality-check-game.html"),("How Reality Check works","the-monster-on-tv/reality-check.html"),("What is a Novus?","the-monster-on-tv/novus.html"),("Who's on the ship","the-monster-on-tv/characters.html"),("Would America save you?","the-monster-on-tv/would-america-save-you.html"),("Book club guide","the-monster-on-tv/book-club.html")]),
 ("Follow",[("TikTok","https://www.tiktok.com/@betterargument"),("Instagram","https://www.instagram.com/authormarvynmylk"),("Threads","https://www.threads.net/@marvynmylk"),("YouTube","https://www.youtube.com/@marvynmylk")])]
def columns():
    """MAP's links regrouped under the site's sections, so the site map matches the tabs and the menu."""
    import more
    names={k:n for k,n,*_ in more.SECTIONS}; cols={n:[] for n in names.values()}; about=[]; follow=[]
    for _,links in MAP:
        for t,u in links:
            if u.startswith('http'): follow.append((t,u)); continue
            f=u.split('#')[0]; f+='index.html' if f.endswith('/') else ''
            if f in dict(more.MONSTER): continue
            k=more.main(f)
            (cols[names[k]] if k else about).append((t,u))
    for k,n,u,*_ in more.SECTIONS:
        if u!='explore/': cols[n].insert(0,('All of '+n,u))
    listed={(u.split('#')[0]+('index.html' if u.split('#')[0].endswith('/') else '')) for _,l in MAP for _,u in l}
    for x in more.all_pages():   # a page nobody added to MAP still gets listed, under its own section
        if x['p'] not in listed and x['p'] not in dict(more.MONSTER): cols[names[x['c'][0]]].append((html.escape(x['t']),x['p']))
    out=[]
    for n,links in cols.items():
        out.append((n,links))
        if n==names['books']: out.append(('The Monster on TV',[(t,p[:-10] if p.endswith('/index.html') else p) for p,t in more.MONSTER]))
    return out+[('Marvyn',about),('Follow',follow)]
def smap(root):
    out='<nav class="smap" aria-label="Site map">'
    for h,links in columns():
        out+=f'<div><h3>{h}</h3><ul>'
        for t,u in links:
            href=u if u.startswith('http') else (root+u if not u.startswith('#') else (root or '')+u)
            ext=' target="_blank" rel="noopener"' if u.startswith('http') else ''
            out+=f'<li><a href="{href}"{ext}>{t}</a></li>'
        out+='</ul></div>'
    return out+'</nav>'
def block(home, label='View more', root='../'):
    return f'''<footer class="sitefoot">
<a href="{home}" aria-label="Marvyn Mylk home">{mark()}</a>
<p class="sl">Elections are decided by a handful of votes. <b>Be a voter.</b></p>
<details class="smw"><summary>Site map</summary>{smap(root)}</details>
<small>© 2026 Marvyn Mylk</small>
</footer>
'''
if __name__=='__main__':
    p,home=sys.argv[1],sys.argv[2]; label=sys.argv[3] if len(sys.argv)>3 else 'View more'; root='' if home.startswith('#') else '../'
    s=open(p).read()
    import re
    if 'class="sitefoot"' in s:
        s=re.sub(r'<footer class="sitefoot">.*?</footer>\n',block(home,label,root),s,count=1,flags=re.S)
        s=re.sub(r'/\*foot\*/.*?/\*/foot\*/\n?','',s,flags=re.S)
        s=re.sub(r'\n\.sitefoot\{.*?(@media \(min-width:700px\)\{\.sitefoot \.smap\{grid-template-columns:repeat\(4,1fr\)\}\}|\.sitefoot small\{[^}]*\})','',s,flags=re.S)
        s=s.replace('</style>',CSS+'</style>',1)
        open(p,'w').write(s); print('updated',p); sys.exit()
    s=s.replace('</style>',CSS+'</style>',1)
    if '<footer>' in s:   # landing page: replace old footer
        a=s.index('<footer>'); b=s.index('</footer>')+len('</footer>')
        s=s[:a]+block(home,label,root)+s[b:]
    else:
        s=s.replace('</main>','</main>\n'+block(home,label,root),1)
    open(p,'w').write(s); print('ok',p)
