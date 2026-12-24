"""Build the Alabama voter report (articles/alabama-voter-report-2026.html) from data/alabama-voter-report-2026.csv.
Every number that can be worked out from the county file is worked out here, so the words and the spreadsheet can't disagree.
Run:  python3 tools/voterreport.py && python3 tools/page_end.py articles/alabama-voter-report-2026.html"""
import csv, json, os, html, statistics as st
T=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(T)
OUT=R+'/articles/alabama-voter-report-2026.html'; URL='https://marvynmylk.com/articles/alabama-voter-report-2026.html'
rows=list(csv.DictReader(open(R+'/data/alabama-voter-report-2026.csv')))
for r in rows:
    for k in r:
        if k not in('county','fips'): r[k]=float(r[k]) if '.' in r[k] else int(r[k])
S=lambda k,rs=rows: sum(r[k] for r in rs)
mg=lambda a,b: 100*(a-b)/(a+b)
n=lambda x: f'{x:,.0f}'
def lead(m,d=1):
    return 'Tie' if round(m,d)==0 else (f'R+{m:.{d}f}' if m>0 else f'D+{-m:.{d}f}')
BAL,REG=S('ballots_2026'),S('registered_2026'); HOME=REG-BAL
TUB,JON,WI=S('gov_2026_tuberville_r'),S('gov_2026_jones_d'),S('gov_2026_writein'); MAR=TUB-JON
TR,HA=S('pres_2024_trump_r'),S('pres_2024_harris_d'); IV,FL=S('gov_2022_ivey_r'),S('gov_2022_flowers_d'); I8,MX=S('gov_2018_ivey_r'),S('gov_2018_maddox_d')
B22,B24=S('ballots_2022'),S('ballots_2024'); T26,T22=100*BAL/REG,100*B22/S('registered_2022')
# the county file must add up to the official statewide totals
assert (BAL,REG,B22,S('registered_2022'),B24)==(1694318,3854588,1423409,3687753,2269116)
assert (TUB,JON,WI,TR,HA,IV,FL,I8,MX)==(872910,806868,5924,1462616,772412,946932,412961,1022457,694495)
assert (S('senate_2026_moore_r'),S('senate_2026_wess_d'))==(918207,759018) and len(rows)==67
for r in rows:
    r['home']=r['registered_2026']-r['ballots_2026']; r['blk']=100*r['ballots_2024_black_voters']/r['ballots_2024']
    r['s22']=r['margin_2022']-r['margin_2026']; r['s24']=r['margin_2024']-r['margin_2026']; r['add']=r['ballots_2026']-r['ballots_2022']
    r['jk']=100*r['gov_2026_jones_d']/r['pres_2024_harris_d']; r['tk']=100*r['gov_2026_tuberville_r']/r['pres_2024_trump_r']
by={r['county']:r for r in rows}
rank={r['county']:i+1 for i,r in enumerate(sorted(rows,key=lambda r:-r['turnout_2026_pct']))}
won=[r['county'] for r in rows if r['margin_2026']<0]; flip24=[r['county'] for r in rows if r['margin_2024']>0>r['margin_2026']]
assert len(won)==19 and len(flip24)==7 and min(r['s24'] for r in rows)>0 and min(r['s22'] for r in rows)>0
top8=sorted(rows,key=lambda r:-r['add'])[:8]; T8=100*sum(r['add'] for r in top8)/(BAL-B22)
LIVE={'Baldwin','Calhoun','Jackson','Jefferson','Lee','Limestone','Madison','Mobile','Montgomery','Morgan','Shelby','Tuscaloosa'}
slug=lambda c: c.lower().replace('. ','-').replace(' ','-')
href=lambda c: f'../{slug(c)}-county/{slug(c)}-county-2026.html' if c in LIVE else ''

# ---------- sources ----------
SRC=[
('sos-ballots','Alabama Secretary of State. 2026 General Election, Total Ballots Cast by county (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2026-11/2026GeneralElectionTotalBallotsCast.pdf','Registered voters, ballots and turnout for all 67 counties.'),
('sos-canvass','Alabama Secretary of State. State Certification of General Election Results, November 23, 2026 (PDF).','https://www.sos.alabama.gov/sites/default/files/election-2026/2026StateCertificationofGeneralElectionResults-Canvassing.pdf','The certified canvass. It is a scanned document, so the county votes here come from source 3.'),
('apr','Alabama Political Reporter. 2026 Alabama election results, vote totals by race and county.','https://www.alreporter.com/election-results','Final posted Secretary of State totals: governor, U.S. Senate, U.S. House, statewide offices, legislature and amendments.'),
('sos-22','Alabama Secretary of State. 2022 General Election, Official Total Ballots Cast (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2023-05/General%20Election%202022%20Official%20Total%20Ballots%20Cast.pdf','2022 registration, ballots and turnout by county.'),
('sos-hist','Alabama Secretary of State. Comprehensive Voter Turnout, 1986 to 2024 (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2026-07/Comprehensive%20Voter%20Turnout%201986-2024.pdf','Every general election since 1986.'),
('sos-race','Alabama Secretary of State. 2024 General Election Participation by Race (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2025-10/2024%20General%20Election%20Participation%20by%20Race.pdf','Who voted in 2024, by race and county.'),
('sos-age','Alabama Secretary of State. 2024 General Election Participation by Age (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2025-10/2024%20General%20Election%20Participation%20by%20Age.pdf','Who voted in 2024, by age.'),
('poll','ABC News. 2026 Alabama Voter Poll: Senate.','https://abcnews.com/Elections/alabama-polls-2026-us-senate-election-results-analysis','Survey of Alabama voters by SSRS for ABC, AP, CBS, CNN, Fox News, MSNOW and NBC.'),
('poll-method','SSRS. The Voter Poll methodology statement, 2026 (PDF).','https://s.abcnews.com/assets/dtci/elections/2026VoterPollMethodologyStatement.pdf','Alabama: 1,000 interviews, margin of error plus or minus 4.2 points.'),
('straight','Alabama Political Reporter. Straight-ticket voting numbers from the general election, November 6, 2026.','https://www.alreporter.com/2026/11/06/wes-allen-releases-unofficial-straight-ticket-voting-numbers-from-general-election','Unofficial straight-party ballots, statewide and by county.'),
('straight22','Alabama Political Reporter. Alabama Republicans held power. Their margin for error shrank, November 9, 2026.','https://www.alreporter.com/2026/11/09/alabama-republicans-held-power-their-margin-for-error-shran','2022 straight-party totals and the count of one-candidate legislative races.'),
('nyt','The New York Times, republished by The Philadelphia Inquirer. How Black voters drove astonishing wins in the South, December 20, 2026.','https://www.inquirer.com/politics/black-voters-south-midterms-surge-democrats-reaction-redistricting-supreme-court-20261220.html','Black turnout in Alabama, estimated from voter data.'),
('yhn','Yellowhammer News. Black voter turnout jumped 49% in Alabama\'s 2026 cycle, December 24, 2026.','https://yellowhammernews.com/black-voter-turnout-jumped-49-in-alabamas-2026-cycle-590000-trump-votes-stayed-home','State-level figures from the Times analysis, and a county breakdown.'),
('w22','Wikipedia. 2022 Alabama gubernatorial election, results by county.','https://en.wikipedia.org/wiki/2022_Alabama_gubernatorial_election','County table of the official 2022 returns. Its rows add up to the statewide totals.'),
('w18','Wikipedia. 2018 Alabama gubernatorial election, results by county.','https://en.wikipedia.org/wiki/2018_Alabama_gubernatorial_election','County table of the official 2018 returns. Its rows add up to the statewide totals.'),
('edu','USDA Economic Research Service. County-level data sets: education, 2019 to 2023.','https://www.ers.usda.gov/data-products/county-level-data-sets','Share of adults with a bachelor\'s degree, from Census surveys.'),
('cygnal','Alabama Daily News and Gray Media. Cygnal poll, October 16 and 17, 2026.','https://aldailynews.com/adn-gray-tv-poll-jones-vs-tuberville-for-governor/','500 likely voters, plus or minus 4.38 points.'),
('chism','Chism Strategies. Blueprint Polling survey, October 22 to 24, 2026.','https://www.chismstrategies.com/field-notes/new-alabama-poll-governors-race-a-toss-up-as-tuberville-edges-jones-48--45','695 likely voters, plus or minus 3.72 points.'),
('chism2','Alabama Political Reporter. Tuberville leads Jones 48-45 in poll from Democratic firm, October 29, 2026.','https://www.alreporter.com/2026/10/29/tuberville-leads-jones-48-45-in-poll-from-democratic-firm','Compares the three public polls used here.'),
('sd10','Alabama Daily News. After recount, Battles confirmed winner over Jones in Senate District 10, November 26, 2026.','https://aldailynews.com/after-recount-battles-confirmed-winner-over-jones-in-senate-district-10/','Recount totals by county.'),
('amend','Alabama Daily News. Alabama voters approve all four constitutional amendments, November 2026.','https://aldailynews.com/alabama-voters-approve-all-four-constitutional-amendments/','What each amendment does.'),
('primary','Alabama Secretary of State. 2026 Primary Election, Total Ballots Cast (PDF).','https://www.sos.alabama.gov/sites/default/files/election-data/2026-11/2026%20Primary%20Election%20Total%20Ballots%20Cast.pdf','May 19 primary ballots and turnout.'),
('fox10','FOX10 and WBRC. Alabama governor\'s race by the numbers, November 5, 2026.','https://www.fox10tv.com/2026/11/05/alabama-governors-race-by-numbers-how-tuberville-jones-votes-broke-down/','Past margins in governor\'s races.'),
]
SN={k:i+1 for i,(k,*_) in enumerate(SRC)}
def c(*ks): return '<sup class="ref">'+' '.join(f'<a href="#src-{k}" aria-label="Source {SN[k]}">{SN[k]}</a>' for k in ks)+'</sup>'

# ---------- small chart helpers (plain HTML, so the numbers are readable without scripts) ----------
def hbar(label,val,mx,txt,cls='g',sub=''):
    return f'<div class="hb"><div class="hl"><b>{label}</b><span>{txt}</span></div><div class="ht"><i class="{cls}" style="width:{100*val/mx:.2f}%"></i></div>{f"<small>{sub}</small>" if sub else ""}</div>'
def split(label,d,r,sub=''):
    return f'<div class="sp"><div class="hl"><b>{label}</b>{f"<small>{sub}</small>" if sub else ""}</div><div class="dv"><b>{d}%</b><div><i class="d" style="width:{100*d/(d+r):.1f}%"></i><i class="r" style="width:{100*r/(d+r):.1f}%"></i></div><b>{r}%</b></div></div>'
KEYDR='<div class="key"><span><i class="d"></i>{}</span><span><i class="r"></i>{}</span></div>'
def cta(h,p,btn,spot,town=''):
    return f'<aside class="ask"><div><b>{h}</b><p>{p}</p></div><a class="btn" href="#join" data-sheet data-spot="{spot}" data-town="{town}">{btn}</a></aside>'

# hero: one dot = 10,000 registered voters
dots=[('r',round(TUB/1e4)),('d',round(JON/1e4)),('o',1)]; tot=round(REG/1e4)
dots.append(('h',tot-sum(k for _,k in dots))); assert tot==385 and dots[3][1]==216
DOTS=''.join(f'<i class="{k}" style="--n:{i}"></i>' for i,k in enumerate(k for k,m in dots for _ in range(m)))

# turnout history (midterms), from the state's own table
HIST=[(1986,1233366,2362361),(1990,1215626,2381992),(1994,1199095,2283484),(1998,1314901,2316598),(2002,1367053,2356423),(2006,1250401,2469807),(2010,1486182,2586282),(2014,1191274,2986782),(2018,1725877,3457572),(2022,B22,S('registered_2022')),(2026,BAL,REG)]
def line():
    W,H,L,Rr,Tp,Bt=640,300,40,22,26,34; X=lambda y:L+(W-L-Rr)*(y-1986)/40; Y=lambda p:Tp+(H-Tp-Bt)*(65-p)/35
    P=[(X(y),Y(100*b/g),y,100*b/g,b) for y,b,g in HIST]
    o=f'<svg viewBox="0 0 {W} {H}" class="lc" role="img" aria-label="Alabama midterm turnout as a share of registered voters, 1986 to 2026. '+', '.join(f'{y}: {p:.1f}%' for _,_,y,p,_ in P)+'.">'
    for g in (30,40,50,60): o+=f'<line x1="{L}" x2="{W-Rr}" y1="{Y(g):.1f}" y2="{Y(g):.1f}" class="gr"/><text x="{L-8}" y="{Y(g)+4:.1f}" text-anchor="end" class="ax">{g}%</text>'
    o+='<polyline class="ln" points="'+' '.join(f'{x:.1f},{y:.1f}' for x,y,*_ in P)+'"/>'
    for x,y,yr,p,b in P:
        big=yr in(2002,2010,2022,2026); o+=f'<g class="pt" tabindex="0" data-tip="{yr}: {p:.1f}% turnout, {n(b)} ballots"><circle cx="{x:.1f}" cy="{y:.1f}" r="16" fill="transparent"/><circle cx="{x:.1f}" cy="{y:.1f}" r="{6 if yr==2026 else 4.5}" class="{"now" if yr==2026 else "dot"}"/></g>'
        if big: o+=f'<text x="{x:.1f}" y="{y+(22 if yr==2022 else -13):.1f}" text-anchor="{"end" if yr==2026 else "middle"}" class="vl"{" dx=\"8\"" if yr==2026 else ""}>{p:.1f}%</text>'
        if yr%8==2 : o+=f'<text x="{x:.1f}" y="{H-8}" text-anchor="{"end" if yr==2026 else "middle"}" class="ax">{yr}</text>'
    return o+'</svg>'

# county groups by Black share of 2024 voters
GB=[('Under 5%',0,5),('5% to 15%',5,15),('15% to 30%',15,30),('30% to 50%',30,50),('Over 50%',50,101)]
GR=[]
for l,a,b in GB:
    q=[r for r in rows if a<=r['blk']<b]; s=lambda k:S(k,q)
    GR.append(dict(l=l,n=len(q),t26=100*s('ballots_2026')/s('registered_2026'),t22=100*s('ballots_2022')/s('registered_2022'),grow=100*(s('ballots_2026')/s('ballots_2022')-1),v24=100*s('ballots_2026')/s('ballots_2024'),m=mg(s('gov_2026_tuberville_r'),s('gov_2026_jones_d'))))
assert sum(g['n'] for g in GR)==67
def dumb():
    o='<div class="db" role="img" aria-label="Turnout in 2022 and 2026 by Black share of each county\'s 2024 voters. '+' '.join(f"{g['l']}: {g['t22']:.1f}% to {g['t26']:.1f}%." for g in GR)+'">'
    pos=lambda v:100*(v-34)/20
    for g in GR:
        o+=f'<div class="dr"><div class="hl"><b>{g["l"]}</b><small>{g["n"]} counties</small></div><div class="dt"><u style="left:{pos(g["t22"]):.1f}%;width:{pos(g["t26"])-pos(g["t22"]):.1f}%"></u><i class="a" style="left:{pos(g["t22"]):.1f}%"></i><i class="b" style="left:{pos(g["t26"]):.1f}%"></i></div><p>{g["t22"]:.1f}% <span>to</span> <b>{g["t26"]:.1f}%</b></p></div>'
    return o+'</div>'

# scatter: college share and movement since 2022
def scat():
    W,H,L,Rr,Tp,Bt=640,430,44,18,18,72; xm,xM,ym,yM=5,50,5,50
    X=lambda v:L+(W-L-Rr)*(v-xm)/(xM-xm); Y=lambda v:Tp+(H-Tp-Bt)*(yM-v)/(yM-ym)
    cr=st.correlation([r['adults_with_bachelors_pct_2019_2023'] for r in rows],[r['s22'] for r in rows])
    o=f'<svg viewBox="0 0 {W} {H}" class="lc" role="img" aria-label="Each of Alabama\'s 67 counties by share of adults with a bachelor\'s degree and points moved toward Democrats for governor since 2022. The correlation is {cr:.2f}. Every value is in the county table.">'
    for g in (10,20,30,40,50): o+=f'<line x1="{L}" x2="{W-Rr}" y1="{Y(g):.1f}" y2="{Y(g):.1f}" class="gr"/><text x="{L-8}" y="{Y(g)+4:.1f}" text-anchor="end" class="ax">{g}</text>'
    for g in (10,20,30,40): o+=f'<text x="{X(g):.1f}" y="{H-46}" text-anchor="middle" class="ax">{g}%</text>'
    o+=f'<text x="{(L+W-Rr)/2}" y="{H-10}" text-anchor="middle" class="ax">Adults with a bachelor\'s degree</text>'
    lab={'Madison':(0,-14,'middle'),'Shelby':(0,22,'middle'),'Limestone':(0,-13,'middle'),'Franklin':(0,-13,'middle'),'Greene':(12,5,'start'),'Jefferson':(4,5,'start')}
    for r in rows:
        x,y=X(r['adults_with_bachelors_pct_2019_2023']),Y(r['s22']); rr=3.5+(r['ballots_2026']/245586)**.5*13
        o+=f'<g class="pt" tabindex="0" data-tip="{r["county"]}: {r["adults_with_bachelors_pct_2019_2023"]:.0f}% have a bachelor\'s degree. Moved {r["s22"]:.0f} points since 2022."><circle cx="{x:.1f}" cy="{y:.1f}" r="{rr:.1f}" class="sc"/></g>'
        if r['county'] in lab: dx,dy,a=lab[r['county']]; o+=f'<text x="{x+dx+(rr if a=="start" else 0):.1f}" y="{y+dy+(rr if dy>8 else -rr+6 if dy<0 else 0):.1f}" text-anchor="{a}" class="vl s">{r["county"]}</text>'
    return o+'</svg>',cr
SC,COR=scat()
col=[r for r in rows if r['adults_with_bachelors_pct_2019_2023']>=30]; CG=100*(S('ballots_2026',col)/S('ballots_2022',col)-1); oth=[r for r in rows if r not in col]; OG=100*(S('ballots_2026',oth)/S('ballots_2022',oth)-1)

# map
B=json.load(open(T+'/storymap_base.json')); nm={'Dekalb':'DeKalb','De Kalb':'DeKalb','St Clair':'St. Clair','Saint Clair':'St. Clair'}
paths={nm.get(x['n'],x['n']):x['d'] for x in B['counties']}; assert set(paths)==set(by),set(by)^set(paths)
import re
XY=[tuple(map(float,q)) for d in paths.values() for q in re.findall(r'(-?[\d.]+),(-?[\d.]+)',d)]
X0,Y0=min(x for x,_ in XY)-.6,min(y for _,y in XY)-.6; VB=f'{X0:.2f} {Y0:.2f} {max(x for x,_ in XY)-X0+.6:.2f} {max(y for _,y in XY)-Y0+.6:.2f}'
MP=''.join(f'<path d="{paths[r["county"]]}" data-i="{i}"/>' for i,r in enumerate(rows))

# voter poll (U.S. Senate vote: Wess D, Moore R). Groups without a posted split are left out of the bars.
POLL=[
('Race',[('White',32,68,73),('Black',87,12,22)]),
('Race and gender',[('White men',25,75,33),('White women',38,62,39),('Black women',88,11,14)]),
('Gender',[('Men',38,62,45),('Women',51,49,55)]),
('Age',[('30 to 39',66,34,9),('40 to 49',48,51,14),('50 to 64',43,57,30),('65 and older',38,62,40)]),
('Race and education',[('White, college degree',45,55,29),('White, no degree',23,76,44),('Voters of color, college degree',79,20,10),('Voters of color, no degree',80,20,18)]),
('Where they live',[('Urban',77,22,12),('Suburban',51,48,36),('Small town',41,59,28),('Rural',26,74,25)]),
('Religion',[('White evangelical or born-again',10,89,37),('Everyone else',65,34,63)]),
('Party',[('Democrats',96,4,28),('Independents',58,41,27),('Republicans',6,94,45)]),
('2024 vote',[('Harris voters',96,3,40),('Trump voters',8,92,56)]),
]
def pollgrid(): return '<div class="pg">'+''.join(f'<section><h3>{h}</h3>'+''.join(split(l,d,r,f'{s}% of voters') for l,d,r,s in q)+'</section>' for h,q in POLL)+'</div>'

STATE=[('Governor','Tommy Tuberville',872910,'Doug Jones',806868),('Lt. governor','John Wahl',911656,'Phillip Ensler',765811),('U.S. Senate','Barry Moore',918207,'Everett Wess',759018),('Agriculture','Corey Hill',902106,'Ron Sparks',765111),('Secretary of state','Caroleene Dobson',909796,'Wayne Rogers',757116),('Supreme Court, Place 8','Greg Shaw',909902,'Ashleigh Meyer Dunham',754567),('Public Service, Place 2','Jim Zig Zeigler',910235,'Sheila D. McNeil',751934),('Attorney general','Katherine Robertson',920773,'Jeff McLaughlin',754062),('Treasurer','Young Boozer',917512,'Rosilyn Houston',750398),('Public Service, Place 1','Matt Gentry',915188,'James O. Gordon',745561),('Auditor','Andrew Sorrell',918970,'Violet Edwards',745268)]
STATE.sort(key=lambda x:mg(x[2],x[4]))
HOUSE=[(1,'Jerry Carl',137578,'Clyde Jones',95812),(2,'Rhett Marques',107209,'Shomari Figures',124822),(3,'Mike Rogers',141964,'Lee McInnis',80124),(4,'Robert Aderholt',160203,'Amanda Pusczek',53740),(5,'Dale Strong',142386,'Andrew Sneed',125311),(6,'Gary Palmer',150107,'Maurice Mercer',111203),(7,'Ammie Akin',75872,'Terri Sewell',173034)]
def rtab(cap,head,body,cls=''): return f'<div class="tw {cls}" tabindex="0" role="region" aria-label="{cap}"><table><thead><tr>'+''.join(f'<th scope="col">{h}</th>' for h in head)+'</tr></thead><tbody>'+''.join('<tr>'+''.join((f'<th scope="row">{x}</th>' if i==0 else f'<td>{x}</td>') for i,x in enumerate(q))+'</tr>' for q in body)+'</tbody></table></div>'
pl=lambda m:f'<span class="pl {"r" if m>0 else "d"}">{lead(m)}</span>'
TS=rtab('Every statewide race with two candidates',['Race','Republican','Democrat','Margin'],[(a,f'{r}<br>{n(rv)}',f'{d}<br>{n(dv)}',pl(mg(rv,dv))) for a,r,rv,d,dv in STATE],'nm')
TH=rtab('All seven U.S. House races',['District','Republican','Democrat','Margin'],[(f'District {a}',f'{r}<br>{n(rv)}',f'{d}<br>{n(dv)}',pl(mg(rv,dv))) for a,r,rv,d,dv in HOUSE],'nm')
CLOSE=[('Senate 10','Jesse Battles (I)','Andrew Jones (R)',69,'After an automatic recount'),('House 28','Mack Butler (R)','Robert Hunter (D)',287,''),('House 47','Mike Shaw (R)','Jim Toomey (D)',373,''),('House 15','Nell Brown (D)','Leigh Hulsey (R)',544,'Flipped to a Democrat'),('House 8','Patrick Johnson (R)','Janine Jordan (D)',602,''),('Senate 7','Jared Sluss (D)','Sam Givhan (R)',646,'Flipped to a Democrat'),('House 21','Rex Reynolds (R)','Forrest Satterfield (D)',654,''),('House 63','Norman Crow (R)','Judith Taylor (D)',812,'')]
AM=[('1','Fill a lieutenant governor vacancy by election',988061,522176),('2','Let neighboring county school systems merge',760118,732338),('3','Pledge of Allegiance and student-led prayer in public schools',975291,583141),('4','National anthem in public schools every week',909826,643543)]
skip2=BAL-AM[1][2]-AM[1][3]

# county table
def big():
    h=['County','Registered','Ballots','Turnout','Tuberville','Jones','Margin','Moved since 2022','Moved since 2024','Didn\'t vote']
    o='<div class="tw big" id="ctab" tabindex="0" role="region" aria-label="All 67 counties"><table><thead><tr>'+''.join(f'<th scope="col"><button type="button" data-c="{i}">{x}</button></th>' for i,x in enumerate(h))+'</tr></thead><tbody>'
    for r in rows:
        k=r['county']; a=f'<a href="{href(k)}">{k}</a>' if href(k) else k
        vals=[(a,k),(n(r['registered_2026']),r['registered_2026']),(n(r['ballots_2026']),r['ballots_2026']),(f"{r['turnout_2026_pct']:.1f}%",r['turnout_2026_pct']),(n(r['gov_2026_tuberville_r']),r['gov_2026_tuberville_r']),(n(r['gov_2026_jones_d']),r['gov_2026_jones_d']),(pl(r['margin_2026']),r['margin_2026']),(f"{r['s22']:.1f}",r['s22']),(f"{r['s24']:.1f}",r['s24']),(n(r['home']),r['home'])]
        o+=f'<tr data-n="{k.lower()}">'+''.join((f'<th scope="row" data-v="{v}">{t}</th>' if i==0 else f'<td data-v="{v}">{t}</td>') for i,(t,v) in enumerate(vals))+'</tr>'
    return o+'</tbody></table></div>'

G1,G5=GR[0],GR[-1]
FIND=[
('more-stayed-home','More registered voters stayed home than voted.',f'{n(BAL)} Alabamians voted in November 2026. {n(HOME)} registered voters did not. That\'s 56% of the voter rolls.',('sos-ballots',)),
('thirty-three','For every vote in the winning margin, 33 registered voters didn\'t vote.',f'Tuberville won by {n(MAR)} votes. {n(HOME)} registered voters sat it out.',('sos-ballots','apr')),
('closest-since-2002','It was the closest race for governor since 2002.',f'Tuberville won by {mg(TUB,JON):.1f} points. In 2002, Bob Riley won by 3,120 votes. Every race in between was decided by at least 15 points.',('apr','fox10')),
('turnout-up','Turnout rose from 38.6% to 44.0%, and was still the third-lowest for a midterm since 1986.',f'{n(BAL-B22)} more people voted than in 2022, a 19% jump. Only 2014 and 2022 had lower midterm turnout in the state\'s records.',('sos-ballots','sos-22','sos-hist')),
('eight-counties',f'Eight counties cast {T8:.0f}% of the new ballots.',', '.join(r['county'] for r in top8[:-1])+f' and {top8[-1]["county"]} added {n(sum(r["add"] for r in top8))} of the {n(BAL-B22)} extra ballots.',('sos-ballots','sos-22')),
('jones-beat-harris','Jones got more votes in a midterm than Harris got in a presidential year.',f'{n(JON)} for Jones and {n(HA)} for Harris, a difference of {n(JON-HA)}. He topped her total in {sum(r["gov_2026_jones_d"]>r["pres_2024_harris_d"] for r in rows)} of 67 counties.',('apr',)),
('trump-dropoff',f'Tuberville finished {n(TR-TUB)} votes behind Trump\'s 2024 total.',f'His vote equals {100*TUB/TR:.0f}% of Trump\'s. Jones\'s equals {100*JON/HA:.0f}% of Harris\'s.',('apr',)),
('all-67','All 67 counties moved toward Democrats, compared with both 2022 and 2024.',f'Seven went from Trump in 2024 to Jones in 2026: {", ".join(flip24[:-1])} and {flip24[-1]}.',('apr','w22')),
('black-belt-turnout','Turnout jumped 13 points where Black voters are the majority, and 1 point in the whitest counties.',f'In the {G5["n"]} counties where Black voters cast most 2024 ballots, turnout went from {G5["t22"]:.1f}% to {G5["t26"]:.1f}%. In the {G1["n"]} counties where they cast under 5%, it went from {G1["t22"]:.1f}% to {G1["t26"]:.1f}%.',('sos-ballots','sos-22','sos-race')),
('straight-ticket','Straight-ticket Democratic ballots rose 84%. Republican ones fell slightly.','Democrats went from 298,434 to 549,433. Republicans went from 648,953 to 645,002. About 7 in 10 voters marked one party for everything.',('straight','straight22')),
('ran-ahead',f'Jones ran ahead of the Democrat for Senate in every county.',f'He got {n(JON-S("senate_2026_wess_d"))} more votes than Everett Wess. Tuberville got {n(S("senate_2026_moore_r")-TUB)} fewer than Barry Moore.',('apr',)),
('no-choice','88 of 140 legislative races had one candidate.','In 63% of Alabama House and Senate districts, there was only one name to pick.',('straight22',)),
]
assert all(r['gov_2026_jones_d']>r['senate_2026_wess_d'] for r in rows)
def finds():
    o='<ol class="fd">'
    for i,(k,h,p,s) in enumerate(FIND): o+=f'<li id="{k}"><h3>{h}</h3><p>{p}{c(*s)}</p><button type="button" class="cp" data-k="{k}">Copy with source</button></li>'
    return o+'</ol>'

FAQ=[
('How many people voted in Alabama in the 2026 midterms?',f'{n(BAL)} people, out of {n(REG)} registered voters. That\'s a turnout of 43.96%, according to the Alabama Secretary of State.'),
('Who won the 2026 Alabama governor\'s race?',f'Republican Tommy Tuberville won with {n(TUB)} votes to Democrat Doug Jones\'s {n(JON)}, a margin of {n(MAR)} votes, or about 4 points.'),
('How did 2026 turnout compare with 2022?',f'It was higher. Turnout rose from 38.6% to 44.0%, and {n(BAL-B22)} more people voted. It was still lower than in 2018, when about 50% of registered voters took part.'),
('Which Alabama county had the highest turnout in 2026?','Wilcox County, at 62.1% of registered voters. Greene County was second at 57.0%. Russell County was lowest at 33.5%.'),
('Which counties flipped from Trump to Doug Jones?',f'Seven: {", ".join(flip24[:-1])} and {flip24[-1]}. Jones won 19 of 67 counties in all.'),
('How did Black voter turnout change in Alabama in 2026?','A New York Times analysis found the number of Black Alabamians voting rose almost 50% from 2022. The state hasn\'t posted its own 2026 breakdown by race yet.'),
('Does this mean Alabama is a swing state?','One election can\'t show that. Republicans won every statewide office in 2026, most of the others by 8 to 10 points, and kept large majorities in the legislature. The governor\'s race was much closer than the rest of the ballot.'),
('Can I use these numbers?','Yes, for anything. The county file is free to download. A link back to this page helps other people check the sources.'),
]
D=[dict(c=r['county'],t=r['turnout_2026_pct'],p=r['turnout_2022_pct'],k=rank[r['county']],b=r['ballots_2026'],g=r['registered_2026'],h=r['home'],a=r['add'],T=r['gov_2026_tuberville_r'],J=r['gov_2026_jones_d'],m=[r['margin_2018'],r['margin_2022'],r['margin_2024'],r['margin_2026']],jk=round(r['jk']),tk=round(r['tk']),x=round(r['s22'],1),y=round(r['s24'],1),u=href(r['county'])) for r in rows]
desc=f'{n(BAL)} Alabamians voted in the 2026 midterms and {n(HOME)} registered voters didn\'t. Turnout, voters, maps and results for all 67 counties, with sources and a free spreadsheet.'
ld=[{"@context":"https://schema.org","@type":"Report","headline":"The Alabama voter report: the 2026 midterms","description":desc,"datePublished":"2026-12-24","dateModified":"2026-12-24","image":"https://marvynmylk.com/images/share-voter-report.jpg","author":{"@type":"Person","name":"Marvyn Mylk","url":"https://marvynmylk.com/about/"},"publisher":{"@type":"Person","name":"Marvyn Mylk","url":"https://marvynmylk.com/"},"spatialCoverage":"Alabama, United States","temporalCoverage":"2026-11-03","mainEntityOfPage":URL,"citation":[u for _,_,u,_ in SRC]},
{"@context":"https://schema.org","@type":"Dataset","name":"Alabama 2026 midterm voters by county","description":"Registration, ballots, turnout and votes for governor (2018, 2022, 2026), U.S. Senate (2026) and president (2024) in all 67 Alabama counties.","url":URL,"isAccessibleForFree":True,"license":"https://creativecommons.org/publicdomain/zero/1.0/","creator":{"@type":"Person","name":"Marvyn Mylk"},"spatialCoverage":"Alabama, United States","temporalCoverage":"2018-11/2026-11","distribution":[{"@type":"DataDownload","encodingFormat":"text/csv","contentUrl":"https://marvynmylk.com/data/alabama-voter-report-2026.csv"}]},
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in FAQ]}]
TOC=[('county','Your county'),('findings','12 findings'),('turnout','Turnout'),('moved','How votes moved'),('map','County map'),('who','Who voted'),('black-voters','Black voters'),('college','College counties'),('tickets','Straight tickets'),('issues','What they cared about'),('races','Every race'),('polls','Polls vs. results'),('unknown','What we don\'t know'),('table','All 67 counties'),('method','Method'),('sources','Sources')]
opts=''.join(f'<option>{r["county"]}</option>' for r in rows)
hi=sorted(rows,key=lambda r:-r['turnout_2026_pct'])[:6]; lo=sorted(rows,key=lambda r:r['turnout_2026_pct'])[:6]
PAGE=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Alabama voter report: 2026 midterm turnout, results and data | Marvyn Mylk</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{URL}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Marvyn Mylk"><meta property="og:url" content="{URL}">
<meta property="og:title" content="The Alabama voter report: 2026"><meta property="og:description" content="1.69 million voted. 2.16 million didn't. Find your county.">
<meta property="og:image" content="https://marvynmylk.com/images/share-voter-report.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,500;0,700;1,400&display=swap" rel="stylesheet">
{"".join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False)+'</script>' for x in ld)}
<style>
:root{{--ink:#16121f;--ink-2:#1f1a2b;--line:rgba(251,239,216,.14);--cream:#fbefd8;--muted:#bdb4c7;--R:#e2485a;--D:#4a7dff;--gold:#f3b37a;--grad:linear-gradient(90deg,#c9a7e8,#e8a3c3 55%,#f3b37a)}}
*{{box-sizing:border-box}}html{{background:var(--ink);scroll-behavior:smooth}}
body{{margin:0;background:var(--ink);color:var(--cream);font:400 18px/1.65 "Karla","Helvetica Neue",Arial,sans-serif;padding:0 max(20px,env(safe-area-inset-left,0px)) 64px}}
main{{max-width:680px;margin:0 auto}}
.wide{{width:min(1040px,calc(100vw - 40px));margin-left:50%!important;transform:translateX(-50%)}}
.home{{display:inline-flex;align-items:center;gap:10px;margin:28px 0 36px;color:var(--cream);text-decoration:none;font-weight:700}}.home img{{width:40px;height:40px;border-radius:50%}}
h1{{font:600 clamp(40px,9vw,68px)/1.03 "Fraunces",Georgia,serif;letter-spacing:-.02em;margin:0 0 18px;text-wrap:balance}}
h1 span,.lede b{{background:var(--grad);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}}
h2{{font:600 clamp(30px,6.6vw,44px)/1.1 "Fraunces",Georgia,serif;letter-spacing:-.01em;margin:96px 0 16px;scroll-margin-top:24px;text-wrap:balance}}
h3{{font:600 21px/1.25 "Fraunces",Georgia,serif;margin:36px 0 10px;scroll-margin-top:24px}}
p{{margin:0 0 18px}}a{{color:#e8a3c3}}.lede{{font-size:21px}}
.ref{{font-size:12px;line-height:0;white-space:nowrap}}.ref a{{text-decoration:none;padding:4px 2px;font-weight:700}}
.hero{{display:grid;gap:26px}}@media(min-width:900px){{.hero{{grid-template-columns:1fr 1fr;gap:56px;align-items:center}}}}
.dots{{display:grid;grid-template-columns:repeat(22,1fr);gap:4px;max-width:520px;width:100%}}
.dots i{{aspect-ratio:1;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1.5px rgba(189,180,199,.5)}}
.dots .r{{background:var(--R);box-shadow:none}}.dots .d{{background:var(--D);box-shadow:none}}.dots .o{{background:var(--gold);box-shadow:none}}
@media(prefers-reduced-motion:no-preference){{.dots i{{animation:dt .5s calc(var(--n)*5ms) both cubic-bezier(.2,1.2,.4,1)}}@keyframes dt{{from{{opacity:0;transform:scale(.2)}}}}}}
.dk{{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;font-size:16px;line-height:1.3}}.dk li{{display:grid;grid-template-columns:14px 1fr;gap:9px}}.dk i{{width:13px;height:13px;border-radius:50%;margin-top:4px;box-shadow:inset 0 0 0 1.5px var(--muted)}}.dk b{{display:block;font-size:19px}}.dk span{{color:var(--muted)}}
.dk .r,.key i.r{{background:var(--R);box-shadow:none}}.dk .d,.key i.d{{background:var(--D);box-shadow:none}}.dk .o{{background:var(--gold);box-shadow:none}}
.toc{{display:flex;flex-wrap:wrap;gap:8px;margin:36px 0 0}}.toc a{{padding:9px 14px;border:1px solid var(--line);border-radius:999px;color:var(--cream);text-decoration:none;font-size:15.5px;line-height:1.3}}.toc a:hover,.toc a:focus-visible{{border-color:#e8a3c3}}
.btn,.cbtn{{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 20px;border-radius:14px;background:var(--gold);color:#16121f;font:700 16.5px/1.2 Karla,sans-serif;text-decoration:none;border:0;cursor:pointer;text-align:center}}.cbtn{{background:transparent;color:var(--cream);border:1px solid rgba(251,239,216,.35)}}
a:focus-visible,button:focus-visible,select:focus-visible,.pt:focus-visible{{outline:3px solid #fff;outline-offset:2px}}
.cc{{background:var(--ink-2);border-radius:24px;padding:24px 20px;margin:22px 0 0}}@media(min-width:760px){{.cc{{padding:34px}}}}
.cc select,.find{{width:100%;min-height:54px;padding:12px 16px;border-radius:14px;border:1px solid rgba(251,239,216,.35);background:#16121f;color:var(--cream);font:700 18px Karla,sans-serif}}.find{{font-weight:500}}
.cc h3{{font-size:32px;margin:26px 0 6px}}.cc .two{{display:grid;gap:26px;margin-top:20px}}@media(min-width:760px){{.cc .two{{grid-template-columns:1fr 1fr;gap:44px}}}}
.cc .big{{font:600 clamp(48px,12vw,72px)/1 "Fraunces",Georgia,serif;margin:0 0 6px}}.cc .big+p{{color:var(--muted);line-height:1.45}}.cc .acts2{{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}}.cc .yr{{display:grid;grid-template-columns:50px 1fr 66px;gap:10px;align-items:center;font-size:16px;margin:0 0 10px}}.cc .yr small{{color:var(--muted);font-size:14px}}
.yr .ax0{{position:relative;height:14px;border-radius:7px;background:rgba(251,239,216,.07)}}.yr .ax0:after{{content:"";position:absolute;left:50%;top:-4px;bottom:-4px;width:1.5px;background:rgba(251,239,216,.5)}}.yr .ax0 i{{position:absolute;top:0;bottom:0;border-radius:7px;transition:all .5s}}.yr .r{{background:var(--R)}}.yr .d{{background:var(--D)}}
.fd{{list-style:none;padding:0;margin:26px 0 0;display:grid;gap:34px 48px}}@media(min-width:860px){{.fd{{grid-template-columns:1fr 1fr}}}}.fd li{{scroll-margin-top:24px}}.fd h3{{font-size:24px;line-height:1.2;margin:0 0 8px;text-wrap:balance}}.fd p{{font-size:17px;margin:0 0 6px;color:#e6dbe0}}
.fd li:target h3{{color:var(--gold)}}
.cp{{background:none;border:0;padding:8px 0;color:#e8a3c3;font:700 15px Karla,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}}
.hl{{display:flex;justify-content:space-between;gap:12px;align-items:baseline;font-size:16.5px;line-height:1.35;margin-bottom:5px}}.hl small{{color:var(--muted);font-size:14.5px;white-space:nowrap}}
.hb{{margin:0 0 16px}}.hb>small{{color:var(--muted);font-size:14.5px}}.ht{{height:16px}}.ht i{{display:block;height:100%;border-radius:0 4px 4px 0;background:var(--gold)}}.ht .r{{background:var(--R)}}.ht .d{{background:var(--D)}}.ht .q{{background:#8f86a0}}
.sp{{margin:0 0 14px}}.dv{{display:grid;grid-template-columns:38px 1fr 38px;gap:10px;align-items:center;font-size:16px;line-height:1.2}}.dv b:last-child{{text-align:right}}.dv div{{display:flex;gap:2px;height:20px}}.dv i{{display:block;min-width:0}}.dv .d{{background:var(--D);border-radius:4px 0 0 4px}}.dv .r{{background:var(--R);border-radius:0 4px 4px 0}}
.key{{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15.5px;margin:0 0 16px}}.key span{{display:inline-flex;align-items:center;gap:8px}}.key i{{width:13px;height:13px;border-radius:3px}}
.pg{{display:grid;gap:10px 52px}}@media(min-width:760px){{.pg{{grid-template-columns:1fr 1fr}}}}.pg h3{{margin:24px 0 12px}}
.lc{{display:block;width:100%;height:auto;overflow:visible}}.lc .gr{{stroke:rgba(251,239,216,.1)}}.lc .ax{{fill:var(--muted);font:500 14px Karla,sans-serif}}.lc .vl{{fill:var(--cream);font:700 16px Karla,sans-serif}}.lc .vl.s{{font-size:14.5px;paint-order:stroke;stroke:#16121f;stroke-width:4px}}.lc .ln{{fill:none;stroke:var(--gold);stroke-width:2.5;stroke-linejoin:round}}.lc .dot{{fill:var(--gold);stroke:var(--ink);stroke-width:2}}.lc .now{{fill:#fff;stroke:var(--gold);stroke-width:3}}.lc .sc{{fill:rgba(243,179,122,.55);stroke:#16121f;stroke-width:1.5}}.pt{{cursor:pointer;outline-offset:0}}.pt:hover .sc,.pt:focus .sc{{fill:#fff}}
@media(max-width:560px){{.lc .ax{{font-size:20px}}.lc .vl{{font-size:23px}}.lc .vl.s{{font-size:20px}}}}
.tip{{position:fixed;z-index:50;pointer-events:none;max-width:240px;padding:9px 13px;border-radius:10px;background:var(--cream);color:#16121f;font:700 15px/1.35 Karla,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5)}}
.db{{margin:20px 0 26px}}.dr{{margin:0 0 20px}}.dr p{{margin:8px 0 0;font-size:16.5px;line-height:1.3}}.dr p span{{color:var(--muted)}}.dt{{position:relative;height:18px;border-radius:9px;background:rgba(251,239,216,.06)}}.dt u{{position:absolute;top:7px;height:4px;background:rgba(243,179,122,.6)}}.dt i{{position:absolute;top:1px;width:16px;height:16px;margin-left:-8px;border-radius:50%}}.dt .a{{background:#16121f;border:3px solid #a79db4}}.dt .b{{background:var(--gold)}}
.mp{{display:grid;gap:24px;margin-top:24px}}@media(min-width:860px){{.mp{{grid-template-columns:minmax(0,440px) 1fr;gap:64px;align-items:center}}}}.mp svg{{display:block;width:100%;max-width:440px;margin:0 auto}}.mp path{{stroke:#16121f;stroke-width:.25;cursor:pointer;transition:fill .35s;fill:#3a3348}}.mp path.on{{stroke:#fff;stroke-width:.7}}
.tg{{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 20px}}.tg button{{min-height:48px;padding:8px 12px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--cream);font:700 16px/1.2 Karla,sans-serif;cursor:pointer}}.tg button[aria-pressed=true]{{background:var(--cream);color:#16121f}}
.ro{{min-height:7em;margin:0 0 14px;line-height:1.5}}.ro b{{display:block;font:600 28px/1.2 "Fraunces",Georgia,serif;margin-bottom:4px}}.mk{{display:flex;gap:2px}}.mk span{{flex:1;font-size:13.5px;line-height:1.3;color:var(--muted);text-align:center}}.mk i{{display:block;height:13px;margin-bottom:6px}}
.tw{{overflow:auto;border:1px solid var(--line);border-radius:16px;margin:18px 0 26px}}.tw.big{{max-height:620px}}.tw table{{width:100%;border-collapse:collapse;font-size:16px;line-height:1.35}}.tw thead th{{position:sticky;top:0;z-index:2;background:#2a2338;padding:12px 10px;text-align:right;font-size:15px;vertical-align:bottom}}.tw.big thead th{{padding:0}}.tw thead button{{width:100%;min-height:58px;padding:10px;border:0;background:none;color:var(--cream);font:700 15px/1.25 Karla,sans-serif;text-align:inherit;cursor:pointer}}
.tw th:first-child{{text-align:left}}.tw tbody th{{font-weight:700;text-align:left;padding:10px;border-top:1px solid var(--line)}}.tw td{{padding:10px;text-align:right;border-top:1px solid var(--line);font-variant-numeric:tabular-nums}}.tw.big tbody th{{position:sticky;left:0;background:var(--ink)}}.tw.big thead th:first-child{{left:0;z-index:3}}.tw.nm td:nth-child(2),.tw.nm td:nth-child(3),.tw.nm th:nth-child(2),.tw.nm th:nth-child(3){{text-align:left}}
.tw th[aria-sort=ascending] button:after{{content:" ↑"}}.tw th[aria-sort=descending] button:after{{content:" ↓"}}
.pl{{display:inline-block;min-width:66px;text-align:center;padding:3px 7px;border-radius:999px;font-weight:700;font-size:15px;white-space:nowrap}}.pl.r{{background:rgba(226,72,84,.22);color:#ffaab0}}.pl.d{{background:rgba(45,110,255,.28);color:#b7ccff}}
@media(max-width:560px){{.tw.nm table{{font-size:14px}}.tw.nm td,.tw.nm th{{padding:9px 5px!important}}.tw.nm th:first-child{{padding-left:10px!important}}.tw .pl{{min-width:0;font-size:13.5px;padding:3px 6px}}}}
.ask{{margin:64px 0 0;padding:26px 24px;border-radius:22px;background:linear-gradient(120deg,#ffe27a,#ffd23f 60%,#f9c22e);color:#1a1430;display:grid;gap:16px;align-items:center}}@media(min-width:620px){{.ask{{grid-template-columns:1fr auto;gap:28px}}}}.ask b{{font:600 25px/1.15 "Fraunces",Georgia,serif}}.ask p{{margin:6px 0 0;font-size:16.5px;line-height:1.45;color:#3b2f10}}.ask .btn{{background:#1a1430;color:#ffe27a}}
.get{{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 12px}}.say{{min-height:1.5em;font-size:16px;color:var(--muted);margin:0}}
.plain{{padding-left:1.15em}}.plain li{{margin:0 0 12px}}dl.gl dt{{font-weight:700;margin-top:16px}}dl.gl dd{{margin:2px 0 0;color:#e6dbe0}}
.src{{padding-left:1.7em;font-size:16.5px;line-height:1.5}}.src li{{margin:0 0 14px;scroll-margin-top:24px;overflow-wrap:anywhere}}.src li:target{{color:var(--gold)}}.src small{{display:block;color:var(--muted);font-size:15px}}
.cite{{padding:16px 18px;border-radius:14px;background:var(--ink-2);font-size:16.5px;overflow-wrap:anywhere}}
.lnk{{list-style:none;padding:0;margin:0}}.lnk a{{display:block;padding:14px 0;border-bottom:1px solid var(--line);font-weight:700;color:var(--cream);text-decoration:none}}.lnk span{{display:block;font-weight:400;color:var(--muted);font-size:16px}}
.lohi{{display:grid;gap:8px 48px}}@media(min-width:620px){{.lohi{{grid-template-columns:1fr 1fr}}}}
.faq details{{border-bottom:1px solid var(--line);padding:12px 0}}.faq summary{{cursor:pointer;font-weight:700}}.faq p{{margin:8px 0 0;font-size:16.5px}}
.fineprint{{margin-top:40px}}.fine{{font-size:14px;line-height:1.5;color:var(--muted);margin:0 0 10px}}.fine a{{color:var(--muted)}}
@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}*{{transition:none!important}}}}
@media print{{.ask,.toc,.join,.mnb,.sst,.cp,.get{{display:none!important}}body,html{{background:#fff;color:#000}}}}
</style>
</head>
<body>
<main>
<a class="home" href="../"><img src="../images/profile.webp" alt="">Marvyn Mylk</a>
<article>
<div class="wide hero">
<div><h1>The Alabama voter report: <span>the 2026 midterms</span></h1>
<p class="lede">{n(BAL)} Alabamians voted. <b>{n(HOME)} registered voters didn't.</b></p>
<p>This is a full look at who showed up, who stayed home and how all 67 counties voted. Every number has a source, and the county data is free to download.{c('sos-ballots')}</p>
<div class="get"><a class="btn" href="#county">Find your county</a><a class="cbtn" href="#sources">See the sources</a></div></div>
<div><div class="dots" role="img" aria-label="385 dots, one for every 10,000 registered voters. 87 voted for Tuberville, 81 for Jones, 1 voted another way and 216 did not vote.">{DOTS}</div>
<ul class="dk"><li><i class="h"></i><div><b>{n(HOME)}</b><span>didn't vote</span></div></li><li><i class="r"></i><div><b>{n(TUB)}</b><span>Tuberville, governor</span></div></li><li><i class="d"></i><div><b>{n(JON)}</b><span>Jones, governor</span></div></li><li><i class="o"></i><div><b>{n(BAL-TUB-JON)}</b><span>wrote someone in or skipped that race</span></div></li></ul>
<p class="fine" style="margin-top:14px">Each dot is about 10,000 registered voters.</p></div>
</div>
<nav class="toc wide" aria-label="In this report">{"".join(f'<a href="#{a}">{b}</a>' for a,b in TOC)}</nav>

<div class="wide"><h2 id="county">Start with your county</h2>
<p>Pick one to see its turnout, its vote and how far it has moved.</p></div>
<div class="cc wide"><label for="cs" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Your county</label><select id="cs"><option value="">Pick your county</option>{opts}</select><div id="cr" aria-live="polite"></div></div>

<div class="wide"><h2 id="findings">12 findings</h2>
<p>These are the ones worth quoting. Each has its own link and its own sources.</p>
{finds()}</div>
<p class="say" id="say" role="status"></p>

{cta("Get the next Alabama report first.","I'll email you when new numbers come out, and before every Alabama election.","Email me the next one","findings")}

<h2 id="turnout">Turnout came back, but not all the way</h2>
<p>In 2022, 38.6% of Alabama's registered voters took part, the lowest midterm in the state's records back to 1986. In 2026 it was 44.0%. That's {n(BAL-B22)} more people.{c('sos-ballots','sos-22','sos-hist')}</p>
<figure style="margin:26px 0"><figcaption class="hl"><b>Midterm turnout, share of registered voters</b></figcaption>{line()}</figure>
<p>There's a catch in long comparisons. Alabama's voter rolls grew from 2.4 million in 1986 to {REG/1e6:.2f} million in 2026. A longer list makes the percentage look lower. By raw count, 2026 had more midterm voters than any year here except 2018.{c('sos-hist')}</p>
<h3>Where the new ballots came from</h3>
<p>Eight of 67 counties produced {T8:.0f}% of the increase since 2022. In {sum(r['add']<0 for r in rows)} counties, fewer people voted than four years earlier.{c('sos-ballots','sos-22')}</p>
{"".join(hbar(r['county'],r['add'],top8[0]['add'],f"+{n(r['add'])}",sub=f"Turnout {r['turnout_2022_pct']:.1f}% to {r['turnout_2026_pct']:.1f}%") for r in top8)}
<div class="lohi"><div><h3>Highest turnout</h3>{"".join(hbar(r['county'],r['turnout_2026_pct'],65,f"{r['turnout_2026_pct']:.1f}%") for r in hi)}</div><div><h3>Lowest turnout</h3>{"".join(hbar(r['county'],r['turnout_2026_pct'],65,f"{r['turnout_2026_pct']:.1f}%",'q') for r in lo)}</div></div>
<p>The May 19 primary was much quieter. 881,309 people voted in it, or 23.2% of registered voters.{c('primary')}</p>

<h2 id="moved">A 31-point state became a 4-point race</h2>
<p>Donald Trump won Alabama by {n(TR-HA)} votes in 2024. Two years later, Tommy Tuberville won it by {n(MAR)}. Most of that gap is Republican votes that weren't there in 2026.{c('apr')}</p>
<h3>Republican votes</h3>
{hbar('Trump, 2024',TR,TR,n(TR),'r')}{hbar('Ivey, 2022',IV,TR,n(IV),'r')}{hbar('Tuberville, 2026',TUB,TR,n(TUB),'r')}
<h3>Democratic votes</h3>
{hbar('Harris, 2024',HA,TR,n(HA),'d')}{hbar('Flowers, 2022',FL,TR,n(FL),'d')}{hbar('Jones, 2026',JON,TR,n(JON),'d')}
<p>Midterms always draw fewer voters than presidential years, so a drop from Trump's total was expected. What's unusual is the other side. Jones got {n(JON-HA)} more votes than Harris did, in an election with {n(B24-BAL)} fewer voters.</p>
<p>These totals can't tell you what any one person did. Some 2024 Trump voters stayed home and some voted for Jones. In the voter poll, 8% of people who said they backed Trump in 2024 voted for the Democrat for Senate.{c('poll')}</p>
<h3>Compared with other races for governor</h3>
{rtab('Races for governor since 2018',['Year','Republican','Democrat','Margin'],[('2018',f'Kay Ivey<br>{n(I8)}',f'Walt Maddox<br>{n(MX)}',pl(mg(I8,MX))),('2022',f'Kay Ivey<br>{n(IV)}',f'Yolanda Flowers<br>{n(FL)}',pl(mg(IV,FL))),('2026',f'Tommy Tuberville<br>{n(TUB)}',f'Doug Jones<br>{n(JON)}',pl(mg(TUB,JON)))],'nm')}
<p>2022 was unusually lopsided. Kay Ivey won two-thirds of the vote, and Democratic turnout was very low. 2018 is a closer comparison, and since then the state moved about 15 points. Not every county went along. Fayette, Marion, Hale, Clay and Washington were each more Republican in 2026 than in 2018.{c('w18','w22')}</p>

<div class="wide"><h2 id="map">The map, four ways</h2>
<p>Switch views, then tap a county.</p></div>
<div class="mp wide"><svg viewBox="{VB}" role="img" aria-label="Map of Alabama's 67 counties. The same numbers are in the county table below.">{MP}</svg>
<div><div class="tg"><button type="button" data-m="0" aria-pressed="true">2026 result</button><button type="button" data-m="1" aria-pressed="false">Turnout</button><button type="button" data-m="2" aria-pressed="false">Moved since 2022</button><button type="button" data-m="3" aria-pressed="false">Moved since 2024</button></div><p class="ro" aria-live="polite"></p><div class="mk"></div></div></div>

{cta("Want your town's numbers?","I break results down by town, precinct by precinct. Tell me yours and I'll send it when it's ready.","Send me my town","map")}

<h2 id="who">Who voted</h2>
<p>The best picture of Alabama's 2026 voters comes from the Voter Poll, a survey SSRS ran for ABC, AP, CBS, CNN, Fox News, MSNOW and NBC. It interviewed 1,000 people here. These bars show how each group voted for U.S. Senate, where Republican Barry Moore beat Democrat Everett Wess by 9.5 points.{c('poll','poll-method')}</p>
<p>Read them as estimates. The margin of error for the whole Alabama sample is plus or minus 4.2 points, and it's bigger for every group below.</p>
<div class="wide">{KEYDR.format('Wess (Democrat)','Moore (Republican)')}{pollgrid()}</div>
<h3>Three things stand out</h3>
<ul class="plain"><li><b>Religion was one of the widest gaps.</b> White evangelicals were 37% of voters and backed Moore by 79 points. Everyone else backed Wess by 31.</li><li><b>Age mattered.</b> Voters in their 30s backed Wess by 32 points. Voters 65 and older backed Moore by 24, and they were 40% of the electorate.</li><li><b>Independents leaned Democratic.</b> They picked Wess by 17 points and still weren't enough, because 45% of voters called themselves Republicans.</li></ul>
<h3>The last official count by race and age</h3>
<p>Alabama posts its own tally of who voted, but the 2026 version isn't out yet. Here's 2024, when {n(B24)} people were counted.{c('sos-race','sos-age')}</p>
<div class="lohi"><div>{hbar('White voters',74.5,75,'74.5%')}{hbar('Black voters',22.5,75,'22.5%')}{hbar('Hispanic voters',1.0,75,'1.0%')}{hbar('Everyone else',1.9,75,'1.9%')}</div><div>{hbar('18 to 29',12.6,75,'12.6%')}{hbar('30 to 39',13.4,75,'13.4%')}{hbar('40 to 49',15.0,75,'15.0%')}{hbar('50 to 59',17.1,75,'17.1%')}{hbar('60 and older',41.9,75,'41.9%')}</div></div>

<h2 id="black-voters">Black voters changed the turnout map</h2>
<p>In 2022, it didn't much matter which kind of county you lived in. Turnout was about the same in the whitest counties and in the counties where most voters are Black. In 2026, those two groups were 11 points apart.{c('sos-ballots','sos-22','sos-race')}</p>
<p class="hl" style="margin:26px 0 14px"><b>Turnout by Black share of a county's 2024 voters</b></p>
<p class="key"><span><i style="border-radius:50%;border:3px solid #a79db4"></i>2022</span><span><i style="border-radius:50%;background:var(--gold)"></i>2026</span></p>
{dumb()}
<p>Ballots rose {G5['grow']:.0f}% in the {G5['n']} counties where Black voters cast more than half of 2024's ballots, compared with {G1['grow']:.0f}% in the {G1['n']} counties where they cast under 5%. Those {G5['n']} counties also came closest to matching a presidential year, with {G5['v24']:.0f}% as many ballots as in 2024. The whitest group reached {G1['v24']:.0f}%.</p>
<p>County totals can't prove who cast each ballot. But a New York Times analysis of voter data points the same way. It found that Black turnout in Alabama rose almost 50% from 2022, and that Black voters made up their largest share of a general election here since 2012.{c('nyt')} Yellowhammer News, citing the same analysis, reported a 10% rise in ballots from white voters.{c('yhn')}</p>
<p>The clearest effect was in the 2nd Congressional District. Its lines were redrawn in a way that made it whiter and more Republican, and Rep. Shomari Figures won it anyway, by 17,613 votes.{c('nyt','yhn','apr')}</p>

<h2 id="college">Counties with more college graduates moved furthest</h2>
<p>Each dot is a county. Farther right means more adults with a bachelor's degree. Higher means it moved more toward Democrats for governor since 2022. Bigger dots cast more ballots.{c('edu','w22')}</p>
<figure style="margin:26px 0"><figcaption class="hl"><b>Points moved toward Democrats since 2022</b></figcaption>{SC}</figure>
<p>In the {len(col)} counties where at least 30% of adults have a degree, ballots rose {CG:.0f}%. Everywhere else, they rose {OG:.0f}%. The link between education and movement is real but loose, with a correlation of {COR:.2f}, where 1 would be a perfect match. Franklin County moved {by['Franklin']['s22']:.0f} points and only {by['Franklin']['adults_with_bachelors_pct_2019_2023']:.0f}% of its adults have a degree.</p>
<p>Education also comes bundled with other things. These counties are bigger, richer and growing faster, so the chart can't say which one did it.</p>

<h2 id="tickets">Seven in ten voters marked one party</h2>
<p>Alabama lets you fill in one bubble and vote for a party's whole slate. In 2026, 1,194,435 people did, about 70.5% of everyone who voted. These counts are unofficial.{c('straight')}</p>
<h3>Straight-ticket Democratic ballots</h3>{hbar('2022',298434,648953,'298,434','d')}{hbar('2026',549433,648953,'549,433','d')}
<h3>Straight-ticket Republican ballots</h3>{hbar('2022',648953,648953,'648,953','r')}{hbar('2026',645002,648953,'645,002','r')}
<p>Democrats added about 251,000. Republicans lost about 4,000. One likely reason is that Democrats ran candidates in four statewide races they had skipped in 2022.{c('straight22')}</p>
<h3>The voters who mixed and matched</h3>
<p>Jones got {n(JON-S('senate_2026_wess_d'))} more votes than Everett Wess, who was on the same ballot running for Senate. Tuberville got {n(S('senate_2026_moore_r')-TUB)} fewer than Barry Moore. Jones ran ahead of Wess in all 67 counties, by the biggest percentage in Cherokee, Winston and Cleburne, three of the reddest places in the state.{c('apr')}</p>
<p>Put another way, if everyone had voted for governor the way they voted for Senate, Tuberville would have won by {n(S('senate_2026_moore_r')-S('senate_2026_wess_d'))} instead of {n(MAR)}.</p>

<h2 id="issues">What voters cared about</h2>
<p>The Voter Poll asked Alabama voters for the one issue that mattered most.{c('poll')}</p>
{hbar('The economy',42,45,'42%')}{hbar('The state of democracy',28,45,'28%')}{hbar('Immigration',14,45,'14%')}{hbar('Health care',7,45,'7%')}{hbar('Crime',5,45,'5%')}{hbar('Foreign policy',4,45,'4%')}
<p>Economy voters backed Moore 55% to 44%. Democracy voters backed Wess 69% to 31%. Immigration voters backed Moore 96% to 4%.</p>
<h3>What else they said</h3>
<ul class="plain"><li><b>72%</b> said inflation had been a severe or moderate hardship.</li><li><b>69%</b> rated the national economy not so good or poor.</li><li><b>57%</b> were very concerned about the cost of health care, and 61% about groceries.</li><li><b>55%</b> wanted the federal government to play a bigger role in health care.</li><li><b>53%</b> said abortion should be illegal in most or all cases. 47% said legal in most or all.</li><li><b>48%</b> approved of President Trump's job performance. 52% disapproved.</li><li><b>77%</b> were confident Alabama's election was run fairly.</li></ul>
<p>A Cygnal poll of 500 likely voters two weeks earlier used a longer list and got a similar answer. Inflation and cost of living came first at 37%, and corruption in politics was second at 15%.{c('straight22')}</p>

<h2 id="races">Every big race</h2>
<p>Republicans won every statewide office. The governor's race was the outlier, and every other contested statewide race was decided by 8 to 10 points.{c('apr')}</p>
{TS}
<h3>U.S. House</h3>
<p>All seven seats were contested. Republicans kept five and Democrats kept two.{c('apr')}</p>
{TH}
<h3>The Alabama Legislature</h3>
<p>All 140 seats were up, and 88 of those races had one candidate.{c('straight22')} The new House has 74 Republicans and 31 Democrats. The new Senate has 24 Republicans, 10 Democrats and one independent.{c('apr')} These were the closest finishes.</p>
{rtab('Closest legislative races',['District','Winner','Runner-up','Votes'],[(a,b+(f'<br><small style="color:var(--muted)">{x}</small>' if x else ''),d,f'<b>{v}</b>') for a,b,d,v,x in CLOSE],'nm')}
<p>In Senate District 10, Jesse Battles finished with 20,402 votes and Sen. Andrew Jones with 20,333. The state certified that recount on December 10.{c('sd10')}</p>
<h3>Four amendments, all approved</h3>
{"".join(f'<div class="sp"><div class="hl"><b>{t}</b><small>Amendment {k}</small></div><div class="ht"><i style="width:{100*y/(y+z):.1f}%"></i></div><small style="color:var(--muted);font-size:15px">{100*y/(y+z):.1f}% yes, {n(y)} to {n(z)}</small></div>' for k,t,y,z in AM)}
<p>Amendment 2 passed by {n(AM[1][2]-AM[1][3])} votes, while {n(skip2)} people who turned in a ballot left it blank. That's about 1 in 8.{c('apr','amend','sos-ballots')}</p>

<h2 id="polls">How the polls did</h2>
<p>Three public polls of the governor's race are easy to compare. All three had the right winner. The last one, by a Democratic firm, came within a point of the final margin.{c('cygnal','chism','chism2')}</p>
{rtab('Polls compared with the result',['Poll','Tuberville','Jones','Lead'],[('Yes Every Kid, July 8 to 11','49%','41%','R+8'),('Cygnal, October 16 and 17','51%','40%','R+11'),('Blueprint, October 22 to 24','48%','45%','R+3'),('<b>Final result</b>',f'<b>{100*TUB/(TUB+JON+WI):.1f}%</b>',f'<b>{100*JON/(TUB+JON+WI):.1f}%</b>','<b>R+3.9</b>')])}

<h2 id="unknown">What we don't know yet</h2>
<ul class="plain"><li><b>Who voted, officially.</b> The state hasn't posted its 2026 counts by race and age. When it does, they'll replace the survey estimates here.</li><li><b>How many people switched sides.</b> Vote totals show the result, not the route. Answering this takes individual voter records or a much larger survey.</li><li><b>How young voters split.</b> People under 30 were about 8% of voters in the poll, too few to report how they voted.</li><li><b>Whether it lasts.</b> 2026 was one election with an unusual matchup. The next statewide test is the presidential primary on March 7, 2028.</li></ul>

<div class="wide"><h2 id="table">All 67 counties</h2>
<p>Tap a heading to sort. Margins count the two main candidates. "Moved" is points toward Democrats, for governor since 2022 and from president in 2024 to governor in 2026.{c('sos-ballots','apr','w22')}</p>
<input class="find" id="tf" type="search" placeholder="Search for a county" aria-label="Search the county table">
{big()}
<div class="get"><a class="btn" href="../data/alabama-voter-report-2026.csv" download>Download the spreadsheet</a><button class="cbtn" type="button" id="gs">Copy for Google Sheets</button></div>
<p class="say" id="gsay" role="status">Free, no sign-up. The file has 27 columns, including 2018 and U.S. Senate votes.</p></div>

{cta("New numbers are coming.","The state's count of who voted, by race and age, isn't out yet. I'll email you when it is and I've gone through it.","Tell me when it's out","table")}

<h2 id="method">How I put this together</h2>
<ul class="plain"><li>County registration, ballots and turnout come straight from the Secretary of State's files. Votes come from the final posted state totals.{c('sos-ballots','apr')}</li><li>I added up all 67 counties in every column and checked the sum against the official statewide total. Every column matched exactly.</li><li>Margins use the two main candidates only, so they can differ by a few tenths from numbers that count write-ins. In 2022 a Libertarian also ran, so that year's gap is bigger: {lead(mg(IV,FL))} here, and about R+38 counting everyone.</li><li>Earlier pages on this site used election-night totals, which put Tuberville's margin at 66,308. The final margin is {n(MAR)}.</li><li>The state has published two totals for 2024 ballots. I use {n(B24)}, from the report on race, because that's the one with county detail. The turnout history lists 2,272,911.</li><li>County groups by race use the state's count of who voted in 2024, not census population.</li></ul>
<h3>Words used here</h3>
<dl class="gl"><dt>Registered voters</dt><dd>Everyone on the state's rolls, including inactive voters. Some have moved, so real turnout among people who live here is a little higher.</dd><dt>Turnout</dt><dd>Ballots cast divided by registered voters.</dd><dt>Margin</dt><dd>The gap between the top two candidates, in points. R+4 means the Republican won by 4.</dd><dt>Straight ticket</dt><dd>One mark that votes for every candidate from a party.</dd><dt>Midterm</dt><dd>The election halfway through a president's term. Alabama elects its governor in midterm years.</dd></dl>
<h3>Cite this report</h3>
<p class="cite" id="ct">Mylk, Marvyn. "The Alabama Voter Report: The 2026 Midterms." December 24, 2026. {URL}</p>
<button type="button" class="cbtn" id="cc2">Copy the citation</button>
<p style="margin-top:22px">Found a mistake? Message me through the links on my <a href="../about/">About page</a> and I'll fix it and note the change here.</p>

<h2 id="sources">Sources</h2>
<ol class="src">{"".join(f'<li id="src-{k}"><a href="{html.escape(u)}" target="_blank" rel="noopener">{html.escape(t)}</a><small>{html.escape(d)}</small></li>' for k,t,u,d in SRC)}</ol>

<h2>What you can do</h2>
<ul class="lnk"><li><a href="https://myinfo.alabamavotes.gov/VoterView" target="_blank" rel="noopener">Check your registration<span>Takes about a minute on the state's site.</span></a></li><li><a href="../guides/how-to-vote-in-alabama.html">How to vote in Alabama<span>ID, absentee ballots and polling hours.</span></a></li><li><a href="../guides/alabama-election-dates-2027-2028.html">The next elections<span>Every date for 2027 and 2028.</span></a></li><li><a href="../articles/how-to-run-for-office-in-alabama.html">Run for something<span>88 districts had one candidate this time.</span></a></li></ul>

<h2>Questions people ask</h2>
<div class="faq">{"".join(f'<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q,a in FAQ)}</div>
<div class="fineprint"><p class="fine">Last checked December 24, 2026. This is an independent report. It isn't connected to any campaign, party or government office.</p></div>
</article>
</main>
<div class="tip" id="tip" hidden></div>
<script>
(function(){{
var D={json.dumps(D,separators=(',',':'))},URL_={json.dumps(URL)},$=function(s,e){{return (e||document).querySelector(s)}},$$=function(s,e){{return [].slice.call((e||document).querySelectorAll(s))}};
var N=function(x){{return x.toLocaleString('en-US')}},L=function(m){{return Math.abs(m)<.05?'Tie':(m>0?'R+':'D+')+Math.abs(m).toFixed(1)}};
function copy(t,say,ok){{var d=function(){{say.textContent=ok}};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(d,fb);else fb();function fb(){{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{{document.execCommand('copy');d()}}catch(e){{say.textContent='Copying is blocked in this browser.'}}a.remove()}}}}
function ord(n){{var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}}
var cs=$('#cs'),cr=$('#cr');
function card(c){{var d=D.filter(function(x){{return x.c==c}})[0];if(!d){{cr.innerHTML='';return}}
var y=['2018','2022','2024','2026'],bars=d.m.map(function(m,i){{var w=Math.min(50,Math.abs(m)/2*.55+0);w=Math.abs(m)/90*50;return '<div class="yr"><span>'+y[i]+'</span><div class="ax0"><i class="'+(m>0?'r':'d')+'" style="'+(m>0?'left:50%':'right:50%')+';width:'+w.toFixed(1)+'%"></i></div><b>'+L(m)+'</b></div>'}}).join('');
var win=d.J>d.T?'Jones':'Tuberville',gap=Math.abs(d.J-d.T);
cr.innerHTML='<h3>'+d.c+' County</h3><div class="two"><div><p class="big">'+d.t.toFixed(1)+'%</p><p>of registered voters turned out. That ranks '+(d.k==1?'first':ord(d.k))+' of 67. The state was 44.0%.</p><p><b>'+N(d.h)+'</b> registered neighbors didn\\'t vote. '+win+' won here by <b>'+N(gap)+'</b>.</p><p>'+(d.a>=0?N(d.a)+' more':N(-d.a)+' fewer')+' people voted than in 2022, when turnout was '+d.p.toFixed(1)+'%.</p></div><div><p style="font-weight:700;margin-bottom:12px">Who won, and by how much</p>'+bars+'<p style="font-size:16px;color:#bdb4c7;margin-top:14px;line-height:1.45">2024 is president. The rest are governor.</p><p>Tuberville got '+N(d.T)+' votes, '+d.tk+'% of Trump\\'s 2024 total. Jones got '+N(d.J)+', '+d.jk+'% of Harris\\'s.</p></div></div><div class="acts2"><a class="btn" href="#join" id="cs1">Email me about '+d.c+' County</a>'+(d.u?'<a class="cbtn" href="'+d.u+'">See the full '+d.c+' County page</a>':'')+'<button type="button" class="cbtn" id="cs2">Copy these numbers</button></div><p class="say" role="status" style="margin-top:12px"></p>';
$('#cs1').addEventListener('click',function(e){{ask(e,'county',d.c+' County')}});
$('#cs2').addEventListener('click',function(){{copy(d.c+' County, Alabama, 2026: '+d.t.toFixed(1)+'% turnout ('+N(d.b)+' of '+N(d.g)+' registered voters). Governor: Tuberville '+N(d.T)+', Jones '+N(d.J)+'. Source: Alabama Secretary of State, via '+URL_+'?county='+encodeURIComponent(d.c),$('.say',cr),'Copied, with the source.')}});}}
cs.addEventListener('change',function(){{card(cs.value);try{{window.goatcounter&&goatcounter.count({{path:'report-county-'+cs.value,title:cs.value,event:true}})}}catch(e){{}}}});
var q=new URLSearchParams(location.search).get('county');if(q)D.forEach(function(d){{if(d.c.toLowerCase()==q.toLowerCase()){{cs.value=d.c;card(d.c)}}}});
/* every sign-up button opens the page's one form (tools/townsign.py) */
function ask(e,spot,town){{var f=$('form.signup'),t=$('#tsh-t'),b=$('.townnudge [data-sheet]')||$('[data-sheet]'),s=f&&f.querySelector('[name=signup-spot]');if(s)s.value='alabama-voter-report:'+spot;if(town){{if(t)t.value=town;var j=$('#jtown');if(j)j.value=town}}if(e&&b&&t){{e.preventDefault();b.click()}}}}
$$('.ask [data-sheet]').forEach(function(a){{a.addEventListener('click',function(){{ask(null,a.dataset.spot,a.dataset.town)}})}});
$$('.cp').forEach(function(b){{b.addEventListener('click',function(){{var li=b.parentNode,p=li.querySelector('p').cloneNode(true);$$('.ref',p).forEach(function(x){{x.remove()}});var s={{}};copy(li.querySelector('h3').textContent+' '+p.textContent.trim()+' (The Alabama Voter Report, Marvyn Mylk: '+URL_+'#'+b.dataset.k+')',{{set textContent(v){{b.textContent=v;setTimeout(function(){{b.textContent='Copy with source'}},2200)}}}},'Copied')}})}});
$('#cc2').addEventListener('click',function(){{var b=this;copy($('#ct').textContent,{{set textContent(v){{b.textContent=v}}}},'Copied')}});
/* map */
var P=$$('.mp path'),mode=0,sel=-1,ro=$('.ro'),mk=$('.mk');
var M=[{{f:function(d){{return d.m[3]}},b:[-30,-10,0,10,30],k:['#2f66f5','#6f93f0','#aebff0','#f0b4b8','#ea7480','#d8344a'],l:['D+30','D+10','D','R','R+10','R+30'],t:'Red counties voted for Tuberville and blue ones for Jones. Darker means a bigger win.'}},
{{f:function(d){{return d.t}},b:[38,42,46,50],k:['#4a3b2f','#7d5f44','#b0855c','#e0a873','#ffdcae'],l:['under 38%','38 to 42','42 to 46','46 to 50','over 50%'],t:'Lighter means more registered voters showed up. The Black Belt led the state.'}},
{{f:function(d){{return d.x}},b:[20,25,30,37],k:['#2b3350','#34509a','#4a7dff','#8fb0ff','#d5e1ff'],l:['under 20','20 to 25','25 to 30','30 to 37','over 37'],t:'Lighter means a bigger move toward Democrats since the 2022 race for governor. Every county moved that way.'}},
{{f:function(d){{return d.y}},b:[15,18,21,26],k:['#2b3350','#34509a','#4a7dff','#8fb0ff','#d5e1ff'],l:['under 15','15 to 18','18 to 21','21 to 26','over 26'],t:'Lighter means a bigger move toward Democrats from president in 2024 to governor in 2026.'}}];
function bin(v,b){{var i=0;while(i<b.length&&v>=b[i])i++;return i}}
function read(){{var m=M[mode];if(sel<0){{ro.textContent=m.t;return}}var d=D[sel];ro.innerHTML='<b>'+d.c+' County</b>'+[d.J>d.T?'Jones won by '+N(d.J-d.T)+' votes ('+L(d.m[3])+').':'Tuberville won by '+N(d.T-d.J)+' votes ('+L(d.m[3])+').','Turnout was '+d.t.toFixed(1)+'%, '+ord(d.k)+' of 67.','Moved '+d.x.toFixed(1)+' points toward Democrats since 2022.','Moved '+d.y.toFixed(1)+' points toward Democrats since 2024.'][mode]+(mode?'':' Turnout was '+d.t.toFixed(1)+'%.')}}
function paint(){{var m=M[mode];P.forEach(function(p,i){{p.style.fill=m.k[bin(m.f(D[i]),m.b)]}});mk.innerHTML=m.k.map(function(c,i){{return '<span><i style="background:'+c+'"></i>'+m.l[i]+'</span>'}}).join('');read()}}
P.forEach(function(p,i){{p.addEventListener('click',function(){{P.forEach(function(x){{x.classList.remove('on')}});sel=i;p.classList.add('on');p.parentNode.appendChild(p);read()}});p.addEventListener('mouseenter',function(e){{tipAt(e,D[i].c+': '+[L(D[i].m[3]),D[i].t.toFixed(1)+'% turnout','moved '+D[i].x.toFixed(1)+' points','moved '+D[i].y.toFixed(1)+' points'][mode])}});p.addEventListener('mouseleave',hide)}});
$$('.tg button').forEach(function(b){{b.addEventListener('click',function(){{mode=+b.dataset.m;$$('.tg button').forEach(function(x){{x.setAttribute('aria-pressed',x==b)}});paint()}})}});paint();
/* tooltips */
var tip=$('#tip');function hide(){{tip.hidden=true}}function tipAt(e,t){{tip.textContent=t;tip.hidden=false;var r=e.target.getBoundingClientRect(),x=e.clientX||r.left+r.width/2,y=e.clientY||r.top;tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,x-tip.offsetWidth/2))+'px';tip.style.top=Math.max(8,y-tip.offsetHeight-16)+'px'}}
$$('.pt').forEach(function(g){{['mouseenter','focus','click'].forEach(function(v){{g.addEventListener(v,function(e){{tipAt(e,g.dataset.tip)}})}});['mouseleave','blur'].forEach(function(v){{g.addEventListener(v,hide)}})}});addEventListener('scroll',hide,{{passive:true}});
/* table */
var tb=$('#ctab tbody'),R=$$('tr',tb);$$('#ctab thead button').forEach(function(b,i){{b.addEventListener('click',function(){{var th=b.parentNode,dir=th.getAttribute('aria-sort')=='descending'?1:(th.getAttribute('aria-sort')=='ascending'?-1:(i?-1:1));$$('#ctab thead th').forEach(function(x){{x.removeAttribute('aria-sort')}});th.setAttribute('aria-sort',dir>0?'ascending':'descending');R.sort(function(a,c){{var x=a.children[i].dataset.v,y=c.children[i].dataset.v;return dir*(i?x-y:x.localeCompare(y))}}).forEach(function(r){{tb.appendChild(r)}})}})}});
$('#tf').addEventListener('input',function(){{var v=this.value.trim().toLowerCase();R.forEach(function(r){{r.hidden=v&&r.dataset.n.indexOf(v)<0}})}});
$('#gs').addEventListener('click',function(){{var s=$('#gsay');copy([$$('#ctab thead button').map(function(b){{return b.textContent}}).join('\\t')].concat(R.map(function(r){{return [].map.call(r.children,function(x){{return x.dataset.v}}).join('\\t')}})).join('\\n'),s,'Copied. Paste it into cell A1. Positive margins are Republican and negative are Democratic.')}});
}})();
</script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
open(OUT,'w').write(PAGE)
print('built',len(PAGE)); print('groups',[(g['l'],g['n'],round(g['t22'],1),round(g['t26'],1),round(g['grow']),round(g['v24'])) for g in GR]); print('top8',[r['county'] for r in top8],T8,COR,CG,OG,len(col))
