/* Reality Check: the game. Cast, scenes and endings. All the words live here.
   A choice is [what you say, trust change, America change, reply, extra].
   extra: flirt, scheme, match (push Lora and Jonah together), eye (Lora's glow). */
window.RC_STORY = {
cast: {
  lora:   {n:'Lora', full:'Lora, 23', from:'Huntsville, Alabama', team:'A', love:50, bio:'Novus. Her eyes glow with every feeling she has.'},
  ruby:   {n:'Ruby', full:'Ruby, 35', from:'Chicago, Illinois', team:'A', love:52, bio:'Used to serve in the military. Now she reads people for a living.'},
  alan:   {n:'Dr. Alan', full:'Dr. Alan, 59', from:'Austin, Texas', team:'A', love:50, bio:'Professor of Astronomy and Theology. Not a fan of your phone.'},
  spencer:{n:'Spencer', full:'Spencer, 29', from:'Little Rock, Arkansas', team:'A', love:49, bio:'Builds virtual worlds in his Flip Helmet. Small and quick.'},
  jonah:  {n:'Jonah', full:'Jonah, 23', from:'Centerville, Tennessee', team:'P', love:54, bio:'Electrical lineman. Thick beard, soft voice.'},
  trianna:{n:'Trianna', full:'Trianna, 22', from:'Denver, Colorado', team:'P', love:46, bio:'Marketing intern. Everybody\u2019s best friend. So far.'},
  howie:  {n:'Howie', full:'Howie, 49', from:'Cocoa Beach, Florida', team:'P', love:46, bio:'Tightens bolts on launch pads. Picks a side and stays there.'},
  kelly:  {n:'Kelly', full:'Kelly, 27', from:'Los Angeles, California', team:'P', love:54, bio:'Content creator. Has never met a camera she didn\u2019t like.'}
},
/* who tends to like who before the noise of a new season */
rel: {'lora-jonah':3,'lora-ruby':2.5,'trianna-howie':3,'ruby-alan':1.5,'kelly-trianna':1,'lora-trianna':-1,'ruby-howie':-1.5,'jonah-howie':-1,'lora-howie':-1,'spencer-alan':1},

scenes: {
lora: [
 {at:'living',t:'Lora is on the floor with her eyes shut. \u201cIf I open them, promise you won\u2019t stare?\u201d', c:[
  ['\u201cPromise. What color are we talking?\u201d',2,2,'She laughs and opens them. Green. \u201cThat one\u2019s excitement. Don\u2019t get used to it.\u201d',{eye:'green'}],
  ['\u201cStaring is kind of the whole show.\u201d',-1,1,'\u201cWow. Okay.\u201d A soft red glow leaks through her lashes anyway.',{eye:'soft'}],
  ['Close your eyes too.',2,3,'The two of you sit there, blind and giggling, on live TV.',{eye:'green'}]]},
 {t:'\u201cSomebody on this ship told me I was safe,\u201d Lora says. \u201cThen I found out they told everybody that.\u201d', c:[
  ['\u201cWas it Trianna?\u201d',1,1,'She doesn\u2019t answer. She doesn\u2019t have to. Her eyes go soft red.',{eye:'soft'}],
  ['\u201cI\u2019ll never tell you you\u2019re safe. I\u2019ll tell you what I hear.\u201d',2,2,'\u201cThat,\u201d she says, \u201cis the first honest thing anybody\u2019s said to me up here.\u201d',{eye:'green'}],
  ['\u201cThat\u2019s the game, Lora.\u201d',-1,-1,'\u201cYeah.\u201d She looks out at Earth. \u201cI keep forgetting.\u201d',{eye:'blue'}]]},
 {at:'kitchen',e:'pink',t:'Jonah walks past the doorway. Lora\u2019s eyes flash pink and she slaps both hands over them. \u201cDid you see that?\u201d', only:'jonah', c:[
  ['\u201cSee what?\u201d',2,2,'\u201cI love you,\u201d she whispers through her hands. \u201cPlatonically. Obviously.\u201d',{eye:'pink'}],
  ['\u201cGo talk to him. Right now.\u201d',2,3,'She stares at you. Then she gets up and goes. America just screamed at its TVs.',{eye:'pink',match:1}],
  ['\u201cEverybody saw that. In every time zone.\u201d',-1,2,'\u201cOh my God.\u201d Pink turns to red. She\u2019s laughing, though. Mostly.',{eye:'soft'}]]},
 {at:'deck',t:'\u201cWhat would you do with the ten million?\u201d Lora asks. The lights over the glass flicker.', c:[
  ['\u201cGive half of it away.\u201d',1,3,'\u201cHalf!\u201d Her eyes warm up. \u201cSay that again, to that camera.\u201d',{eye:'green'}],
  ['\u201cDisappear somewhere with no cameras.\u201d',2,1,'\u201cTake me with you,\u201d she says, a little too fast.',{eye:'green'}],
  ['\u201cYou first.\u201d',0,0,'\u201cMove out of my parents\u2019 pool house.\u201d She thinks about it. \u201cThen buy the pool.\u201d',{eye:'green'}]]}
],
ruby: [
 {at:'kitchen',t:'Ruby is at the stove, stirring something that smells like an actual home. \u201cSit. You look like you haven\u2019t eaten since launch.\u201d', c:[
  ['Sit down and eat.',2,1,'She watches you take a bite and nods, like a general who just took a hill.'],
  ['\u201cLet me help.\u201d',2,2,'She hands you an onion. \u201cCry now. Get it out of the way.\u201d'],
  ['\u201cWhat\u2019s this going to cost me?\u201d',0,1,'\u201cSmart.\u201d She slides you the bowl. \u201cNothing. This time.\u201d']]},
 {t:'\u201cI ran focus groups before this,\u201d Ruby says. \u201cWant to know what you do when you\u2019re lying?\u201d', c:[
  ['\u201cPlease tell me.\u201d',1,2,'\u201cYou smile first.\u201d She shrugs. \u201cMost people do.\u201d'],
  ['\u201cI don\u2019t lie.\u201d',-1,0,'She waits. You smile. She points at your face and walks off laughing.'],
  ['\u201cWant to know what you do?\u201d',2,2,'One eyebrow goes up. \u201cBabe. I don\u2019t do anything.\u201d She\u2019s right. She\u2019s stone.']]},
 {at:'living',t:'Ruby is on the couch with her arms crossed, watching the others argue about dishes. \u201cPick one,\u201d she says. \u201cWho cracks first?\u201d', c:[
  ['\u201cHowie.\u201d',1,1,'\u201cMm.\u201d A slow nod. \u201cLoud ones always do.\u201d'],
  ['\u201cHonestly? Me.\u201d',2,3,'She turns all the way around to look at you. \u201cNo,\u201d she says. \u201cNot you.\u201d'],
  ['\u201cYou.\u201d',-1,1,'Ruby laughs so hard the whole room stops. It is not a friendly laugh.']]}
],
alan: [
 {at:'deck',t:'Dr. Alan taps the glass and points at a very small light. \u201cThat one died before there were people. We\u2019re only now getting the news.\u201d', c:[
  ['\u201cThat\u2019s beautiful.\u201d',2,2,'He pushes his glasses up his nose and pretends something is in his eye.'],
  ['\u201cThat\u2019s depressing.\u201d',1,1,'\u201cBoth can be true,\u201d he says. \u201cThat\u2019s my Theology class in one sentence.\u201d'],
  ['\u201cWho\u2019s getting launched this week?\u201d',-1,0,'He sighs like you\u2019ve just pulled out a phone in the middle of his lecture.']]},
 {t:'\u201cI\u2019m nearly sixty,\u201d Dr. Alan says. \u201cThey\u2019ll carry me until they need the weight gone.\u201d', c:[
  ['\u201cNot while I\u2019m here.\u201d',2,2,'He studies you. \u201cYou mean it,\u201d he says, surprised.'],
  ['\u201cThen make them need your brain.\u201d',2,1,'\u201cAh.\u201d The first real smile you\u2019ve seen from him. \u201cNow that is a thesis.\u201d'],
  ['\u201cProbably, yeah.\u201d',0,-1,'\u201cAt least you\u2019re honest.\u201d He goes back to the stars.']]},
 {at:'kitchen',t:'You find Dr. Alan writing on a napkin. It\u2019s a chart of every vote so far. He covers it with his hand.', c:[
  ['\u201cYou missed one.\u201d',2,1,'He checks. He did miss one. You are now, apparently, his teaching assistant.'],
  ['Pretend you didn\u2019t see it.',1,0,'\u201cThank you,\u201d he says to the back of your head.'],
  ['Grab the napkin.',-2,2,'\u201cExcuse me!\u201d It rips. Half of America rewinds to read it.',{scheme:1}]]}
],
spencer: [
 {t:'Spencer lifts the visor on his Flip Helmet. \u201cI built the whole ship in here last night. Want to see where the cameras can\u2019t?\u201d', c:[
  ['\u201cShow me everything.\u201d',2,1,'You spend an hour in a pretend spaceship inside a real one.',{scheme:1}],
  ['\u201cThere\u2019s no such place.\u201d',1,1,'\u201cCorrect,\u201d he says. \u201cI checked. It\u2019s kind of upsetting.\u201d'],
  ['\u201cIs that allowed?\u201d',0,0,'The visor comes back down. \u201cForget I said it.\u201d']]},
 {t:'\u201cReal question,\u201d Spencer says. \u201cAre we friends, or are we show friends?\u201d', c:[
  ['\u201cFriends.\u201d',2,2,'\u201cCool.\u201d He is trying very hard to look normal about it.'],
  ['\u201cAsk me when I\u2019m not wearing a microphone.\u201d',1,2,'He laughs, then taps his own mic. \u201cSo, never.\u201d'],
  ['\u201cDepends. Are you single?\u201d',1,3,'The helmet fogs up. Actually fogs up.',{flirt:1}]]},
 {at:'living',t:'Spencer is upside down on the couch. \u201cBlood to the brain,\u201d he explains. \u201cI\u2019m working out who\u2019s running this place.\u201d', c:[
  ['\u201cYou are, right now.\u201d',2,1,'He thinks about it and falls off the couch.'],
  ['\u201cNobody. America is.\u201d',1,3,'\u201cHuh.\u201d He flips over. \u201cThat should be on a shirt.\u201d'],
  ['\u201cMe.\u201d',-1,1,'\u201cBold.\u201d He writes something down in the air. In the helmet, it stays there.',{scheme:1}]]}
],
jonah: [
 {t:'Jonah is fixing a light that nobody asked him to fix. \u201cHeights never got to me,\u201d he says. \u201cPeople do.\u201d', c:[
  ['Hold the flashlight for him.',2,2,'You work without talking for a while. It\u2019s the best conversation you\u2019ve had up here.'],
  ['\u201cWhich people?\u201d',1,1,'He glances at the camera, then at you. \u201cThe ones who laugh at stuff that ain\u2019t funny.\u201d'],
  ['\u201cYou look good up there.\u201d',1,3,'He drops the screwdriver. It takes a long time to hit the floor. \u201cI, uh. Thanks.\u201d',{flirt:1}]]},
 {t:'\u201cLet me ask you something,\u201d Jonah says. \u201cIf there\u2019s somebody on the other team I don\u2019t want to vote for. What do I do?\u201d', only:'lora', c:[
  ['\u201cDon\u2019t vote for her.\u201d',2,2,'\u201cI didn\u2019t say it was a her.\u201d His ears are bright red.',{match:1}],
  ['\u201cPlay the game, Jonah.\u201d',-1,-1,'\u201cYeah,\u201d he says. He doesn\u2019t sound like he will.'],
  ['\u201cTell her how you feel.\u201d',2,3,'He looks at the camera. He looks at you. \u201cIn front of everybody?\u201d You both look at the camera.',{match:1}]]},
 {at:'deck',t:'Jonah is looking down at a dark patch of Earth. \u201cPower\u2019s out down there. Somebody\u2019s up a pole right now.\u201d', c:[
  ['\u201cDo you miss it?\u201d',2,1,'\u201cThe work. Not the talk.\u201d He rubs his beard. \u201cMy mom, mostly.\u201d'],
  ['\u201cWave. Maybe they\u2019ll see.\u201d',2,3,'He actually waves. A lineman in Ohio is going to cry about this.'],
  ['\u201cStay in the game with me.\u201d',1,2,'He turns to look at you. \u201cWith you, huh?\u201d The Earth keeps turning.',{flirt:1}]]}
],
trianna: [
 {t:'\u201cThere you are! I was just telling everybody how much I love your hair,\u201d Trianna says. Nobody else is in the room.', c:[
  ['\u201cYou\u2019re the sweetest.\u201d',2,0,'She links her arm through yours like you\u2019ve been friends since kindergarten.'],
  ['\u201cTelling who?\u201d',-1,2,'Her smile stays exactly where it is. Everything around it changes.'],
  ['\u201cWhat do you want, Tri?\u201d',0,2,'She drops the voice. \u201cOkay, fine. Votes.\u201d Honestly? Refreshing.']]},
 {t:'\u201cI would never put you in a pod,\u201d Trianna says. \u201cLike, ever. We\u2019re basically sisters.\u201d', c:[
  ['\u201cSame. Never ever.\u201d',2,-1,'Pinky promise. Yours was a lie. Was hers?',{scheme:1}],
  ['\u201cYou said that to somebody else yesterday.\u201d',-2,3,'\u201cThat was different,\u201d she says, and doesn\u2019t say how.'],
  ['\u201cProve it. Who are you voting for?\u201d',1,1,'\u201cUgh, you\u2019re so good at this,\u201d she says, and changes the subject.']]},
 {at:'living',t:'Trianna is crying by the couches. When the camera turns away, she stops. When it turns back, she starts again.', c:[
  ['Hug her anyway.',2,2,'She freezes. For one second it feels like a real hug.'],
  ['Clap slowly.',-2,3,'She bows. She actually bows. Half of America hates you both and can\u2019t look away.'],
  ['\u201cTeach me how to do that.\u201d',2,0,'\u201cThink about your phone being dead,\u201d she whispers. It works.',{scheme:1}]]}
],
howie: [
 {at:'kitchen',t:'Howie is checking the bolts on the kitchen table. \u201cSomebody built this in a hurry,\u201d he says. \u201cWhose side are you on?\u201d', c:[
  ['\u201cMy team\u2019s.\u201d',1,0,'\u201cGood answer.\u201d He tightens another one.'],
  ['\u201cWhoever\u2019s still here next week.\u201d',0,1,'He grunts. It might be a laugh. It might be a warning.',{scheme:1}],
  ['\u201cAre there sides to a table?\u201d',-1,2,'\u201cFour,\u201d says Howie, who does not do jokes.']]},
 {t:'\u201cI haven\u2019t told the guys at work I made this show,\u201d Howie says. \u201cGuess they know now.\u201d', c:[
  ['\u201cWhy didn\u2019t you tell them?\u201d',2,2,'He thinks about it for a long time. \u201cDidn\u2019t want to come home and be the guy who lost.\u201d'],
  ['\u201cThey\u2019re proud of you, Howie.\u201d',2,1,'\u201cHm.\u201d He checks a bolt he already checked.'],
  ['\u201cThey\u2019re definitely laughing.\u201d',-2,1,'He sets the wrench down very, very gently.']]},
 {at:'living',t:'\u201cI\u2019d hate to be the next person in that box,\u201d Howie says, looking at the pods, then at you.', c:[
  ['\u201cIs that a threat?\u201d',-1,3,'\u201cIt\u2019s an observation.\u201d The camera behind the mirror buzzes. They loved that.'],
  ['\u201cThen let\u2019s make sure it isn\u2019t us.\u201d',2,-1,'He sticks out a hand like you just bought a used car.',{scheme:1}],
  ['Laugh it off.',0,0,'You laugh. He doesn\u2019t.']]}
],
kelly: [
 {at:'deck',t:'Kelly is doing her makeup in the reflection of outer space. \u201cBest lighting I\u2019ve ever had. Get in here.\u201d', c:[
  ['Squeeze in and pose.',2,3,'You look incredible. Behind you, the entire planet does too.'],
  ['\u201cDo you ever turn it off?\u201d',1,1,'\u201cOff?\u201d She caps her lipstick. \u201cBabe, off doesn\u2019t pay.\u201d'],
  ['\u201cThe planet\u2019s the second best view.\u201d',1,3,'She lowers the brush. \u201cOh, you\u2019re good,\u201d she says.',{flirt:1}]]},
 {t:'\u201cEverybody up here thinks I\u2019m dumb,\u201d Kelly says cheerfully. \u201cIt\u2019s the best thing that ever happened to me.\u201d', c:[
  ['\u201cI never thought that.\u201d',2,1,'\u201cI know. That\u2019s why I\u2019m telling you.\u201d'],
  ['\u201cYou brought in how much last month?\u201d',2,2,'\u201cTwenty-five thousand. With a team.\u201d She winks at the camera. \u201cHi, team.\u201d'],
  ['\u201cWait, you\u2019re not?\u201d',-1,2,'She gasps, then cackles. You\u2019re pretty sure you\u2019ll pay for that one.']]},
 {at:'kitchen',t:'Kelly tosses a grape and lets the spin of the ship bend it into her mouth. \u201cTook me two days. Your turn.\u201d', c:[
  ['Go for it.',1,3,'It hits you in the eye. This clip will outlive you both.'],
  ['Throw one to her.',2,2,'She catches it backwards. You both scream.'],
  ['\u201cShouldn\u2019t we be strategizing?\u201d',0,0,'\u201cWe are,\u201d says Kelly, chewing. \u201cPeople vote for fun.\u201d']]}
]},

diary: [
 {t:'\u201cAmerica\u2019s only seen the edit,\u201d the producer says through the wall. \u201cSo who are you, really?\u201d', c:[
  ['\u201cSomebody who gets overlooked. Not up here.\u201d',4,'The red light stays on a little longer than usual. They\u2019re using that one.'],
  ['\u201cThe one who\u2019s going to win.\u201d',1,'Half the country cheers. Half throws popcorn.'],
  ['Do an impression of Howie checking bolts.',3,'You can hear the crew laughing behind the mirror.']]},
 {t:'\u201cIf you go home tonight, what do you regret?\u201d', c:[
  ['\u201cNot saying how I felt sooner.\u201d',4,'Your voice cracks. You didn\u2019t plan that. America can tell.'],
  ['\u201cTrusting people.\u201d',1,'\u201cAnybody in particular?\u201d the producer asks, delighted.'],
  ['\u201cNothing. I\u2019m not going home.\u201d',2,'You stare right down the lens. Somebody\u2019s grandmother says \u201cooh.\u201d']]},
 {t:'\u201cSay something to the people voting at home.\u201d', c:[
  ['\u201cThank you. For real. I can\u2019t believe you\u2019re out there.\u201d',4,'Down in the dark, a few million people say \u201cyou\u2019re welcome.\u201d'],
  ['\u201cKeep me and I\u2019ll make it fun.\u201d',3,'That\u2019s a promise. They\u2019ll hold you to it.'],
  ['\u201cYou don\u2019t know what it\u2019s like up here.\u201d',-1,'It\u2019s true. It just doesn\u2019t play great.']]},
 {t:'\u201cWho\u2019s playing the dirtiest game on this ship?\u201d', c:[
  ['Name a name.',2,'You say it out loud. The producers replay it four times.'],
  ['\u201cMe, and I\u2019m not sorry.\u201d',1,'The internet makes it a T-shirt by morning.'],
  ['\u201cI\u2019m not doing that to anybody.\u201d',3,'It\u2019s a boring answer. It\u2019s also the kind people remember on vote night.']]},
 {t:'\u201cWhat do you miss about gravity?\u201d the producer asks. \u201cReal gravity.\u201d', c:[
  ['\u201cHugs that stay put.\u201d',4,'Nobody says anything on the other side of the glass for a second.'],
  ['\u201cSoup.\u201d',3,'\u201cSoup\u201d is trending within the hour.'],
  ['\u201cI\u2019m my own gravity.\u201d',3,'You didn\u2019t know you believed that until you said it.']]}
],

/* live moments inside the pod: [text, America change, what happens] */
pod: [
 {t:'The lights around your pod flash on, bright as a camera flash that won\u2019t go away. You\u2019re live.', c:[
  ['Wave like you own the place.',3,'Somewhere below, a whole living room waves back.'],
  ['Let them see you\u2019re scared.',3,'You don\u2019t hide it. People lean toward their screens.'],
  ['Turn away from the camera.',-3,'All America gets is the back of your head.']]},
 {t:'Nete\u2019s hologram flickers on inside your pod. \u201cHow are you doing out there?\u201d', c:[
  ['\u201cUhhhh, I\u2019m trying my best, Nete.\u201d',4,'He smiles. So does everybody at home.'],
  ['\u201cNever better.\u201d You are upside down.',3,'You drift into frame feet first. It\u2019s perfect television.'],
  ['\u201cAsk me when it\u2019s over.\u201d',0,'\u201cFair enough,\u201d says Nete, and moves on.']]},
 {t:'In the next pod, {foe} is putting on a show.', c:[
  ['Cheer for them.',3,'You\u2019re the only two people in the world who know how this feels.'],
  ['Out-perform them.',2,'You do a slow zero-gravity spin. The crew loses it.'],
  ['Mouth \u201cgood luck.\u201d They won\u2019t need it.',0,'The camera catches it. The camera catches everything.']]},
 {t:'\u201cTell America,\u201d says Nete, \u201cwhy they should save you.\u201d', c:[
  ['\u201cBecause I\u2019m not done.\u201d',4,'Three words. You felt them land from orbit.'],
  ['\u201cBecause you want to see what I do next.\u201d',3,'They do. They really do.'],
  ['\u201cBecause {foe} is lying to all of you.\u201d',-1,'Through the glass, you see the whole couch sit up.',{scheme:1}]]},
 {t:'Somebody walks up to your side of the glass and mouths, \u201cIt will be okay.\u201d', c:[
  ['Put your hand on the glass.',4,'They put theirs on the other side. That\u2019s the shot of the night.'],
  ['Mouth back, \u201cWill it?\u201d',2,'They don\u2019t have an answer. It\u2019s still nice that they came.'],
  ['Pretend you didn\u2019t see.',-1,'They stand there a second longer, then go sit down.']]}
],

speeches: [
 ['\u201cI came up here scared. I\u2019m still scared. I stayed anyway.\u201d',7,'heart'],
 ['\u201cI lied, I schemed, and I told you about it. You had a great time.\u201d',5,'scheme'],
 ['\u201cI didn\u2019t win this alone. Look at who\u2019s sitting next to me.\u201d',6,'trust'],
 ['\u201cYou don\u2019t have to save me. But wouldn\u2019t it be fun?\u201d',5,'fun']
],

up: ['screaming. SCREAMING.','ok I\u2019m voting for this one','my whole house just clapped','protect them at all costs','this is why I pay for the ship cam','I felt that in my chest'],
down: ['oh no. oh honey no','I\u2019m changing my vote','the way I put my phone down','that was not it','my mom just said \u201cwell\u201d','yikes from orbit'],

endings: {
 sweet:  ['America\u2019s Sweetheart','They didn\u2019t vote for your game. They voted for you, like somebody they\u2019d known for years. Your pod comes home to a crowd.','Win with America wrapped around your finger.'],
 master: ['The Mastermind','You made promises. You broke them in high definition. They loved every second and handed you ten million dollars for it.','Win dirty.'],
 float:  ['The One Who Floats','Pod after pod after pod, they kept trying to launch you. America kept saying no.','Win after America saves you three times.'],
 gravity:['Your Own Gravity','No deals. No orbiting anybody else. You won this as exactly who you are.','Win without making a single deal.'],
 quiet:  ['Nobody Saw You Coming','Everybody was watching somebody else. Then there was only one player left standing, and it was you.','Win by the skin of your teeth.'],
 second: ['So Close','Eight players went up. Two of you were left. You can still hear the number they read out.','Lose at the very last vote.'],
 third:  ['Final Three','You could see the end of the game from your pod. You just couldn\u2019t reach it.','Make it to the last night.'],
 first:  ['First One Out','Somebody has to be first. Now your name is the answer to a trivia question forever.','Oh, you\u2019ll find this one.'],
 blind:  ['Blindsided','It wasn\u2019t the other side. You had a deal. You watched them sit on that couch and look at their shoes.','Get put in the pod by somebody you had a deal with.'],
 karma:  ['Karma Has an Orbit','You broke a deal. It went all the way around the Earth and came back for you.','Break a promise and pay for it.'],
 show:   ['The Showmance','You didn\u2019t win the ten million. There\u2019s somebody waiting at the landing site, though, and they brought flowers.','Fall for somebody on live TV.'],
 match:  ['The Matchmaker','Lora and Jonah are holding hands on national television and it is your fault. America will never forget you for it.','Get two people to stop being weird about each other.'],
 gone:   ['Gone Too Soon','You were just getting good at this. Down on Earth, your fans are already demanding a second chance.','Leave somewhere in the middle.'],
 bug:    ['The Lightning Bug','You caught every little light on the ship. Your light is never too bright.','Tap the little golden lights. All three in one season.']
}
};
