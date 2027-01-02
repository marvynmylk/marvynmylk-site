/* Reality Check, the show's own site. Every word people read lives here.
   Rules: the site speaks as the show. No book talk except the hidden channel and the last lines of the footer.
   Spoiler-free: never say who won Lora and Kelly's vote, never say what the eye colors mean. */
window.RCW={
cast:{
 lora:{n:'Lora',age:23,from:'Huntsville, Alabama',t:'A',job:'Lives in her parents’ pool house',bag:'A blindfold. She says it’s for sleeping.',line:'Is the camera still on me?'},
 ruby:{n:'Ruby',age:35,from:'Chicago, Illinois',t:'A',job:'Used to be a soldier. Now she runs focus groups.',bag:'One deck of cards. Nobody has beaten it.',line:'You smile first. Most people do, when they lie.'},
 alan:{n:'Dr. Alan',age:59,from:'Austin, Texas',t:'A',job:'Teaches stars in the morning and God in the afternoon',bag:'Nine pounds of oatmeal',line:'Both can be true.'},
 spencer:{n:'Spencer',age:29,from:'Little Rock, Arkansas',t:'A',job:'Builds worlds inside his Flip Helmet',bag:'A blanket fort. Some assembly required.',line:'Are we friends, or are we show friends?'},
 jonah:{n:'Jonah',age:23,from:'Centerville, Tennessee',t:'P',job:'Electrical lineman',bag:'His mom’s biscuit recipe, in her handwriting',line:'Heights never got to me. People do.'},
 trianna:{n:'Trianna',age:22,from:'Denver, Colorado',t:'P',job:'Marketing intern',bag:'Seven friendship bracelets. There are seven of you.',line:'We’re basically sisters.'},
 howie:{n:'Howie',age:49,from:'Cocoa Beach, Florida',t:'P',job:'Tightens bolts on launch pads',bag:'A wrench. A second wrench.',line:'Whose side are you on?'},
 kelly:{n:'Kelly',age:27,from:'Los Angeles, California',t:'P',job:'Content creator',bag:'Lipstick, and a mirror the size of a door',line:'Off doesn’t pay.'}
},
/* The ship. Each room has a few little scenes. [who, line]; '' is what the camera sees. */
rooms:{
 deck:{n:'The deck',bg:'deck',go:['cut','Go to the Cutting Room'],scenes:[
  {who:['alan','lora'],l:[['alan','Look there. Just past the edge.'],['lora','A satellite?'],['alan','Satellites don’t blink back.'],['alan','I’ve counted it every night. It blinks seven times, and then it stops.'],['lora','Huh.'],['','Lora turns around so the camera can’t see her face.']],key:7},
  {who:['jonah'],l:[['','Jonah is waving at the Earth.'],['jonah','Somebody’s up a pole down there right now.'],['','He keeps waving for four minutes.']]},
  {who:['kelly','alan'],l:[['kelly','Is this my good side?'],['alan','The Earth?'],['kelly','Dr. Alan. Be serious.']]}]},
 kitchen:{n:'The kitchen',bg:'kitchen',go:['net','Play Loose Cargo'],scenes:[
  {who:['howie','spencer'],l:[['howie','Who took my wrench?'],['spencer','Which one?'],['howie','Don’t you talk about the other one.']]},
  {who:['ruby','jonah'],l:[['jonah','Ma’am, is this dough supposed to move?'],['ruby','We’re spinning. Everything’s supposed to move.'],['jonah','It’s on the ceiling now.'],['ruby','Then it’s done.']]},
  {who:['alan'],l:[['','Dr. Alan has made oatmeal for eight.'],['alan','Anybody?'],['','He eats one bowl. Then he sets out seven spoons, just in case.']]}]},
 living:{n:'The living room',bg:'living',go:['save','Vote on what you just saw'],scenes:[
  {who:['trianna','kelly','howie'],l:[['trianna','I’d never say anything about Ruby.'],['kelly','Say it anyway.'],['trianna','Okay, so.'],['howie','She’s behind you.'],['','She is not behind her. Howie is almost smiling.']]},
  {who:['spencer','lora'],l:[['spencer','Password for the fort?'],['lora','Is it “password”?'],['spencer','…You can come in, but I’m changing it.']]},
  {who:['jonah','lora'],l:[['','They’re on opposite ends of the couch. Different teams.'],['','It’s a very small couch.'],['jonah','You cold?'],['lora','No.'],['','He gets her a blanket. She takes it.']]}]},
 situation:{n:'The Situation Room',bg:'situation',go:['signal','Play Mission Signal'],scenes:[
  {who:['ruby','spencer'],l:[['ruby','One name from their team. One name from ours.'],['spencer','Can I write nobody?'],['ruby','No.'],['spencer','Can I write Howie?'],['ruby','There you go.']]},
  {who:['trianna','howie'],l:[['howie','Who are you voting for?'],['trianna','I’m so torn.'],['','She wrote it down an hour ago.']]}]},
 diary:{n:'The Diary Room',bg:'diary',go:['cut','See what the editors do with this'],scenes:[
  {who:['kelly'],l:[['kelly','Everybody thinks I’m not paying attention.'],['kelly','I love that for me.']]},
  {who:['lora'],l:[['lora','Do I have to look at the lens?'],['','A voice says something the microphone doesn’t catch.'],['lora','Okay. What if I just talk?']]},
  {who:['alan'],l:[['alan','I’d like to apologize for the oatmeal.'],['alan','Not for the taste. For the amount.']]}]},
 pods:{n:'The pods',bg:'space',go:['dock','Play Dock the Pod'],scenes:[
  {who:[],l:[['','Two glass pods. No seats.'],['','After the vote, two players float in here and wait.'],['','One pod comes back inside.']]},
  {who:['howie'],l:[['','Howie is checking every bolt on a pod that might be his.'],['howie','Somebody has to.']]}]}
},
/* The Cutting Room. ok = the sentence the producer wants, lower case, no punctuation. Words must stay in order. */
cuts:[
 {who:'kelly',say:'I can’t stand it when people are mean to Dr. Alan.',want:'Kelly can’t stand Dr. Alan.',ok:['i can’t stand dr alan'],aired:'Dr. Alan stopped saving Kelly a seat at breakfast. She has no idea why.'},
 {who:'howie',say:'I broke my back fixing this ship. Nobody even noticed.',want:'Howie wrecked the ship.',ok:['i broke this ship'],aired:'By morning, forty thousand people want Howie in a pod. He’s under the floor, fixing your air.'},
 {who:'ruby',say:'If anybody is still hungry, I will end up cooking for all of you.',want:'Ruby threatens everybody.',ok:['i will end all of you'],aired:'They played it twice, with a drum. She made soup.'},
 {who:'jonah',say:'I don’t know if you can tell, but I miss my mom something awful.',want:'Jonah doesn’t miss his mom.',ok:['i don’t miss my mom'],aired:'His mom watches the show with the sound all the way up. She heard it.'},
 {who:'alan',say:'Some nights I hate how quiet it gets. I love every person on this ship.',want:'Dr. Alan hates everybody.',ok:['i hate every person on this ship'],aired:'His students made shirts. They’re not nice shirts.'},
 {who:'trianna',say:'I would never tell you my tears are fake. I cry at dog food commercials!',want:'Trianna’s tears are fake.',ok:['my tears are fake','i tell you my tears are fake'],aired:'You got that one right by accident.'},
 {who:'spencer',say:'I’m not here to lie. I came to hang out with my friends.',want:'Spencer lies to his friends.',ok:['i’m here to lie to my friends','i’m here to lie with my friends'],aired:'He asked why nobody came to the fort tonight.'},
 {who:'lora',say:'I am not a monster.',want:'You already know.',ok:['i am a monster'],aired:'It only took one cut.',key:2}
],
cutNo:['Needs more trouble.','That’s almost nice. Nobody watches nice.','Closer. I can still tell they’re a good person.','It has to sound like they really said it.'],
/* Save One. a and b are on the ballot; fool = the one the edit wants you to save. */
votes:[
 {a:'ruby',b:'howie',clip:['Ruby takes the last plate of food and walks out.','Howie washes dishes by himself.'],fool:'howie',un:'Ruby carried that plate to Spencer, who skipped lunch. Howie’s by himself because he told everybody to get out of his kitchen.'},
 {a:'kelly',b:'alan',clip:['Kelly holds up a camera and grins.','Dr. Alan is wiping away tears.'],fool:'alan',un:'He’d just seen his first comet with his own eyes. He asked her to film it for his students.'},
 {a:'trianna',b:'spencer',clip:['Trianna opens her arms for a hug.','Spencer backs away from her.'],fool:'trianna',un:'Ten minutes before, she told the whole couch that Spencer should go next. He was behind the door.'},
 {a:'howie',b:'jonah',clip:['Howie slams a wrench down and yells.','Jonah walks out without a word.'],fool:'howie',un:'No trick this time. Howie was just mad. It was about a spoon.',hon:1},
 {a:'ruby',b:'trianna',clip:['Ruby shuts a door in Trianna’s face.','Trianna is crying in the hall.'],fool:'trianna',un:'Ruby was changing her shirt. Trianna stubbed her toe on the door.'},
 {a:'lora',b:'kelly',clip:['Lora has her eyes shut. She won’t say why.','Kelly blows the camera a kiss.'],fool:'',un:'There’s no uncut version of this one. Somebody erased it.'}
],
quiz:[
 ['The door to the next room is stuck.',['I find out why.','A'],['I get a shoulder on it.','P']],
 ['Your friend is about to say something dumb on live TV.',['I change the subject before they get there.','A'],['I say something dumber, so nobody notices.','P']],
 ['There’s one cookie left.',['I have a plan for that cookie.','A'],['I’m standing in front of that cookie.','P']],
 ['Somebody lied about you.',['I wait. Then I bring receipts.','A'],['I go find them. Now.','P']],
 ['It’s 3 a.m. on the ship. Where are you?',['Awake, drawing a map of who talks to who.','A'],['Awake, sitting outside a friend’s door.','P']]
],
teams:{A:{n:'Architects',who:'Lora, Ruby, Dr. Alan and Spencer',say:'You see how things fit together. People forget you’re in the room, and then you’ve won.'},P:{n:'Protectors',who:'Jonah, Trianna, Howie and Kelly',say:'You stand in front of things. People feel better when you walk in, unless they’re on the other team.'}},
/* TV. Each channel cycles through its lines over a drawing. */
tv:{
 3:{n:'Tonight on Reality Check',l:['Eight players went up.','One ship. Nowhere to hide.','Every round, America votes to save a player.','Whoever you don’t save comes home.','Tonight. Bring snacks.']},
 4:{n:'A word from Flip Helmet',l:['Tired of your living room?','Flip the visor. Now it’s a beach.','Tired of your family?','Flip the visor. Now they’re dolphins.','Flip Helmet. Nobody has to agree on what’s real.']},
 6:{n:'Orbit Weather',l:['Good evening from two hundred miles up.','Tonight: dark, over about half of it.','Tomorrow: light, over the other half.','If you’re in Ohio, somebody up here says hi.','Back to you, Earth.']},
 8:{n:'Tighten Up with Howie',l:['This is a bolt.','This is a loose bolt.','(Howie looks at the loose bolt for nine seconds.)','Now it’s a bolt.','Next week: a different bolt.']},
 9:{n:'The one nobody scheduled',film:1,l:['This came in on its own.','Nobody at the station will say who made it.']},
 11:{n:'Good Morning, Gravity',l:['We’re here with Nete Charles, who made the show!','“Good morning. I’m a hologram. I can’t have the coffee.”','Nete, is it true they’re watched every second?','“So are you, when you’re on my show.”','Ha ha! We’ll be right back.']},
 12:{n:'The trailer',yt:'DdQD5gXxRo8',l:['Opens on YouTube']}
}
};
