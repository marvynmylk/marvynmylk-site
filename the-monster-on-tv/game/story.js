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
  ['\u201cYou first.\u201d',0,0,'\u201cMove out of my parents\u2019 pool house.\u201d She thinks about it. \u201cThen buy the pool.\u201d',{eye:'green'}]]},
 {at:'deck',t:'\u201cFind Alabama,\u201d Lora says, nose against the glass. \u201cFirst one to find it does the other\u2019s dishes.\u201d', c:[
  ['Point at it right away.',1,2,'\u201cThat\u2019s Georgia,\u201d she says, green all over. You\u2019re on dishes.',{eye:'green'}],
  ['\u201cThat one. With the lights.\u201d',2,2,'She goes quiet. \u201cThat\u2019s Huntsville,\u201d she says. \u201cThat\u2019s home.\u201d Her eyes go blue.',{eye:'blue'}],
  ['Let her win.',2,1,'\u201cYou let me win.\u201d She\u2019s smiling so hard it glows.',{eye:'green'}]]},
 {at:'kitchen',t:'Lora is hiding behind the fridge door. \u201cIs the camera still on me?\u201d', c:[
  ['\u201cYes. Give it something good.\u201d',1,3,'She pops out with a carrot like a microphone. You both sing to it. Badly.',{eye:'green'}],
  ['Stand in front of the lens.',3,-1,'Ten seconds of the back of your shirt, live, worldwide. She lets out a breath. \u201cThank you.\u201d'],
  ['\u201cIt\u2019s always on you.\u201d',-1,0,'\u201cYeah,\u201d she says to the lettuce. Soft red.',{eye:'soft'}]]},
 {at:'living',t:'\u201cIf your feelings showed on your face like mine do,\u201d Lora asks, \u201cwhat would everybody know right now?\u201d', c:[
  ['\u201cThat I\u2019m terrified.\u201d',2,3,'\u201cYellow,\u201d she says gently. \u201cYou\u2019d be yellow. It\u2019s not a bad color.\u201d',{eye:'green'}],
  ['\u201cThat I\u2019m having the time of my life.\u201d',1,2,'\u201cGreen, then.\u201d Hers go green too, like yours were catching.',{eye:'green'}],
  ['\u201cThat I\u2019m lying to somebody.\u201d',0,2,'She stares at you. \u201cIs it me?\u201d The yellow comes up fast.',{eye:'yellow',scheme:1}]]},
 {at:'deck',t:'Lora whispers to herself, eyes closed. \u201cIf you just breathe.\u201d She doesn\u2019t know you\u2019re there.', c:[
  ['Breathe with her.',3,2,'In. Out. When she opens her eyes, there\u2019s no glow at all. She looks surprised to see you, then glad.'],
  ['Back out quietly.',1,1,'The door hisses anyway. \u201cYou can stay,\u201d she says.'],
  ['\u201cDoes that work?\u201d',0,1,'\u201cIt did,\u201d she says, and here comes the red.',{eye:'soft'}]]}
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
  ['\u201cYou.\u201d',-1,1,'Ruby laughs so hard the whole room stops. It is not a friendly laugh.']]},
 {at:'living',t:'\u201cTwo truths and a lie,\u201d says Ruby. \u201cI\u2019ve jumped out of a plane. I\u2019ve cried at a commercial. I\u2019ve lost at cards.\u201d', c:[
  ['\u201cYou\u2019ve never lost at cards.\u201d',2,2,'She lays down an ace nobody dealt her. \u201cCorrect.\u201d'],
  ['\u201cYou\u2019ve never cried at a commercial.\u201d',1,2,'\u201cIt had a dog in it,\u201d she says, and dares you to say one more word.'],
  ['\u201cYou\u2019ve never jumped out of a plane.\u201d',-1,1,'\u201cBabe,\u201d says Ruby, \u201cit was a Tuesday.\u201d']]},
 {at:'deck',t:'\u201cEverybody\u2019s watching the pods,\u201d says Ruby. \u201cNobody\u2019s watching the door. What does that tell you?\u201d', c:[
  ['\u201cPeople are scared of the wrong thing.\u201d',2,2,'She nods once. You feel like you just got a medal.'],
  ['\u201cThat there\u2019s a door?\u201d',1,2,'She laughs so suddenly that she has to hold the rail.'],
  ['\u201cThat you\u2019re planning something.\u201d',0,1,'\u201cAlways,\u201d says Ruby, and pats your cheek.',{scheme:1}]]},
 {at:'kitchen',t:'Ruby slides a deck of cards across the counter. \u201cLoser tells America their most embarrassing story.\u201d', c:[
  ['Play to win.',1,2,'You lose anyway. Your middle school talent show is now a national event.'],
  ['Lose on purpose.',2,3,'She knows. She lets you have your moment, then tells one of her own.'],
  ['\u201cI don\u2019t gamble.\u201d',-1,0,'\u201cYou\u2019re on a spaceship for ten million dollars,\u201d says Ruby.']]},
 {at:'living',t:'Ruby catches somebody making fun of Dr. Alan\u2019s snoring. She looks at you. \u201cYou going to say something, or am I?\u201d', c:[
  ['Say something.',3,3,'Your voice shakes, but you say it. Ruby doesn\u2019t have to stand up. She looks proud.'],
  ['\u201cYou\u2019re scarier.\u201d',1,2,'\u201cTrue,\u201d she says, and stands up. The room gets very polite.'],
  ['\u201cIt is pretty loud, though.\u201d',-2,0,'She doesn\u2019t raise her voice. \u201cNot the point.\u201d It\u2019s worse than yelling.']]}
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
  ['Grab the napkin.',-2,2,'\u201cExcuse me!\u201d It rips. Half of America rewinds to read it.',{scheme:1}]]},
 {at:'living',t:'\u201cSuppose,\u201d says Dr. Alan, \u201cthat you win. Who are you the morning after?\u201d', c:[
  ['\u201cSame person. Better couch.\u201d',2,2,'\u201cHa!\u201d It bursts out of him. He writes it down for class.'],
  ['\u201cI hope I\u2019m kinder.\u201d',2,3,'He takes off his glasses and cleans them for a while. \u201cFull marks,\u201d he says.'],
  ['\u201cRich.\u201d',0,1,'\u201cThat\u2019s a what,\u201d he says. \u201cI asked who.\u201d']]},
 {at:'deck',t:'Dr. Alan is naming moons. \u201cIf you could name one, what would you call it?\u201d', c:[
  ['Name it after somebody you love.',2,3,'He repeats the name out loud, carefully, like it\u2019s already on a map.'],
  ['\u201cMoon Two.\u201d',0,2,'\u201cI\u2019ve graded worse,\u201d he says.'],
  ['Name it after him.',2,1,'\u201cOh, no, no.\u201d He\u2019s pink to the ears. \u201cSay it once more?\u201d']]},
 {at:'kitchen',t:'Dr. Alan has made oatmeal for everybody. Nobody\u2019s eating it. He\u2019s pretending not to notice.', c:[
  ['Eat a whole bowl.',3,2,'It\u2019s like eating a wet sweater. \u201cDelicious,\u201d you say. He makes you another.'],
  ['\u201cDid you try salt?\u201d',1,1,'\u201cSalt!\u201d he says, as though you\u2019d discovered a comet.'],
  ['Slide it to Howie.',-1,3,'Howie eats it without looking up. \u201cGood,\u201d says Howie. You\u2019re all stunned.',{need:'howie'}]]},
 {at:'living',t:'\u201cDo you believe in luck?\u201d asks Dr. Alan. \u201cI teach stars in the morning and God in the afternoon, and I still don\u2019t know.\u201d', c:[
  ['\u201cI\u2019m here, aren\u2019t I?\u201d',1,2,'\u201cSo you are,\u201d he says. \u201cSo are we all. How strange.\u201d'],
  ['\u201cI believe in people.\u201d',2,3,'He looks up at the camera. \u201cI hope they heard that,\u201d he says.'],
  ['\u201cI believe in math.\u201d',1,0,'\u201cThen you\u2019ve seen the vote totals,\u201d he says. Neither of you laughs.']]}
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
  ['\u201cMe.\u201d',-1,1,'\u201cBold.\u201d He writes something down in the air. In the helmet, it stays there.',{scheme:1}]]},
 {at:'living',t:'\u201cQuick,\u201d says Spencer, \u201cyou can have one superpower, but it only works on this ship.\u201d', c:[
  ['\u201cReading minds.\u201d',1,2,'\u201cEverybody says that until they read Trianna\u2019s,\u201d he says, and shudders.'],
  ['\u201cTurning off the cameras.\u201d',2,1,'\u201cOh, that\u2019s good.\u201d The camera above you buzzes like it\u2019s offended.'],
  ['\u201cMaking better oatmeal.\u201d',1,3,'He high-fives you. In the helmet, apparently, there are fireworks.']]},
 {at:'kitchen',t:'Spencer hasn\u2019t taken the helmet off in two days. He says it\u2019s for work. It\u2019s not for work.', c:[
  ['\u201cWhat\u2019s the ship like in there?\u201d',2,1,'\u201cSame,\u201d he says. \u201cBut everybody likes me.\u201d Then, fast: \u201cThat was a joke.\u201d'],
  ['\u201cCome eat with us.\u201d',3,3,'The visor goes up. He blinks a lot. He has two helpings.'],
  ['Knock on the helmet.',-1,2,'\u201cOccupied,\u201d says the helmet.']]},
 {at:'deck',t:'\u201cI ran it,\u201d says Spencer. \u201cA thousand pretend seasons. Want to know how many times you win?\u201d', c:[
  ['\u201cTell me.\u201d',1,2,'\u201cMore than you\u2019d think,\u201d he says. \u201cLess than you\u2019d like.\u201d'],
  ['\u201cNo. I want to be surprised.\u201d',2,3,'He deletes it, right there, with a flick of his hand. \u201cRespect.\u201d'],
  ['\u201cHow many times do you win?\u201d',1,1,'He gets very busy with a strap.']]},
 {at:'living',t:'Spencer is building a blanket fort against the glass. In space. At twenty-nine.', c:[
  ['Get in the fort.',2,3,'It holds two people, a flashlight and a surprising number of secrets.'],
  ['Improve the fort.',3,2,'You add a door. He salutes. You are now co-founder.'],
  ['\u201cThey\u2019re going to use this in your exit video.\u201d',-1,1,'\u201cWorth it,\u201d says a voice from under the blankets.']]}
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
  ['\u201cStay in the game with me.\u201d',1,2,'He turns to look at you. \u201cWith you, huh?\u201d The Earth keeps turning.',{flirt:1}]]},
 {at:'kitchen',t:'Jonah has never made biscuits without his mom on the phone. There\u2019s flour on the ceiling. \u201cDon\u2019t say anything.\u201d', c:[
  ['Eat one.',2,2,'It\u2019s hard as a hockey puck. \u201cMy compliments to your mother,\u201d you say. He laughs till he has to sit down.'],
  ['\u201cMove over. Let me help.\u201d',3,2,'The second batch rises. So does he, about two inches.'],
  ['\u201cYou\u2019ve got a little something on your beard.\u201d',1,3,'You brush the flour off. Neither of you moves for a second.',{flirt:1}]]},
 {at:'living',t:'\u201cYou ever have friends you weren\u2019t sure were your friends?\u201d Jonah asks. He says it to the floor.', c:[
  ['\u201cYeah. For years.\u201d',3,3,'He looks up. \u201cMe too,\u201d he says, and it sounds like putting something heavy down.'],
  ['\u201cGet better friends.\u201d',1,1,'\u201cWorking on it,\u201d he says, and nudges your boot with his.'],
  ['\u201cIs this about the show?\u201d',0,0,'\u201cEverything\u2019s about the show,\u201d he says. That\u2019s not what he meant.']]},
 {at:'deck',t:'Jonah is humming something slow. When he sees you, he stops. \u201cSorry. Habit.\u201d', c:[
  ['\u201cKeep going.\u201d',2,3,'He does. By morning a million people are humming it, too.'],
  ['Hum along.',3,2,'You\u2019re both flat. It\u2019s kind of beautiful.'],
  ['\u201cYou should do that on vote night.\u201d',0,2,'\u201cI\u2019d rather get launched,\u201d he says, meaning it.']]},
 {at:'living',only:'lora',t:'Lora laughs at something across the room. Jonah smiles before he can stop himself. Then he sees you seeing it.', c:[
  ['\u201cI saw nothing.\u201d',2,1,'\u201c\u2019Preciate you,\u201d he mumbles into his coffee.'],
  ['\u201cGo sit with her.\u201d',2,3,'He stands up. He sits down. He stands up. He goes. Somewhere, a couch full of people cheers.',{match:1}],
  ['\u201cYou\u2019re going to get yourself voted out.\u201d',-1,1,'\u201cMight be,\u201d says Jonah. He\u2019s still smiling.']]}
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
  ['\u201cTeach me how to do that.\u201d',2,0,'\u201cThink about your phone being dead,\u201d she whispers. It works.',{scheme:1}]]},
 {at:'kitchen',t:'\u201cOkay, rank everybody,\u201d says Trianna. \u201cPrettiest to scariest. I won\u2019t tell.\u201d', c:[
  ['Put her first on both lists.',2,2,'She gasps. She\u2019s thrilled. She tells everyone within the hour.'],
  ['\u201cI\u2019m not doing that.\u201d',-1,3,'\u201cBoring,\u201d she sings. Down on Earth, a lot of people don\u2019t think so.'],
  ['Whisper a completely fake list.',0,2,'By dinner, three people are mad at you and one is flattered.',{scheme:1}]]},
 {at:'living',t:'\u201cYou\u2019d tell me if people were talking about me,\u201d says Trianna. \u201cRight?\u201d', c:[
  ['\u201cThey are. Want to know what they\u2019re saying?\u201d',1,2,'For one second the smile goes out. \u201cNo,\u201d she says. \u201cYes. No.\u201d'],
  ['\u201cNobody\u2019s saying anything.\u201d',1,-1,'She pats your knee. She knows. You know she knows.'],
  ['\u201cWhat would you want them to say?\u201d',3,3,'She opens her mouth and nothing comes out. \u201cHuh,\u201d says Trianna, very quietly.']]},
 {at:'deck',t:'Trianna is practicing her winner\u2019s speech to the window. She spots your reflection. \u201cHow long have you been there?\u201d', c:[
  ['\u201cDo the crying part again.\u201d',1,3,'She does. It\u2019s honestly very good.'],
  ['\u201cYou forgot to thank me.\u201d',2,2,'\u201cAnd I\u2019d like to thank my best friend,\u201d she says, without missing a beat, \u201cwhoever that ends up being.\u201d'],
  ['\u201cLong enough.\u201d',-1,1,'You can hear her adding you to a list.']]},
 {at:'living',t:'\u201cI never learned anything at my internship,\u201d Trianna says out of nowhere. \u201cI told everyone it was my boss\u2019s fault.\u201d', c:[
  ['\u201cWas it?\u201d',2,2,'A very long pause. \u201cSome of it,\u201d she says.'],
  ['\u201cWhat do you want to learn?\u201d',3,2,'\u201cHow to be good at something,\u201d she says, then looks at the camera like it tricked her.'],
  ['\u201cYou\u2019re good at this.\u201d',2,1,'\u201cI am, aren\u2019t I?\u201d The smile\u2019s back, but smaller. You think it\u2019s a real one.']]}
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
  ['Laugh it off.',0,0,'You laugh. He doesn\u2019t.']]},
 {at:'living',t:'Howie has drawn a line down the middle of the couch with tape. \u201cTeams,\u201d he explains.', c:[
  ['Sit exactly on the line.',0,3,'He stares at you for eleven minutes. America times it.'],
  ['Sit on your side.',2,-1,'He nods. It\u2019s the friendliest thing he\u2019s done all week.'],
  ['Peel up the tape.',-2,3,'The sound it makes is enormous.']]},
 {at:'deck',t:'\u201cI\u2019ve bolted down forty of these things,\u201d says Howie, tapping the hull. \u201cNever been up in one.\u201d', c:[
  ['\u201cWas it worth it?\u201d',2,2,'He looks at the Earth for a while. \u201cAsk me when I\u2019m paid,\u201d he says, but softly.'],
  ['\u201cIs this one bolted right?\u201d',1,2,'He doesn\u2019t answer. He goes and gets his wrench.'],
  ['\u201cYou must be proud.\u201d',2,1,'His jaw works. \u201cSomebody ought to be,\u201d he says.']]},
 {at:'kitchen',t:'Howie is losing an argument with the coffee machine.', c:[
  ['Fix it for him.',1,1,'\u201cI had it,\u201d he says. He did not have it.'],
  ['Hand him a wrench.',3,2,'His whole face changes. Ten minutes later the coffee tastes like metal and victory.'],
  ['Film it with your eyes. Remember it forever.',0,3,'No need. Four cameras got it.']]},
 {at:'living',t:'\u201cYou talk to everybody,\u201d says Howie. \u201cBoth sides. How\u2019s a man supposed to trust that?\u201d', c:[
  ['\u201cBecause I\u2019d talk to you, too.\u201d',2,2,'He chews on that. \u201cHm,\u201d he says. For Howie, that\u2019s a speech.'],
  ['\u201cYou\u2019re not.\u201d',0,2,'\u201cLeast you said it,\u201d says Howie.'],
  ['\u201cI\u2019m only really on yours.\u201d',2,-1,'He believes you. That might be a problem later.',{scheme:1}]]}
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
  ['\u201cShouldn\u2019t we be strategizing?\u201d',0,0,'\u201cWe are,\u201d says Kelly, chewing. \u201cPeople vote for fun.\u201d']]},
 {at:'living',t:'\u201cBest dressed in a jumpsuit,\u201d Kelly announces. \u201cIt\u2019s a contest. I\u2019m the judge. I\u2019m also winning.\u201d', c:[
  ['Walk the runway.',1,3,'You trip on the vacuum hose. Ten out of ten.'],
  ['\u201cGive it to Dr. Alan.\u201d',2,3,'He takes a bow in his socks. Kelly wipes away a real tear.',{need:'alan'}],
  ['\u201cWe\u2019re all wearing the same thing.\u201d',0,0,'\u201cAnd yet,\u201d says Kelly, looking you up and down.']]},
 {at:'deck',t:'Kelly\u2019s not smiling. It takes you a second to work out what\u2019s different about her face.', c:[
  ['Sit down next to her.',3,2,'She leans her head on your shoulder. \u201cDon\u2019t tell anybody I have an off button,\u201d she says.'],
  ['\u201cWant to talk about it?\u201d',2,2,'\u201cThey pay me to look like I don\u2019t need to,\u201d she says. Then she does anyway.'],
  ['\u201cThe light\u2019s hitting you really nicely.\u201d',1,3,'The smile comes back, slow and crooked. \u201cYou\u2019re trouble,\u201d says Kelly.',{flirt:1}]]},
 {at:'kitchen',t:'\u201cWhat\u2019s your brand?\u201d Kelly asks you. \u201cEverybody up here has one. You\u2019ve got about a week to pick yours.\u201d', c:[
  ['\u201cHonest.\u201d',1,3,'\u201cOoh, risky,\u201d she says. \u201cI love it. Don\u2019t mess it up.\u201d'],
  ['\u201cMysterious.\u201d',1,1,'\u201cThen why are you holding a corn dog?\u201d she asks.'],
  ['\u201cI\u2019m a person, not a brand.\u201d',2,2,'She points at you. \u201cSee, that. That\u2019s a great brand.\u201d']]},
 {at:'living',t:'Kelly teaches the couch a dance. The ship\u2019s spin makes everybody lean left.', c:[
  ['Learn the dance.',2,3,'By morning, half the country is dancing it at the same tilt.'],
  ['Make up your own.',1,3,'Yours is worse. Yours is the one that catches on.'],
  ['Work the lights for her.',2,1,'You flick the switch on the beat. She blows you a kiss.']]}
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
  ['\u201cI\u2019m my own gravity.\u201d',3,'You didn\u2019t know you believed that until you said it.']]},
 {t:'\u201cFinish the sentence,\u201d says the producer. \u201cPeople at home think I\u2019m\u2026\u201d', c:[
  ['\u201c\u2026nicer than I am.\u201d',2,'The producer coughs. It\u2019s a laugh. You got a laugh out of the wall.'],
  ['\u201c\u2026not going to last.\u201d',4,'\u201cAnd?\u201d \u201cAnd I\u2019m still sitting here.\u201d'],
  ['\u201c\u2026related to them. I look like everybody\u2019s cousin.\u201d',3,'Forty thousand people write in to say you do.']]},
 {t:'\u201cWho would you trust with your phone?\u201d', c:[
  ['\u201cUnlocked? Nobody.\u201d',3,'That might be the most relatable thing anybody\u2019s said this season.'],
  ['\u201cMy mom.\u201d',4,'Your mom, wherever she is, tells the whole street.'],
  ['\u201cYou. You\u2019ve already seen everything.\u201d',2,'A long silence from the wall. \u201cFair,\u201d it says.']]},
 {t:'\u201cTen million dollars. First thing you buy.\u201d', c:[
  ['\u201cA house for somebody who isn\u2019t me.\u201d',4,'The red light blinks. You think the camera operator is crying.'],
  ['\u201cSomething with no buttons, screens or lasers.\u201d',3,'A chair. You describe a chair for four minutes.'],
  ['\u201cRevenge.\u201d',0,'You\u2019re joking. The edit does not make it look like you\u2019re joking.',{scheme:1}]]},
 {t:'\u201cSomebody told us you\u2019ve been saying one thing and doing another.\u201d', c:[
  ['\u201cWho told you?\u201d',0,'\u201cSo it\u2019s true,\u201d says the wall.'],
  ['\u201cI have. I feel bad about it.\u201d',3,'Honesty. In here. The producer forgets to ask the next question.'],
  ['\u201cThat\u2019s called playing the game.\u201d',1,'Half of America nods. The other half says it to their boss the next day.']]},
 {t:'\u201cWhat\u2019s the smallest thing you miss from home?\u201d', c:[
  ['\u201cRain on a roof.\u201d',4,'Down on Earth it\u2019s raining somewhere, and somebody opens a window.'],
  ['\u201cBad gas station coffee.\u201d',3,'A gas station in Kentucky puts up your picture.'],
  ['\u201cBeing bored.\u201d',2,'\u201cWe can arrange that,\u201d says the producer. They can\u2019t.']]},
 {t:'\u201cIf you could switch teams right now, would you?\u201d', c:[
  ['\u201cNo. These are my people.\u201d',3,'You surprise yourself with how fast you say it.'],
  ['\u201cAsk me after the next vote.\u201d',1,'The producer writes that down. You can hear the pen.'],
  ['\u201cI\u2019d have one team. All eight of us.\u201d',3,'\u201cThat\u2019s not a show,\u201d says the producer. \u201cI\u2019d watch it,\u201d you say.']]},
 {t:'\u201cPick one: be loved and lose, or be hated and win?\u201d', c:[
  ['\u201cLoved and lose.\u201d',4,'You mean it. That\u2019s the thing. You really mean it.'],
  ['\u201cHated and win.\u201d',-1,'\u201cWow,\u201d says the producer. So does everybody else.'],
  ['\u201cI\u2019d like to see the third option.\u201d',3,'\u201cThere isn\u2019t one,\u201d says the wall. \u201cWatch me,\u201d you say.']]},
 {t:'\u201cDo an entire diary room without talking,\u201d says the producer. \u201cWe\u2019ve got a bet.\u201d', c:[
  ['Act out the whole season so far.',4,'Your pod launch is so good they use it as the opening.'],
  ['Just stare.',2,'Three minutes. Nobody changes the channel. Nobody can.'],
  ['Fall asleep.',2,'You weren\u2019t acting. Your snore gets its own theme song.']]}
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
  ['Pretend you didn\u2019t see.',-1,'They stand there a second longer, then go sit down.']]},
 {t:'The gas jets hiss. It\u2019s only a test. Your stomach didn\u2019t know that.', c:[
  ['Laugh at yourself.',4,'It\u2019s a real laugh, a bit hysterical, and it\u2019s contagious.'],
  ['Grip the frame and breathe.',2,'In. Out. A few million people do it with you.'],
  ['Yell something that has to be bleeped.',1,'The bleep lasts four seconds. It\u2019s a proud moment.']]},
 {t:'\u201cWho\u2019s watching you at home tonight?\u201d asks Nete.', c:[
  ['Say their names.',4,'Down there, somebody stands up in front of their TV with both hands on their mouth.'],
  ['\u201cEverybody who ever told me I couldn\u2019t.\u201d',3,'You hear an \u201cohhh\u201d from the control room.'],
  ['\u201cHopefully not my boss.\u201d',3,'Your boss is, in fact, hosting a watch party.']]},
 {t:'Something small floats past your nose. It\u2019s a cracker. It\u2019s your cracker. You\u2019re live.', c:[
  ['Eat it out of the air.',4,'One bite, no hands. Bars across America lose their minds.'],
  ['Offer it to {foe} through the glass.',3,'You both reach. You can\u2019t. It\u2019s the saddest, sweetest cracker in history.'],
  ['Ignore it.',0,'It bounces off your forehead twice.']]},
 {t:'\u201cIf America saves you,\u201d says Nete, \u201cwhat will you do differently?\u201d', c:[
  ['\u201cSay thank you more.\u201d',4,'\u201cStart now,\u201d says Nete, smiling. So you do.'],
  ['\u201cNothing. It\u2019s working.\u201d',1,'Confident. Maybe a little too confident, floating in a box.'],
  ['\u201cWatch my back.\u201d',1,'Behind the glass, a few people look at their feet.',{scheme:1}]]},
 {t:'The Earth rolls by under your feet. You forget, for a second, that you\u2019re on television.', c:[
  ['Just look at it.',4,'Nobody at home says a word either.'],
  ['\u201cYou all look so small,\u201d you say. \u201cIn a nice way.\u201d',4,'It ends up on mugs.'],
  ['\u201cWhich one of you is voting for me?\u201d',2,'\u201cMe!\u201d yells a kid in Ohio, at a screen.']]},
 {t:'{foe} catches your eye through two layers of glass and starts to tear up.', c:[
  ['Tear up, too.',3,'You can\u2019t wipe your eyes. The tears just float there between you.'],
  ['Make a silly face.',4,'It works. {foe} snorts. You\u2019re both still in trouble, but you\u2019re laughing.'],
  ['Look away. This is a competition.',-2,'The camera doesn\u2019t look away.']]},
 {t:'The countdown clock is stuck. Nobody told you. You\u2019ve been smiling at a frozen number.', c:[
  ['Keep smiling. Commit.',3,'By minute two it\u2019s the funniest thing that\u2019s ever happened.'],
  ['\u201cIs this thing broken, or am I?\u201d',4,'\u201cBoth,\u201d says somebody in the control room, on a hot mic.'],
  ['Tap the glass.',1,'Tap. Tap. Tap. A nation taps back on its screens.']]},
 {t:'\u201cTell us a secret,\u201d says Nete. \u201cA small one.\u201d', c:[
  ['\u201cI still sleep with a light on.\u201d',4,'Lamps come on in windows all down the coast.'],
  ['\u201cI don\u2019t know all the rules.\u201d',3,'\u201cNobody does,\u201d says Nete, and winks.'],
  ['\u201c{foe} talks in their sleep.\u201d',-1,'{foe} mouths something through the glass. You\u2019re glad it\u2019s soundproof.',{scheme:1}]]},
 {t:'Your hair won\u2019t stay down without gravity. The camera\u2019s very close.', c:[
  ['Shake it out like a shampoo ad.',4,'Slow motion. They put it in slow motion.'],
  ['Try to flatten it.',2,'It rises again. It always rises again.'],
  ['\u201cThis is just how I look now.\u201d',3,'It\u2019s oddly moving.']]},
 {t:'\u201cSay one nice thing about {foe},\u201d says Nete.', c:[
  ['Say something true.',4,'{foe} can\u2019t hear it. {foe} can see your face, though, and that\u2019s enough.'],
  ['\u201cGreat teeth.\u201d',3,'\u201cGreat teeth,\u201d Nete repeats, delighted.'],
  ['\u201cThey\u2019ll look lovely from a distance.\u201d',0,'Half the audience gasps. The other half writes it down.',{scheme:1}]]},
 {t:'The pod speaker plays a message from home. It\u2019s only somebody saying your name.', c:[
  ['Ask them to play it again.',4,'They do. It\u2019s against the rules. Nobody complains.'],
  ['Put your hand on the speaker.',4,'You can feel it hum. So can everybody else, somehow.'],
  ['Joke that they said it wrong.',2,'Your voice cracks halfway through the joke.']]},
 {t:'There\u2019s an itch on your nose and a strap across your arm.', c:[
  ['Ask America for advice.',4,'Eleven thousand suggestions. One of them works.'],
  ['Rub your nose on the glass.',3,'There\u2019s a smudge now. It\u2019ll be in a museum someday.'],
  ['Suffer with dignity.',2,'It lasts nine seconds. It feels like a season.']]},
 {t:'\u201cDo you think you deserve to stay?\u201d asks Nete. It isn\u2019t mean. It\u2019s just a question.', c:[
  ['\u201cI think everybody here does.\u201d',3,'Behind the glass, seven people stand a little straighter.'],
  ['\u201cYes.\u201d',3,'One word. You don\u2019t decorate it.'],
  ['\u201cI don\u2019t know. I want to.\u201d',4,'You can almost feel people leaning in.']]}
],

speeches: [
 ['\u201cI came up here scared. I\u2019m still scared. I stayed anyway.\u201d',7,'heart'],
 ['\u201cI lied, I schemed, and I told you about it. You had a great time.\u201d',5,'scheme'],
 ['\u201cI didn\u2019t win this alone. Look at who\u2019s sitting next to me.\u201d',6,'trust'],
 ['\u201cYou don\u2019t have to save me. But wouldn\u2019t it be fun?\u201d',5,'fun'],
 ['\u201cSomebody down there feels like they don\u2019t fit anywhere. I\u2019m up here for you.\u201d',7,'heart'],
 ['\u201cI made promises on this ship. Ask anybody if I kept them.\u201d',6,'trust'],
 ['\u201cDid I play dirty? A little. Did you change the channel? You did not.\u201d',5,'scheme'],
 ['\u201cI\u2019d just like to say hi to my dogs.\u201d',5,'fun']
],

up: ['screaming. SCREAMING.','ok I\u2019m voting for this one','my whole house just clapped','protect them at all costs','this is why I pay for the ship cam','I felt that in my chest'],
down: ['oh no. oh honey no','I\u2019m changing my vote','the way I put my phone down','that was not it','my mom just said \u201cwell\u201d','yikes from orbit'],

/* why the vote went that way: picked to match how the season is really going */
why: {
 love: ['{n} has had the country eating out of their hand for weeks.','You could hear living rooms cheering for {n} from orbit.','People feel like they know {n}. That\u2019s who they save.'],
 close: ['A few more people picking up their phones, and it goes the other way.','Whole families split down the middle on this one.','Somewhere, somebody forgot to vote and is feeling sick about it.'],
 cold: ['America never quite warmed up to {o}.','Nobody hated {o}. They just didn\u2019t reach for the phone.','{o} played hard. America wanted to see some heart.']
},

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
