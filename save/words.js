/* Who We Saved: every word and every stranger. a and b are the two pods. v = pretend votes for the preview [a,b].
   say = what they tell us. hid = what we learn the next day. house/live = what they add to the town if they're saved.
   Nobody dies: whoever isn't saved keeps floating and can come back. Keep it non-political. */
window.WWS={
people:{
 dot:{n:'Dot',age:71,say:'I’ve fed nine thousand kids. I only hated two of them.',hid:'When a kid couldn’t pay for lunch, Dot did. She did it for 31 years and never told the school.',live:'Dot opened a diner. Nobody has seen a bill yet.'},
 rusty:{n:'Rusty',age:34,say:'I can fix anything. I broke most of it.',hid:'His ex-wife’s car keeps getting fixed overnight. She thinks it’s her brother.',live:''},
 marlene:{n:'Marlene',age:58,say:'I’ve been to 212 funerals. I knew eleven of the people.',hid:'She reads the paper and goes to the ones with no family listed. She didn’t want anybody to be alone.',live:''},
 theo:{n:'Theo',age:26,say:'I’m a doctor. Save me and I’ll save everybody else.',hid:'Theo sells phone cases at the mall. His grandma tells everyone he’s a doctor, and he’s never had the heart to stop her.',live:'Theo opened a phone case shop. His grandma’s picture is by the register.'},
 cal:{n:'Cal',age:45,say:'I don’t like people. People seem fine with it.',hid:'Every time it snows, Cal shovels the whole street before anybody’s up. If you thank him, he says it wasn’t him.',live:''},
 pepper:{n:'Pepper',age:23,say:'Everybody loves me! Ask anybody! Ask them right now!',hid:'She’s moved six times in two years. Nobody ever asked her to stay.',live:'Pepper hung flags on her house for the welcome party. It was her own party. Everybody came.'},
 june:{n:'June',age:66,say:'That’s my sister over there. Save her.',hid:'June wrote Jean a letter every Christmas for 19 years. They’re all in a shoebox. She never mailed one.',live:'June has the blue side of the house.'},
 jean:{n:'Jean',age:66,say:'Don’t you listen to June. You save June.',hid:'Before the pods, they hadn’t talked in 19 years. Jean can’t remember what it was about.',live:'Jean has the orange side. They argue about whose porch light is brighter.'},
 earl:{n:'Earl',age:80,say:'Save the kid. I’ve had my turn.',hid:'He hadn’t. Earl raised four brothers and never once left his county.',live:'Earl bought a boat. There’s no water here. He’s working on it.'},
 nico:{n:'Nico',age:19,say:'You heard him. Save me.',hid:'He’s been saying sorry to Earl through the glass ever since. He was just scared.',live:''},
 gwen:{n:'Gwen',age:39,say:'I was mean to a kid in seventh grade. I still think about it.',hid:'She looked for him for ten years so she could say sorry. She found him. He didn’t write back.',live:'Gwen runs the post office. She helps people write the letter they’ve been putting off.'},
 bell:{n:'Mr. Bell',age:61,say:'I taught for 30 years. I never had a favorite.',hid:'It was a quiet boy in seventh grade. The others laughed at him, and Mr. Bell saw it and didn’t say a word. Gwen was the one who started it.',live:''},
 stranger:{n:'She won’t say',age:'',say:'I can’t open my eyes. Please don’t ask me why.',hid:'She was scared that if you saw, you’d never let her in.',live:'She keeps her curtains shut. Last night she left them open a little.'},
 buck:{n:'Buck',age:41,say:'She’s hiding something. I’m just telling you what I see.',hid:'Buck was hiding something too. He pointed at her first so nobody would look at him.',live:'Buck built a tower so he can see who’s coming. He’s started waving at them.'}
},
days:[
 {a:'dot',b:'rusty',v:[13,10],why:[['Sam, Decatur','My lunch lady knew my name when my teacher didn’t.'],['Kay','I married a Rusty. Save the lunch lady.']]},
 {a:'marlene',b:'theo',v:[12,19],why:[['DeShawn','We need a doctor. Sorry, Marlene.'],['Lou, Tulsa','212 funerals? I’m scared of her.']],news:'Everybody’s asking if it’s too late to go back for Marlene.'},
 {a:'cal',b:'pepper',v:[14,20],why:[['Trish','He said he doesn’t like us!'],['Ben, Mobile','I’m a Cal. We’d rather stay out there anyway.']]},
 {a:'june',b:'jean',tie:20,why:[['Mo','I called my sister after I voted.'],['Ana, El Paso','I can’t do this one.']]},
 {a:'earl',b:'nico',v:[27,11],why:[['Pat','Anybody who says save the other guy gets my vote.'],['Jo, Dothan','Nico’s 19. I was awful at 19.']]},
 {a:'gwen',b:'bell',v:[25,22],why:[['Casey','At least she said it out loud.'],['R.','I was that kid. I’d still save her.']]},
 {a:'stranger',b:'buck',v:[30,31],why:[['Dee','I don’t need to know. Let her in.'],['Hal','If she won’t tell us, I want to know why.']]}
]};
