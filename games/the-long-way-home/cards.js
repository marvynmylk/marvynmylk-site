/* The Long Way Home: every card, in plain words. Edit the words here.
   b: board ('road' or 'pod'). s: kind of card. q: the question.
   o + a: answers to pick from and the right one (counting from 0). Or min/max/n: slide to guess a number, near = how close counts.
   t: the card's name. f: the fact. l: page on marvynmylk.com that tells the whole story. u: outside source.
   Keep the two boards apart: voting is only on the road, The Monster on TV is only on the pod board. */
(function(){
var K='#14151c',C='#fff3d6',Y='#ffc83d',R='#e2432f',B='#3f7be0',S='#cfd6e4',N='#16264a';
var i,a;
function rep(n,f){var s='';for(var j=0;j<n;j++)s+=f(j);return s}
function g(x,y,k,s){return '<g transform="translate('+x+' '+y+') scale('+k+')">'+s+'</g>'}
function r(x,y,w,h,f,q){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" rx="'+(q||0)+'"/>'}
function c(x,y,z,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+f+'"/>'}
function p(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
function l(d,f,w){return '<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function t(x,y,z,f,s,m){return '<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+f+'" text-anchor="'+(m||'middle')+'" font-family="Barlow Condensed,Impact,sans-serif" font-weight="800">'+s+'</text>'}
var man=function(f){return c(0,-9,4,f)+p('M-5 8V-1a5 5 0 0 1 10 0V8Z',f)};
function bug(x,y,k,lit,f){return g(x,y,k,(lit?c(0,14,24,lit+'44')+c(0,14,15,lit+'88'):'')+'<ellipse cx="0" cy="12" rx="8" ry="11" fill="'+(lit||'#5a5a4a')+'"/><path d="M-1-10C-16-8-15 10-8 18L-1 2ZM1-10C16-8 15 10 8 18L1 2Z" fill="'+(f||K)+'"/>'+c(0,-13,6.5,R)+l('M-3-18Q-6-26-12-26M3-18Q6-26 12-26',f||K,2))}
function rocket(x,y,k){return g(x,y,k,p('M0-50C12-36 13-22 13 0V34H-13V0C-13-22-12-36 0-50Z',C)+p('M-13 14L-25 38H-13ZM13 14L25 38H13Z',R)+c(0,-14,6,B)+p('M-9 36H9L0 62Z',Y))}
function saucer(x,y,k){return g(x,y,k,p('M-26-8A26 24 0 0 1 26-8Z','#9fd8ea')+'<ellipse cx="0" cy="0" rx="60" ry="14" fill="'+S+'"/><ellipse cx="0" cy="5" rx="60" ry="11" fill="#8e99b3"/>'+rep(5,function(j){return c(-40+j*20,4,3.4,Y)}))}
function house(x,y,k,f){return g(x,y,k,p('M-30 0L0-24 30 0Z','#b5452f')+r(-24,0,48,30,f||C)+r(-6,10,12,20,K)+r(-19,8,9,9,Y)+r(10,8,9,9,Y))}
function stars(n){return rep(n,function(j){return c(((j+1)*.7548%1*200).toFixed(1),((j+1)*.5698%1*128).toFixed(1),(j%3)*.5+.7,'#ffffffcc')})}
function tv(x,y,k,s){return g(x,y,k,l('M-10-34L-24-54M10-34L24-54',K,4)+r(-54,-36,108,76,K,10)+r(-46,-28,78,60,C,6)+c(43,-16,5,Y)+c(43,2,5,S)+s)}
function dog(x,y,k,f){return g(x,y,k,p('M-34 20V-2C-34-14-20-14-8-12L8-12C10-26 30-28 36-16L46-12C48-4 38 0 30 0L24 20H14L10 6H-16L-20 20Z',f)+p('M10-20C2-18 2-2 8 2 16-2 16-16 10-20Z',K)+c(28,-14,2,K)+l('M-34-2Q-46-10-42-22',f,5))}
var ADD=window.LWH={suits:{
 vote:{n:'Voting',c:'#f0b429',k:K,i:r(-9,-10,18,20,'#fff',2)+l('M-5 0L-1 5 6-5',K,3)},
 bama:{n:'Alabama',c:'#d4502f',k:'#fff',i:p('M-7-11H6L9 5H-3L-2 10-6 11Z','#fff')},
 wild:{n:'Outside',c:'#2e7d54',k:'#fff',i:p('M0-12L9 2H4L10 9H-10L-4 2H-9Z','#fff')+r(-2,8,4,5,'#fff')},
 show:{n:'The Monster on TV',c:'#c4174a',k:'#fff',i:'<ellipse rx="12" ry="7.5" fill="#fff"/>'+c(0,0,5,'#c4174a')+c(0,0,2,'#fff')},
 tv:{n:'Reality TV',c:'#12808f',k:'#fff',i:r(-11,-6,22,15,'#fff',3)+l('M-4-8L-8-13M4-8L8-13','#fff',2.5)},
 sky:{n:'Space',c:'#2f50c4',k:'#fff',i:c(0,0,7,'#fff')+'<ellipse rx="13" ry="4" fill="none" stroke="#fff" stroke-width="2.4" transform="rotate(-20)"/>'},
 glow:{n:'Glowing card',c:K,k:Y,i:p('M0-13L3.4-4 13-3.6 5.4 2.4 8 12 0 6.4-8 12-5.4 2.4-13-3.6-3.4-4Z',Y)}
},cards:[],help:{bug:bug,rocket:rocket,saucer:saucer,house:house,dog:dog,g:g,r:r,c:c,p:p,l:l,t:t,rep:rep,stars:stars,man:man}};
function add(b,s,list){list.forEach(function(x){x.b=b;x.s=s;ADD.cards.push(x)})}

add('road','vote',[
{id:'v1',q:'More than 40,000 people voted in one Alabama Senate race in 2026. How many votes decided it?',o:['69','690','6,900'],a:0,t:'69 votes',f:'It was Senate District 10, and that’s the count after a recount. Every dot is one vote. That’s the whole difference.',l:'articles/alabama-polling-places-100-votes-or-fewer-2026.html',
 art:rep(69,function(j){return c(34+(j%12)*12,28+Math.floor(j/12)*15,4.6,K)})},
{id:'v2',q:'A 2026 primary in Perry County tied, 398 to 398. Who picked the winner?',o:['A coin flip','One person','A do-over election'],a:1,t:'The one-person election',f:'It was the county party chair. 796 people voted, it tied, and then one person broke the tie. That’s the rule.',l:'articles/alabama-polling-places-100-votes-or-fewer-2026.html',
 art:r(20,46,66,26,K,4)+t(53,66,22,'#fff','398')+r(114,46,66,26,K,4)+t(147,66,22,'#fff','398')+g(100,98,2.1,man(R))},
{id:'v3',q:'Picture 100 registered voters in Alabama. How many voted in November 2026?',min:0,max:100,n:44,near:8,t:'44 out of 100',f:'The dark ones voted. The pale ones stayed home. That’s about 2.16 million people.',l:'articles/alabama-voter-report-2026.html',
 art:rep(100,function(j){return g(21+(j%20)*8.3,24+Math.floor(j/20)*21,.78,man(j%20<(Math.floor(j/20)<4?9:8)?K:'#ffe3a0'))})},
{id:'v4',q:'How many states let anyone vote early, no excuse needed?',min:0,max:50,n:47,near:4,t:'47 states',f:'The pale ones are the three that don’t: Alabama, Mississippi and New Hampshire.',l:'guides/early-voting-in-alabama.html',
 art:rep(50,function(j){return r(22+(j%10)*16,24+Math.floor(j/10)*17,13,14,j>46?'#ffe3a0':K,3)})},
{id:'v5',q:'Alabama had 140 races for the Legislature in 2026. How many had just one name on the ballot?',min:0,max:140,n:88,near:14,t:'88 with one name',f:'Each square is a race. The dark ones were over before anybody voted.',l:'articles/how-to-run-for-office-in-alabama.html',
 art:rep(140,function(j){return r(20+(j%20)*8.1,35+Math.floor(j/20)*9,6.6,7,j%20<(Math.floor(j/20)<4?13:12)?K:'#ffe3a0',1)})},
{id:'v6',q:'In 1997, David Wolf became the first American to vote from somewhere strange. Where?',o:['Space','A submarine','The South Pole'],a:0,t:'The first space vote',f:'He voted from the Mir space station. Texas had just passed a law so astronauts could. They still do it, with a ballot only they and the county clerk can open.',u:['NASA','https://www.nasa.gov/general/how-nasa-astronauts-vote-from-space-aboard-international-space-station/'],
 art:r(0,0,200,130,N)+stars(26)+r(76,52,48,26,S,8)+r(18,46,44,38,B,2)+r(138,46,44,38,B,2)+l('M62 65H76M124 65H138M33 46V84M47 46V84M153 46V84M167 46V84',S,3)+g(100,65,1,ADD.suits.vote.i)},
{id:'v7',q:'How many registered voters in the South stayed home in 2024?',o:['2.1 million','11 million','21 million'],a:2,t:'21 million stayed home',f:'Each little person is a million people. My book The Purple South is about why they stayed home, and how states flip. It’s out Fall 2027.',l:'books/index.html',
 art:rep(21,function(j){return g(34+(j%7)*22,32+Math.floor(j/7)*34,1.5,man(K))})},
{id:'v8',q:'You forgot your photo ID on Election Day in Alabama. You can still vote a regular ballot if…',o:['You bring a light bill','Two poll workers know you','You’ve voted there before'],a:1,t:'They know your mama',f:'If two poll workers know you and can say who you are, you’re good. If not, ask for a provisional ballot and bring your ID by 5 p.m. that Friday.',l:'guides/how-to-vote-in-alabama.html',
 art:r(24,76,152,14,K,3)+r(36,90,8,26,K)+r(156,90,8,26,K)+g(70,58,2.1,man(R))+g(130,58,2.1,man(B))+l('M92 34Q100 28 108 34',K,3)+r(88,66,24,12,'#fff',2)},
{id:'v9',q:'It’s 7 p.m. in Alabama. Polls are closing and you’re still in line. Now what?',o:['Go home','You still get to vote','Come back tomorrow'],a:1,t:'Stay in line',f:'If you’re in line by 7 p.m., you can vote. Don’t let a long line talk you out of it.',l:'guides/how-to-vote-in-alabama.html',
 art:c(36,40,22,'#fff')+l('M36 40V24M36 40L24 50',K,4)+rep(6,function(j){return g(78+j*20,84,1.9,man(j==5?R:K))})+r(20,104,164,5,K,2)}
]);
add('road','bama',[
{id:'a1',first:1,q:'In 1954, Ann Hodges was napping on her couch near Sylacauga when something came through the roof and hit her. What?',o:['A meteorite','A piece of a plane','A hailstone'],a:0,t:'Hit by a space rock',f:'It weighed about eight and a half pounds. It went through the ceiling, bounced off her radio and hit her hip. She’s the first person known to be hurt by a meteorite.',u:['Encyclopedia of Alabama','https://encyclopediaofalabama.org/article/hodges-meteorite-strike-sylacauga-aerolite/'],
 art:l('M176 0L112 62M190 14L126 74',Y,6)+p('M96 58l14-8 14 6 4 14-10 12-16-2-8-10Z',K)+r(24,84,110,28,C,8)+r(18,74,18,38,C,8)+r(122,80,18,32,C,8)+c(48,80,8,'#f4c9a0')+r(54,80,56,14,B,7)},
{id:'a2',q:'Where was the first 911 call in America made?',o:['New York City','Chicago','Haleyville, Alabama'],a:2,t:'The first 911 call',f:'Haleyville, February 16, 1968. The two people on the call were in the same City Hall building.',u:['Mental Floss','https://www.mentalfloss.com/article/70159/25-sweet-facts-about-alabama'],
 art:p('M40 104V84C40 66 66 58 100 58S160 66 160 84V104Z',C)+p('M26 56C26 30 62 22 100 22S174 30 174 56L150 62 144 48H56L50 62Z',K)+c(100,82,17,K)+t(100,89,19,Y,'911')},
{id:'a3',q:'Mary Anderson of Birmingham watched a trolley driver get out to clean his window. What did she patent in 1903?',o:['The car heater','The windshield wiper','The turn signal'],a:1,t:'She invented the wiper',f:'She tried to sell it to a company in Canada. They wrote back that it had no commercial value.',u:['Encyclopedia of Alabama','https://encyclopediaofalabama.org/article/mary-anderson/'],
 art:p('M22 108L42 26H158L178 108Z','#9fd8ea')+l('M22 108L42 26H158L178 108Z',K,6)+p('M100 108L52 62A66 66 0 0 1 140 54Z','#e8f8ff')+l('M100 108L54 60M100 108L140 54',K,5)+rep(8,function(j){return l('M'+(50+j*15)+' '+(36+(j%3)*7)+'l-2 7',B,3)})},
{id:'a4',q:'Mobile was having Mardi Gras by about 1703. How old was New Orleans then?',o:['About 100 years old','About 15 years old','It didn’t exist yet'],a:2,t:'Mobile did it first',f:'New Orleans wasn’t founded until 1718. The MoonPies came later.',u:['History.com','https://www.history.com/articles/first-mardi-gras-mobile-alabama-new-orleans'],
 art:p('M40 48C64 34 86 40 100 52 114 40 136 34 160 48 162 78 140 92 120 86 110 82 104 76 100 72 96 76 90 82 80 86 60 92 38 78 40 48Z',Y)+'<ellipse cx="74" cy="64" rx="13" ry="8" fill="'+K+'"/><ellipse cx="126" cy="64" rx="13" ry="8" fill="'+K+'"/>'+l('M52 42Q44 18 28 12M148 42Q156 18 172 12M66 38Q64 16 54 6M134 38Q136 16 146 6','#2e7d54',6)},
{id:'a5',q:'Enterprise, Alabama put up a statue in 1919 to thank something that wrecked their town’s crops. What was it?',o:['A flood','A bug','A tornado'],a:1,t:'Thank you, boll weevil',f:'It ate all the cotton. So farmers had to plant other things, and they did better. They put up a monument to the bug.',u:['Mental Floss','https://www.mentalfloss.com/article/70159/25-sweet-facts-about-alabama'],
 art:r(74,96,52,30,C)+r(66,90,68,8,C)+g(100,60,1.5,'<ellipse cx="2" cy="2" rx="17" ry="13" fill="'+K+'"/>'+c(-16,0,8,K)+l('M-22 4Q-34 8-36 18M-6 12L-10 20M6 14V20M14 10L20 20M-6-10L-10-18M8-10L12-18',K,3)+c(-18,-2,1.6,Y))},
{id:'a6',first:1,q:'There’s a graveyard in the Alabama woods with more than 350 buried in it. To get in, you must have…',o:['Fought in a war','Hunted raccoons','Sung country music'],a:1,t:'Coon dogs only',f:'Key Underwood buried his dog Troop there in 1937. Somebody has to vouch that your dog was a real coon dog.',u:['Encyclopedia of Alabama','https://encyclopediaofalabama.org/?p=15171'],
 art:r(0,100,200,30,'#8c2f19')+p('M128 100V56a20 20 0 0 1 40 0V100Z',C)+t(148,74,15,K,'TROOP')+dog(74,80,1.1,C)},
{id:'a7',q:'How does the mail get to about 180 homes in Magnolia Springs?',o:['By boat','By horse','By drone'],a:0,t:'Mail by boat',f:'The mailboxes sit on the river. The route is 31 miles and takes more than four hours.',u:['Mental Floss','https://www.mentalfloss.com/article/70159/25-sweet-facts-about-alabama'],
 art:r(0,86,200,44,B)+l('M0 96Q12 90 25 96T50 96 75 96 100 96 125 96 150 96 175 96 200 96','#a9c8ff',3)+p('M34 74H140L126 98H48Z',C)+r(74,54,30,20,'#fff',2)+l('M74 54L89 66 104 54',K,2.5)+r(168,58,5,44,K)+p('M156 42h22a8 8 0 0 1 8 8v12h-30Z',K)+r(180,34,4,14,Y)},
{id:'a8',q:'What does the first number on a regular Alabama license plate tell you?',o:['The year','The county','How many cars you own'],a:1,t:'Read the tag',f:'1 is Jefferson, 2 is Mobile, 3 is Montgomery. They were the biggest in 1941. After that it’s A to Z, so Madison is 47.',l:'articles/alabama-county-map.html',
 art:r(24,30,152,72,C,10)+c(36,42,3,K)+c(164,42,3,K)+t(100,50,14,R,'ALABAMA')+t(62,90,42,R,'47')+t(132,90,36,K,'A1B2C')},
{id:'a9',q:'A store in Scottsboro sells what airlines lose. Only one shopper is known to have found their own stuff. What was it?',o:['A wedding ring','A guitar','Ski boots'],a:2,t:'Hey, those are mine',f:'It’s called Unclaimed Baggage. One person bought a pair of ski boots and found out they used to own them.',u:['Mental Floss','https://www.mentalfloss.com/article/70159/25-sweet-facts-about-alabama'],
 art:r(26,46,74,64,B,8)+l('M48 46V32H78V46',K,5)+r(26,68,74,6,K)+p('M118 26H150V72L184 88V104H118Z',Y)+r(114,104,74,7,K,3)+l('M118 44H150M118 60H150M150 80L160 72',K,4)}
]);
add('road','wild',[
{id:'w1',q:'Some lightning bugs copy another kind’s blink to get him to come over. Why?',o:['To warn him','To eat him','To find a friend'],a:1,t:'It was a trap',f:'She blinks like his kind would. He lands. She eats him, and his poison ends up protecting her eggs.',u:['Scientific American','https://www.scientificamerican.com/blog/observations/11-cool-things-you-never-knew-about-fireflies/'],
 art:r(0,0,200,130,'#123527')+bug(140,52,1.7,'#d7ff5a','#0a1410')+bug(56,70,.9,'#d7ff5a','#0a1410')+l('M74 66Q92 52 108 54','#d7ff5a',2)},
{id:'w2',q:'What does one rare kind of lightning bug do every spring in the Smoky Mountains?',o:['Blink all together','Change colors','Buzz a tune'],a:0,t:'All at once',f:'Five to eight blinks, then the whole woods goes dark for about eight seconds. Then again.',u:['National Park Service','https://www.nps.gov/grsm/learn/nature/fireflies.htm'],
 art:r(0,0,200,130,'#123527')+rep(7,function(j){return p('M'+(j*33-10)+' 130l16-'+(88+(j%3)*14)+' 16 '+(88+(j%3)*14)+'Z','#0b2319')})+rep(22,function(j){return c((j*53+17)%200,40+(j*29)%80,7,'#d7ff5a44')+c((j*53+17)%200,40+(j*29)%80,2.8,'#e9ff9a')})},
{id:'w3',q:'A lightning bug flies for a few weeks. How long can it live on the ground first?',o:['Two days','Two weeks','Up to two years'],a:2,t:'Two years for two weeks',f:'The green bar is its time as a baby, down in the leaves eating snails. The little yellow end is all the flying you ever see.',u:['National Park Service','https://www.nps.gov/grsm/learn/nature/fireflies.htm'],
 art:r(0,0,200,130,'#123527')+r(18,82,158,16,'#58a86f',8)+r(178,82,6,16,'#ffef6a',3)+bug(172,46,1,'#d7ff5a','#0a1410')+g(50,58,1,'<ellipse cx="0" cy="6" rx="22" ry="9" fill="#c9a36a"/>'+l('M-12-1V13M-4-3V15M4-3V15M12-1V13','#7a5a30',2)+c(20,6,5,'#d7ff5a'))},
{id:'w4',q:'Count a cricket’s chirps for 15 seconds and add 40. What did you just find out?',o:['How old he is','The temperature','What time it is'],a:1,t:'The cricket thermometer',f:'30 chirps plus 40 is about 70 degrees. It’s a rough guess, but it’s free. Try it this summer.',u:['NOAA','https://www.noaa.gov/office-of-education/explainers/can-crickets-tell-temperature-answer-is-in-their-chirp'],
 art:g(78,74,1.5,'<ellipse cx="0" cy="0" rx="30" ry="11" fill="'+K+'"/>'+c(30,-3,9,K)+l('M36-10Q50-26 62-22M33-12Q40-32 50-34M-6 4L-22-22-34 18M8 6L12 18M18 6L26 18',K,3.4)+c(33,-5,2,Y))+r(172,18,12,76,'#fff',6)+r(175,48,6,46,R,3)+c(178,100,11,R)},
{id:'w5',q:'The town of Wetumpka sits in a hole made by something from space. How many miles wide is it?',min:0,max:20,n:5,near:2,t:'Wetumpka’s crater',f:'It’s 4.7 miles across. An asteroid about 1,250 feet wide hit there around 83 million years ago, when it was under the ocean.',u:['Encyclopedia of Alabama','https://encyclopediaofalabama.org/article/wetumpka-crater/'],
 art:'<ellipse cx="100" cy="98" rx="86" ry="24" fill="#1c5337"/><ellipse cx="100" cy="100" rx="68" ry="16" fill="#0f3321"/>'+house(100,90,.42)+house(78,92,.34)+house(124,92,.34)+l('M186 4L140 46M196 20L152 58',Y,5)+c(134,54,12,K)+l('M30 124H170M30 120V128M170 120V128',C,2)},
{id:'w6',q:'Alabama is number one in America for kinds of…',o:['Bears','Freshwater turtles','Hummingbirds'],a:1,t:'Turtle capital',f:'Number one in freshwater fish, mussels, snails and crayfish too. It’s all those rivers.',u:['Encyclopedia of Alabama','https://encyclopediaofalabama.org/article/biodiversity-in-alabama/'],
 art:r(0,92,200,38,B)+r(20,88,160,12,'#7a5a30',6)+[62,112,152].map(function(x,j){return g(x,80,[1.3,.95,.7][j],p('M-24 8A24 20 0 0 1 24 8Z','#123527')+l('M-10 6L-4-10M8 6L4-10','#58a86f',3)+c(31,0,7,'#8fce6a')+c(33,-2,1.6,K)+r(-20,7,9,6,'#8fce6a',3)+r(10,7,9,6,'#8fce6a',3))}).join('')},
{id:'w7',q:'How hot can lightning get?',o:['As hot as an oven','As hot as lava','Five times hotter than the surface of the sun'],a:2,t:'Hotter than the sun',f:'The air in a bolt can reach about 50,000 degrees. The sun’s surface is the short bar.',u:['National Weather Service','https://www.weather.gov/safety/lightning-science-thunder'],
 art:r(0,0,200,130,'#1d2a3a')+p('M120 0H160L134 46H156L104 130 118 66H94Z',Y)+r(26,88,22,24,'#ff8a3d')+r(56,-10,22,122,Y)+c(37,76,8,'#ff8a3d')},
{id:'w8',q:'You hear thunder. About how close is the lightning?',o:['Within 10 miles','Within 30 miles','Within 50 miles'],a:0,t:'If you hear it, go in',f:'You can only hear thunder from about 10 miles away, and that’s close enough for it to hit you. So go inside.',u:['National Weather Service','https://www.weather.gov/safety/lightning-science-thunder'],
 art:r(0,0,200,130,'#1d2a3a')+p('M26 52a20 20 0 0 1 8-38 26 26 0 0 1 48 2 18 18 0 0 1 6 36Z','#6d7c92')+p('M56 52H72L62 74H74L46 108 54 80H44Z',Y)+house(154,92,1,C)+l('M86 92H116',C,3)+t(101,86,14,C,'10 mi')},
{id:'w9',q:'What’s a lightning bug, really?',o:['A fly','A moth','A beetle'],a:2,t:'Secretly a beetle',f:'So “firefly” is wrong, and “lightning bug” is a little wrong too. There are more than 2,000 kinds.',u:['National Park Service','https://www.nps.gov/grsm/learn/nature/fireflies.htm'],
 art:bug(100,62,2.4,'#ffef6a')+l('M70 50L48 40M68 70L44 74M130 50L152 40M132 70L156 74',K,5)}
]);
add('road','glow',[
{id:'g1',play:'thunder',q:'You see a flash. The storm is one mile away. Tap when the thunder gets to you.',t:'One mile of thunder',f:'Sound needs about five seconds to go a mile. So count from the flash, divide by five, and that’s how many miles away it is.',u:['National Weather Service','https://www.weather.gov/safety/lightning-science-thunder'],
 art:p('M108 4H142L120 50H142L86 126 100 72H76Z',Y)+rep(3,function(j){return l('M'+(56-j*14)+' '+(44-j*6)+'Q'+(44-j*16)+' 66 '+(56-j*14)+' '+(88+j*6),Y,4)})},
{id:'g2',play:'blink',q:'He’s looking for a girlfriend, and you’re her. She waits one to two seconds, then blinks back. Watch for his blink, then tap.',t:'You blinked back',f:'Every kind has its own blink, and the wait matters as much as the light. That’s how they find each other in the dark.',u:['Wikipedia','https://en.wikipedia.org/wiki/Photinus_pyralis'],
 art:bug(58,50,1.4,'#d7ff5a','#3a3d4a')+bug(144,76,1.4,'#d7ff5a','#3a3d4a')+l('M0 126Q50 112 100 126T200 126','#2e7d54',8)},
{id:'g3',play:'crowd',q:'Two crowds are about to show up for two seconds. Which one’s bigger?',t:'67 to 67',f:'It was a tie. That’s the real vote for governor at Covin Baptist Church in Fayette County in 2026. One more person in the truck would’ve broken it.',l:'articles/alabama-closest-polling-places-2026.html',
 art:rep(67,function(j){return c(14+(j%9)*9.4,24+Math.floor(j/9)*11,3.4,B)+c(112+(j%9)*9.4,24+Math.floor(j/9)*11,3.4,R)})}
]);

add('pod','show',[
{id:'m1',q:'On Reality Check, the show in my book, America votes every round. On what?',o:['Who to send home','Who to save','Who has to cook'],a:1,t:'Who to save',f:'Reality Check has many twists, but one rule will never change: every round, America votes to save a player.',l:'the-monster-on-tv/reality-check.html',
 art:r(0,0,200,130,'#2b0715')+stars(20)+rep(2,function(j){return g(60+j*80,66,1,c(0,0,30,j?'#5c1029':Y)+c(0,0,24,'#1a0610')+g(0,4,1.7,man(j?'#8c4058':C)))})},
{id:'m2',first:1,q:'On Reality Check, America saves one player a round. What happens to the one they don’t save?',o:['Their pod drops back to Earth','They clean the ship','They join the jury'],a:0,t:'Long way down',f:'They’re already floating outside in a pod when they find out. The lights go red, and down they go. You’re in one right now.',l:'the-monster-on-tv/reality-check.html',
 art:r(0,0,200,130,'#2b0715')+stars(20)+c(100,214,110,B)+saucer(56,26,.55)+l('M92 30L128 72','#ff8a3d',10)+c(136,80,17,S)+c(138,81,10,'#9fd8ea')},
{id:'m3',q:'In my book, Lora is on live TV, and she can’t hide a single thing she feels. Why?',o:['Her thoughts show on a screen','Her eyes glow','She can’t lie'],a:1,t:'They can see it',f:'“I can’t let them see the light from my pupils.” That’s Lora. She’s what the book calls a Novus.',l:'the-monster-on-tv/novus.html',
 art:r(0,0,200,130,'#12040a')+[60,140].map(function(x){return c(x,64,40,'#ff5a7a22')+c(x,64,28,'#ff5a7a44')+'<path d="M'+(x-34)+' 66Q'+x+' 34 '+(x+34)+' 66 '+x+' 90 '+(x-34)+' 66Z" fill="#f7e7e0"/>'+c(x,65,15,'#4a2b22')+c(x,65,8,'#fff3c4')}).join('')},
{id:'m4',q:'How much does the winner of Reality Check get?',o:['$1 million','$10 million','$100 million'],a:1,t:'$10 million',f:'Eight players, one flying saucer, one winner. And a whole country deciding who gets to stay.',l:'the-monster-on-tv/reality-check.html',
 art:rep(10,function(j){return r(28+(j%5)*30,38+Math.floor(j/5)*32,26,24,C,3)+t(41+(j%5)*30,57+Math.floor(j/5)*32,18,K,'$1M')})+t(100,120,16,C,'Each one is a million')},
{id:'m5',q:'Reality Check, the show in my book, is filmed on a ship in orbit. So why aren’t the players floating around in it?',o:['Magnet boots','The ship spins','Heavy suits'],a:1,t:'It never stops spinning',f:'The saucer turns slowly, and the spin keeps everybody’s feet on the floor. The pods are outside the spin. In there, you float.',l:'the-monster-on-tv/reality-check.html',
 art:r(0,0,200,130,'#2b0715')+stars(20)+saucer(100,66,1.15)+l('M30 92Q100 128 168 94',Y,4)+p('M176 84L172 104 158 92Z',Y)},
{id:'m6',q:'In my book, Lora’s eyes glow when she feels something. She packed pills that help hide it. Where are they now?',o:['In her sock','Jonah has them','Not on the ship'],a:2,t:'She packed them',f:'She knows she packed them. Somehow they “allegedly” didn’t make it onto the ship.',l:'the-monster-on-tv/novus.html',
 art:r(36,34,128,80,C,10)+r(44,42,112,64,'#8c0f34',6)+l('M80 34V20H120V34',K,5)+g(100,74,1,'<path d="M-9-22H9V-14H12V24H-12V-14H-9Z" fill="none" stroke="'+C+'" stroke-width="2.5" stroke-dasharray="5 5"/>'+t(0,12,24,C,'?'))},
{id:'m7',q:'In my book, Jonah is the one who keeps looking at Lora. What’s his job back in Tennessee?',o:['Lineman','Country singer','Football coach'],a:0,t:'The lineman',f:'He works on power lines. Blue eyes, thick beard, not on her team. That last part is a problem.',l:'the-monster-on-tv/characters.html',
 art:r(0,0,200,130,'#3a0a1c')+r(96,10,8,120,C)+r(58,24,84,7,C)+l('M0 18Q40 46 62 24M138 24Q170 48 200 18',C,2)+c(66,20,5,Y)+c(134,20,5,Y)+g(118,76,2.2,man(Y))+l('M104 66L112 72',K,4)},
{id:'m8',q:'In my book, Lora’s in her pod, waiting on the vote. Jonah isn’t on her team, but he walks up to the glass. What does he mouth to her?',o:['“Vote for me.”','“It will be okay.”','“Don’t look at me.”'],a:1,t:'“It will be okay.”',f:'His team is standing right there, watching him do it.',l:'the-monster-on-tv/characters.html',
 art:r(0,0,200,130,'#2b0715')+r(97,0,6,130,'#9fd8ea')+g(68,70,3.4,man(C))+c(144,66,34,'#5c1029')+c(144,66,28,'#1a0610')+g(144,70,2.2,man('#ff9db3'))},
{id:'m9',q:'In my book, the first time Lora floats in a pod, one player gets this much of America’s vote. Guess the percent.',min:50,max:100,n:57,near:5,t:'57 to 43',f:'The long bar lives. The short bar goes home. Lora’s in one of those pods, and I’m not telling you which.',l:'the-monster-on-tv/index.html',
 art:r(24,34,138,26,Y,4)+t(36,54,22,K,'57%','start')+r(24,72,104,26,C,4)+t(36,92,22,K,'43%','start')}
]);
add('pod','tv',[
{id:'t1',q:'There have been 78 Survivor and Big Brother finales. How many came down to one vote?',min:0,max:78,n:16,near:6,t:'16 of 78',f:'Each dot is a season. One person changing their mind could’ve changed the winner in every yellow one.',l:'articles/closest-reality-tv-votes.html',
 art:rep(78,function(j){return c(28+(j%13)*12,26+Math.floor(j/13)*15,4.8,j<16?Y:'#0b4f59')})},
{id:'t2',q:'Who picks the winner of Big Brother in America?',o:['America','The players who got evicted','The producers'],a:1,t:'The people you evicted',f:'They sit on the jury. So be nice on the way out. America only gets to pick its favorite houseguest.',l:'articles/how-audience-voting-works-on-reality-tv.html',
 art:r(20,82,160,30,K,4)+rep(7,function(j){return g(37+j*21,74,1.9,man(j%2?C:Y))})+r(20,86,160,26,'#0b4f59',4)},
{id:'t3',q:'Over 24 million votes came in when Ruben beat Clay on American Idol in 2003. How close was it?',o:['About half a point','About 5 points','About 15 points'],a:0,t:'Half a point',f:'50.28% to 49.72%. You can barely see the difference in the bars, and that’s the point.',l:'articles/closest-reality-tv-votes.html',
 art:r(50,26,40,90,Y,4)+r(110,27,40,89,C,4)+t(70,76,20,K,'50.28')+t(130,76,20,K,'49.72')},
{id:'t4',q:'The Traitors is over, and one Traitor is still in the castle. Who gets the money?',o:['Everybody splits it','The Faithfuls','The Traitor, all of it'],a:2,t:'The Traitor takes it all',f:'If only Faithfuls are left, they split it. If one Traitor made it to the end, the Faithfuls get nothing.',l:'articles/how-audience-voting-works-on-reality-tv.html',
 art:r(0,0,200,130,'#08323a')+p('M100 14C72 20 66 48 66 64L50 130H150L134 64C134 48 128 20 100 14Z',K)+'<ellipse cx="100" cy="54" rx="18" ry="24" fill="#020708"/>'+c(93,52,2.6,Y)+c(107,52,2.6,Y)+rep(3,function(j){return '<ellipse cx="100" cy="'+(112-j*7)+'" rx="18" ry="6" fill="'+Y+'" stroke="'+K+'" stroke-width="1.5"/>'})},
{id:'t5',q:'Which of these shows lets you, at home, pick the winner?',o:['Survivor','The Traitors','Love Island USA'],a:2,t:'Your couch counts',f:'Love Island USA and American Idol let viewers pick. Survivor and The Traitors leave it all to the players.',l:'articles/how-audience-voting-works-on-reality-tv.html',
 art:r(78,10,44,80,K,8)+r(83,17,34,62,C,3)+p('M100 62C84 50 86 38 94 38 98 38 100 42 100 44 100 42 102 38 106 38 114 38 116 50 100 62Z',R)+r(30,84,140,28,Y,10)+r(20,72,22,42,Y,8)+r(158,72,22,42,Y,8)},
{id:'t6',q:'On Dancing with the Stars, how much does your vote count?',o:['Not at all','About half','All of it'],a:1,t:'Half the mirrorball',f:'The judges’ scores are about half and your votes are about half. Lowest total goes home.',l:'articles/how-audience-voting-works-on-reality-tv.html',
 art:l('M100 0V22',K,3)+c(100,66,44,S)+p('M100 22A44 44 0 0 1 100 110Z',Y)+l('M58 52H142M58 80H142M56 66H144M82 26Q66 66 82 106M118 26Q134 66 118 106M100 22V110','#0b4f59',1.6)},
{id:'t7',q:'The jury tied 5 to 5 on Survivor: Ghost Island. Who broke the tie?',o:['The host','The third finalist','They drew rocks'],a:1,t:'Third place picks first',f:'Laurel Johnson came in third and got no votes. Then hers was the only one that mattered. She picked Wendell.',l:'articles/closest-reality-tv-votes.html',
 art:rep(5,function(j){return r(18,22+j*18,46,14,C,2)+r(136,22+j*18,46,14,C,2)})+r(76,48,48,34,Y,3)+l('M84 60H116M84 70H106',K,3)},
{id:'t8',q:'Paul Abrahamian came in second on Big Brother two seasons in a row. How many votes did he lose by?',o:['One vote, both times','Three, then five','All of them, both times'],a:0,t:'One vote. Twice.',f:'5 to 4 in season 18. Then he came back for season 19 and lost 5 to 4 again.',l:'articles/closest-reality-tv-votes.html',
 art:[0,1].map(function(k){return rep(9,function(j){return c(40+j*15,48+k*38,6,j<5?C:Y)})}).join('')+t(22,54,16,C,'18')+t(22,92,16,C,'19')},
{id:'t9',q:'Before I wrote a reality show, I made a real one with my college friends. How many seasons did we do?',o:['1','3','10'],a:1,t:'I made my own show',f:'Three seasons, on YouTube. And before that, I made my whole family play Big Brother in the backyard.',l:'articles/how-to-play-big-brother-at-home.html',
 art:tv(100,72,1,g(-7,2,1,p('M-12-16L16 0-12 16Z',R)))}
]);
add('pod','sky',[
{id:'s1',q:'How many sunrises do astronauts on the space station see every day?',min:0,max:40,n:16,near:4,t:'16 sunrises a day',f:'And 16 sunsets. They go all the way around the Earth about every 90 minutes.',u:['NASA','https://www.nasa.gov/image-article/year-space-crew-will-see-10944-sunrises-sunsets/'],
 art:rep(16,function(j){var x=31+(j%8)*20,y=54+Math.floor(j/8)*46;return p('M'+(x-8)+' '+y+'a8 8 0 0 1 16 0Z',Y)+r(x-9,y+2,18,2.5,C)})},
{id:'s2',q:'On Venus, which one takes longer?',o:['One day','One year'],a:0,t:'The longest day',f:'Venus takes 243 Earth days to turn around once, and only 225 to go around the sun. So its day is longer than its year.',u:['NASA','https://science.nasa.gov/venus/facts'],
 art:c(44,62,26,'#ffb45a')+l('M24 54Q44 46 66 56M22 68Q44 62 68 70','#e88a2e',4)+r(84,40,97,20,Y,4)+t(90,56,16,K,'Day 243','start')+r(84,68,90,20,C,4)+t(90,84,16,K,'Year 225','start')},
{id:'s3',q:'Voyager 1 left Earth in 1977. How long does a radio signal take to reach it now?',o:['About a minute','About an hour','About a day'],a:2,t:'One day away',f:'In November 2026 it got a full light-day away. That’s about 16 billion miles. Say hi and you’ll hear back in two days.',u:['EarthSky','https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/'],
 art:r(0,0,200,130,N)+stars(34)+c(24,112,12,B)+l('M38 100L138 44',Y,2)+g(152,38,1,p('M-20-10A20 20 0 0 0 12 16Z',C)+r(-2,-2,12,12,S)+l('M8-4L30-26M10 8L36 14',S,3))},
{id:'s4',q:'Astronauts spend months in space. Which one happens to them?',o:['They get taller','Their eyes change color','They shrink'],a:0,t:'Two inches taller',f:'Without gravity pushing down, your spine stretches as much as 3%. It goes back once you’re home.',u:['Space.com','https://www.space.com/19116-astronauts-taller-space-spines.html'],
 art:r(20,110,160,5,C)+g(68,82,3.2,man(C))+g(128,79,3.45,man(Y))+l('M48 42H92M108 38H150',C,2)+l('M164 38V110M158 46L164 38 170 46',Y,3)},
{id:'s5',q:'Before rockets, Huntsville called itself the world capital of something. What?',o:['Cotton','Watercress','Fishing'],a:1,t:'Watercress to rockets',f:'In 1950 it had 16,437 people and a whole lot of watercress. Then the rocket team moved in.',l:'articles/huntsville-space-quiz.html',
 art:l('M52 118Q54 80 48 46','#8fce6a',5)+[[48,38],[32,58],[66,58],[36,82],[70,84]].map(function(z){return c(z[0],z[1],13,'#8fce6a')}).join('')+rocket(140,62,.95)},
{id:'s6',first:1,q:'Miss Baker flew to space in 1959 and lived in Huntsville after. People leave bananas on her grave. Who was she?',o:['A monkey','A pilot who loved bananas','A parrot'],a:0,t:'Miss Baker',f:'She was a squirrel monkey. She lived at the Rocket Center for 13 years, and she’s buried right outside.',l:'articles/huntsville-space-quiz.html',
 art:c(100,64,46,S)+c(100,64,37,N)+c(78,62,9,'#a8743f')+c(122,62,9,'#a8743f')+c(100,60,23,'#a8743f')+'<ellipse cx="100" cy="66" rx="17" ry="15" fill="#f4d3a6"/>'+c(93,61,3.4,K)+c(107,61,3.4,K)+l('M94 73Q100 77 106 73',K,2.4)+l('M160 116Q182 110 184 88',Y,8)},
{id:'s7',q:'How many feet tall was the Saturn V, the rocket that went to the Moon?',min:100,max:600,n:363,near:45,t:'363 feet tall',f:'Huntsville designed it. There’s a full-size copy standing up by I-565, and a real one lying down inside the Rocket Center.',l:'articles/huntsville-space-quiz.html',
 art:rocket(66,62,1.05)+l('M104 12V116M98 12H110M98 116H110',C,3)+t(146,76,40,C,'363')},
{id:'s8',q:'When they tested the Moon rocket’s engines in Huntsville, what happened in town?',o:['The power went out','The windows rattled','It rained'],a:1,t:'The whole town shook',f:'The engines were behind the arsenal gates, and people’s windows still rattled.',l:'articles/huntsville-space-quiz.html',
 art:r(24,24,70,84,C,3)+r(31,31,26,33,'#9fd8ea')+r(61,31,26,33,'#9fd8ea')+r(31,68,26,33,'#9fd8ea')+r(61,68,26,33,'#9fd8ea')+l('M34 36L48 50 40 60M84 72L70 84 82 96',K,2)+l('M14 40V92M104 40V92M6 52V80M112 52V80',Y,3)+p('M134 24H166L180 60H120Z',K)+p('M122 62H178L150 124Z',Y)},
{id:'s9',q:'What is the Moon doing right now?',o:['Getting closer','Moving away from us','Staying put'],a:1,t:'The Moon is leaving',f:'An inch and a half every year. We know because astronauts left mirrors up there, and we bounce lasers off them.',u:['NIST','https://www.nist.gov/history/moon-and-back-25-seconds'],
 art:r(0,0,200,130,N)+stars(20)+c(34,86,34,B)+p('M16 74Q30 62 42 72 50 84 38 92 24 90 16 74Z','#58a86f')+c(146,46,21,'#e9e4d4')+c(140,40,5,'#c9c2ad')+c(153,52,4,'#c9c2ad')+l('M76 74L112 60M106 56L114 59 110 67',Y,3.5)}
]);
add('pod','glow',[
{id:'h1',play:'moon',q:'You shine a light at the Moon. Tap when it lands.',t:'To the Moon in 1.3',f:'Light gets there in about 1.3 seconds. The astronauts took about three days.',u:['NIST','https://www.nist.gov/history/moon-and-back-25-seconds'],
 art:stars(20)+c(30,104,20,B)+c(164,30,17,'#e9e4d4')+l('M46 92L150 38',Y,3)},
{id:'h2',play:'coin',q:'Survivor 51 let a player bet their whole game on a coin flip. Call it.',t:'The million dollar flip',f:'If they called it right, $1 million went in the pot. If not, they were done. You only bet a card.',l:'articles/how-audience-voting-works-on-reality-tv.html',
 art:c(100,66,46,'#c98a12')+c(100,62,46,Y)+c(100,62,37,'#ffe08a')+t(100,78,44,'#c98a12','$1M')},
{id:'h3',play:'breathe',q:'You’re Lora, from my book. The camera’s on you and your eyes are glowing. Hold the button and breathe in for four seconds. Then let go.',t:'Just breathe',f:'“In through your nose for four seconds. Out through your mouth for four seconds.” It usually works. Usually.',l:'the-monster-on-tv/novus.html',
 art:[62,138].map(function(x){return c(x,64,36,'#ffc83d22')+c(x,64,22,'#ffc83d55')+c(x,64,10,'#fff3c4')}).join('')}
]);
})();
