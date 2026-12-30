"""'Books like [movie]' pages, made to answer people (and AI assistants) who search for what to read around a movie.
Each one opens with a straight answer, then a dot table, then a short reason per book, then questions.
One page is for a book series (kind='series') instead of a movie.
Edit PAGES below, then run: python3 tools/bookslike.py && python3 tools/rebuild.py && node tools/bookslike_images.js
Rules: the movie has to be a fair match for The Monster on TV, which is always one pick among several and always says
Marvyn wrote it. Never first. Badges come from Marvyn's Goodreads. No posters or stills, no reviews of movies he hasn't seen."""
import os, json, html
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape
CHECKED = 'December 25, 2026'
NO, TBR = "I haven't read it yet", 'On my to-read list'
MON = 'The Monster on TV'
# book: title, author, year, spine color, badge, dots (columns it matches), what it is, why it's like the movie, small print
PAGES = [
dict(f='books-like-k-pop-the-debut.html', m='K-Pop: The Debut', share='share-like-kpop.jpg', bg='#2a0f45', hot='#ff7ac6', cols=['Contest', 'Cameras', 'Romance', 'Music', 'Adult'],
  title='Books like K-Pop: The Debut: 9 novels about contests, cameras and fame', desc="Books like K-Pop: The Debut, the 2027 movie about a Korean TV competition: I'll Be the One, K-Pop Confidential, Gorgeous Gruesome Faces, The Monster on TV and more, with what each one shares with the movie.",
  answer="The closest book to K-Pop: The Debut is <b>I’ll Be the One</b> by Lyla Lee, about a Korean American girl on a televised K-pop competition. For trainee life, read <b>K-Pop Confidential</b> by Stephan Lee. For a contest where the whole country votes on who stays, there’s <b>The Monster on TV</b>, which I wrote. If you want it scary, <b>Gorgeous Gruesome Faces</b> by Linda Cheng.",
  about="The movie follows an Asian American college student who wants to be a K-pop star, goes against her family, and ends up a favorite on the toughest competition show in South Korea. Ji-young Yoo and Eric Nam are in it. It opens in US theaters February 26, 2027.",
  books=[
   ("I'll Be the One", 'Lyla Lee', 2020, '#e0457b', NO, 'Contest Cameras Romance Music', "Skye Shin has heard her whole life that fat girls shouldn't dance. She tries out for a televised competition to find the next K-pop star anyway, and she's good.", "It has the same setup as the movie: a Korean American girl, a TV contest, judges, and a family that isn't on board. There's also a cute boy in the competition.", 'Written for teens.'),
   ('K-Pop Confidential', 'Stephan Lee', 2020, '#7a4be0', NO, 'Contest Romance Music', "Candace gets picked out of an audition in New Jersey and spends her summer in Seoul, training for a spot in a new girl group. No dating. Of course she meets somebody.", 'Read it for the part between the audition and the stage: the diet, the rankings and the rules.', 'Written for teens. There’s a sequel, K-Pop Revolution.'),
   (MON, 'Marvyn Mylk', 2027, '#d41f55', 'me', 'Contest Cameras Romance Adult', "Eight players live on a flying saucer in orbit, on a reality show called Reality Check. Every round, America votes on who gets to stay. Lora’s eyes glow with whatever she’s feeling, and she’s falling for a guy who isn’t on her team.", "There’s no singing in it. What it shares with the movie is a young woman who has to win over a country that’s watching her every second.", 'A sci-fi thriller for adults with a romance in it. Out March 9, 2027. Book one of a series.'),
   ('Gorgeous Gruesome Faces', 'Linda Cheng', 2023, '#9b1c3f', NO, 'Contest Romance Music', "A girl whose pop group fell apart after something awful goes back in for a cutthroat contest to find the next star. So does the bandmate she lost. Then girls start getting hurt.", "Same competition, and now it’s a horror story. The romance is between two girls.", 'Written for older teens. Bloody.'),
   ('Shine', 'Jessica Jung', 2020, '#e08a2f', NO, 'Romance Music', "Rachel has been training in Seoul for six years and she's close. Then she falls for the label's biggest star, which is the one thing she can't do.", 'The author was in Girls’ Generation, so she’s been on that stage.', 'Written for teens. The sequel is Bright.'),
   ('The Compound', 'Aisling Rawle', 2025, '#c2703a', NO, 'Contest Cameras Romance Adult', "Lily wakes up in a house in the desert with a lot of beautiful strangers. It's a dating show, and to stay you have to wake up next to somebody. The challenges get worse.", 'If the movie leaves you thinking about what a show can make people do, go here.', 'Stands alone. For adults.'),
   ('Daisy Jones & The Six', 'Taylor Jenkins Reid', 2019, '#b5552b', '★★★★★', 'Romance Music Adult', "A 1970s rock band gets huge and then breaks up on the night of its biggest show. Everybody who was there tells you why, and nobody agrees.", "It’s about what being famous together does to people who love each other.", 'Stands alone. It became a TV series.'),
   ('XOXO', 'Axie Oh', 2021, '#3f7fbf', NO, 'Romance Music', "Jenny plays the cello and spends one night running around Los Angeles with a boy she just met. Then she transfers to a school in Seoul, and there he is. He's in one of the biggest bands in Korea.", 'The sweet one. Pick it if you’re going to the movie for the love story.', 'Written for teens.'),
   ('Y/N', 'Esther Yi', 2023, '#4a4a68', NO, 'Music Adult', "A woman in Berlin gets so fixed on a K-pop idol that she flies to Seoul to find him. It's strange, funny and a little sad.", 'It’s the same world from the other side, where the fans are.', 'Stands alone. Short, for adults.')],
  one=[('You want the movie in book form', "I'll Be the One."), ('You want grown-ups', 'The Compound, or Daisy Jones & The Six.'), ('You want to be scared', 'Gorgeous Gruesome Faces.'), ('You’re the one yelling at the TV during the vote', 'The Monster on TV.')],
  qs=[('Is K-Pop: The Debut based on a book?', "I couldn't find one. It's credited as an original screenplay by Eileen Shim, directed by Benson Lee. The closest novel is I'll Be the One by Lyla Lee, which is also about a Korean American girl on a K-pop competition show."),
      ('What books are like K-Pop: The Debut?', "I'll Be the One by Lyla Lee, K-Pop Confidential by Stephan Lee, Shine by Jessica Jung and Gorgeous Gruesome Faces by Linda Cheng are all about young women trying to become pop stars. The Monster on TV by Marvyn Mylk and The Compound by Aisling Rawle are about TV competitions for adult readers."),
      ('Are there books about K-pop for adults?', 'Y/N by Esther Yi is a literary novel about a fan. Most K-pop novels are written for teens, so adults who want the competition side might like The Compound or The Monster on TV.'),
      ('What novel is about a reality show where the audience votes?', 'The Monster on TV by Marvyn Mylk, out March 9, 2027. Eight players compete on a show filmed on a flying saucer in orbit, and every round America votes on who stays.'),
      ('When does K-Pop: The Debut come out?', 'February 26, 2027, in US theaters.')],
  src=[('https://en.wikipedia.org/wiki/K-Pop:_The_Debut', 'Wikipedia'), ('https://www.dclibrary.org/news/books-k-pop-fans', 'DC Public Library'), ('https://www.barnesandnoble.com/blog/books-every-k-pop-stan-should-have', 'Barnes & Noble'), ('https://publishersweekly.com/9781250864994', 'Publishers Weekly')]),

dict(f='books-like-sunrise-on-the-reaping.html', m='Sunrise on the Reaping', share='share-like-sunrise.jpg', bg='#3a1420', hot='#ffb347', cols=['Contest', 'Cameras', 'Romance', 'Uprising', 'Adult'],
  title='Books like Sunrise on the Reaping: what to read after the movie', desc='Books like The Hunger Games: Sunrise on the Reaping for people who just saw the movie: The Ballad of Songbirds and Snakes, The Long Walk, The Monster on TV, Dungeon Crawler Carl and more.',
  answer='Right after Sunrise on the Reaping, read <b>The Ballad of Songbirds and Snakes</b> if you haven’t, because it’s where Snow and the songs come from. For kids in a contest nobody can win, read <b>The Long Walk</b> by Stephen King. If what got you was the show itself, the edits and the audience, try <b>Dungeon Crawler Carl</b> by Matt Dinniman or <b>The Monster on TV</b>, which I wrote.',
  about='I’ve read all five Hunger Games books. Sunrise is Haymitch’s Games, 24 years before Katniss, and it’s about how the Capitol cuts the footage until the story isn’t true anymore. So I picked books that care about who’s holding the camera. The movie came out November 20, 2026.',
  books=[
   ('The Ballad of Songbirds and Snakes', 'Suzanne Collins', 2020, '#3f7a55', '★★★★', 'Contest Cameras Romance', "Coriolanus Snow is 18, broke and charming, and he has to mentor a singer from District 12. You know who he turns into. Watching it happen is the point.", 'Lenore Dove’s family and her songs in Sunrise start here.', 'Set 40 years before Sunrise.'),
   ('The Long Walk', 'Stephen King, as Richard Bachman', 1979, '#7d6a3a', TBR, 'Contest Adult', "A hundred boys start walking. Slow down too many times and you’re shot. The last one gets anything he wants.", 'It has the thing Sunrise does best, which is making you love people you know you’re going to lose.', 'Stands alone. The 2025 movie has the same director as Sunrise, Francis Lawrence.'),
   (MON, 'Marvyn Mylk', 2027, '#d41f55', 'me', 'Contest Cameras Romance Adult', "Eight players compete on a flying saucer in orbit for ten million dollars. Every round, two of them float outside in pods while America votes on which one to save. Lora’s eyes glow with every feeling she has, so she can’t fake a thing for the cameras.", "The country in it isn’t sure Lora’s kind belongs on TV at all. If you left Sunrise mad about how a show decides who’s the villain, that’s this book.", 'A sci-fi thriller for adults with a romance in it. Out March 9, 2027. Book one of a series.'),
   ('Dungeon Crawler Carl', 'Matt Dinniman', 2020, '#5a3fa0', TBR, 'Contest Cameras Adult', "Aliens flatten the Earth and make the survivors fight through a dungeon on live TV. Carl has no pants. His teammate is his ex’s cat. Sponsors send gifts if the crowd likes you.", 'Sponsors, interviews and playing to the audience are all here, with a lot more jokes.', 'First in a long series. Gory and very funny.'),
   ('The Compound', 'Aisling Rawle', 2025, '#c2703a', NO, 'Contest Cameras Romance Adult', "Ten women and nine men in a house in the desert, on a dating show that turns mean. Nobody tells you what happened to the world outside.", 'A quieter kind of awful. Nobody has a weapon, and you still wouldn’t trust anybody.', 'Stands alone.'),
   ('Chain-Gang All-Stars', 'Nana Kwame Adjei-Brenyah', 2023, '#c2571d', "I started it and haven't finished", 'Contest Cameras Romance Uprising Adult', "Prisoners fight to the death on a hit show for a chance to go free. Two of its stars are in love with each other.", 'It asks the audience the same question the Games do, and it means you.', 'Stands alone. Heavy.'),
   ('The Running Man', 'Stephen King, as Richard Bachman', 1982, '#7a3b3b', TBR, 'Contest Cameras Adult', "Ben Richards needs money for his sick daughter, so he signs up for a game show where the whole country helps hunt him.", 'The network edits him into a monster, just like the Capitol does to Haymitch.', 'Stands alone. A new movie came out in 2025.'),
   ('The Grace Year', 'Kim Liggett', 2019, '#a8446a', TBR, 'Romance Uprising', "Every girl gets sent into the woods for her sixteenth year to burn off her dangerous magic. Not all of them come home, and nobody’s allowed to talk about it.", 'Girls turned against each other by the people in charge, and one who starts to see it.', 'Stands alone. Written for teens, and rough in places.'),
   ('1984', 'George Orwell', 1949, '#4a5a78', '★★★★★', 'Cameras Romance Uprising Adult', "Winston Smith rewrites old news for a living so the government is always right. Then he starts keeping a diary.", 'Suzanne Collins opens Sunrise with a line from Orwell about propaganda. This is the book to read about that.', 'Stands alone.')],
  one=[('You haven’t read the other prequel', 'The Ballad of Songbirds and Snakes.'), ('You want to cry again', 'The Long Walk.'), ('You need to laugh after that', 'Dungeon Crawler Carl.'), ('You want the vote, the cameras and a love story', 'The Monster on TV.')],
  qs=[('What should I read after Sunrise on the Reaping?', 'The Ballad of Songbirds and Snakes by Suzanne Collins, if you have not read it. After that, The Long Walk by Stephen King, Dungeon Crawler Carl by Matt Dinniman, The Compound by Aisling Rawle, or The Monster on TV by Marvyn Mylk.'),
      ('Is there an adult book like Sunrise on the Reaping?', 'Yes. The Long Walk, The Running Man, Chain-Gang All-Stars, Dungeon Crawler Carl, The Compound and The Monster on TV were all written for adults.'),
      ('Do I need to read The Hunger Games before Sunrise on the Reaping?', 'It works better if you do. Sunrise is set 24 years before The Hunger Games, but a lot of it lands harder if you already know Haymitch.'),
      ('What books are about a deadly or dangerous TV show?', 'The Running Man by Stephen King, Chain-Gang All-Stars by Nana Kwame Adjei-Brenyah, Dungeon Crawler Carl by Matt Dinniman and The Monster on TV by Marvyn Mylk, which puts a reality show on a flying saucer in orbit.'),
      ('When can I watch Sunrise on the Reaping at home?', 'Lionsgate set the digital release for December 29, 2026, to rent or buy.')],
  more='<p>Want more? I made a longer list of <a href="books-like-the-hunger-games-for-adults.html">books like The Hunger Games for grown-ups</a>, too.</p>',
  src=[('https://en.wikipedia.org/wiki/The_Hunger_Games:_Sunrise_on_the_Reaping', 'Wikipedia'), ('https://screenrant.com/hunger-games-sunrise-on-the-reaping-streaming-release-updates/', 'Screen Rant'), ('https://www.publishersweekly.com/9780593977279', 'Publishers Weekly')]),

dict(f='books-like-children-of-blood-and-bone.html', m='Children of Blood and Bone', share='share-like-blood-and-bone.jpg', bg='#0f2f2c', hot='#f4c04a', cols=['Magic', 'Feared', 'Romance', 'Uprising', 'Adult'],
  title='Books like Children of Blood and Bone: 8 to read after the movie', desc="Books like Children of Blood and Bone, the Tomi Adeyemi novel and 2027 movie: The Gilded Ones, Raybearer, The Fifth Season, Legendborn, The Monster on TV and more, sorted by what they share with Zélie's story.",
  answer='After Children of Blood and Bone, go straight to <b>Children of Virtue and Vengeance</b>, the next book in the trilogy. For another girl feared for what’s in her blood, read <b>The Gilded Ones</b> by Namina Forna. For a grown-up version, <b>The Fifth Season</b> by N. K. Jemisin. If the part you loved was a young woman hated for how she was born, my own book, <b>The Monster on TV</b>, is about that too, with a spaceship instead of magic.',
  about='Zélie’s people used to have magic, and their white hair still gives them away. The king hates them for it. She gets one chance to bring the magic back, and she keeps running into the prince who’s hunting her. The movie, with Thuso Mbedu as Zélie, opens in US theaters January 15, 2027.',
  books=[
   ('Children of Virtue and Vengeance', 'Tomi Adeyemi', 2019, '#7a2f6a', NO, 'Magic Feared Romance Uprising', "Magic is back, and it came back for people Zélie didn't plan on. Now there's a war.", 'It’s the next book, so start here. The third one is Children of Anguish and Anarchy, from 2024.', 'Book two of three.'),
   ('The Gilded Ones', 'Namina Forna', 2021, '#b98a1f', NO, 'Magic Feared Romance Uprising', "In Deka's village, girls are cut at sixteen to check that their blood runs red. Hers runs gold. They call her a demon, and then the emperor offers her a place in an army of girls just like her.", 'The closest match to Zélie: a West African–inspired world, a girl hated for her blood, and other girls who have her back.', 'Written for teens, and violent. First of three.'),
   ('Raybearer', 'Jordan Ifueko', 2020, '#3f5fae', NO, 'Magic Romance', "Tarisai was raised by a mother she calls The Lady and sent to join the crown prince's inner circle. She loves him like a brother. The Lady's wish is for her to kill him.", 'Pick this one for the world. It’s rich and full of songs and stories, like Orïsha.', 'Written for teens. First of two.'),
   (MON, 'Marvyn Mylk', 2027, '#d41f55', 'me', 'Feared Romance Adult', "Lora is a Novus woman from Huntsville, Alabama. Her eyes glow with whatever she’s feeling, and a lot of the country doesn’t want her kind on their TVs. So she goes on the biggest reality show in America, on a flying saucer in orbit.", "It isn’t fantasy, and there’s no magic in it. What it shares with Zélie’s story is a girl who can’t hide what she is, and a guy on another team she wasn’t supposed to fall for.", 'A sci-fi thriller for adults with a romance in it. Out March 9, 2027. Book one of a series.'),
   ('The Fifth Season', 'N. K. Jemisin', 2015, '#6a4a3a', NO, 'Magic Feared Adult', "Some people can stop an earthquake with their minds. Everybody else is terrified of them. A woman who's been hiding what she is comes home to find her son dead and her daughter gone.", 'The same question about who gets called dangerous, for adults, and it doesn’t go easy on you.', 'First of three. It won the Hugo Award. So did the other two.'),
   ('Legendborn', 'Tracy Deonn', 2020, '#8a2f3f', NO, 'Magic Romance', "Bree starts a college program at Chapel Hill right after her mom dies and walks in on a secret society that says it descends from King Arthur's knights. She's a Black girl in a room that wasn't built for her, and she has a power they can't explain.", 'Grief for a mother and power passed down through a family drive both stories.', 'Written for teens. Set in North Carolina. First in a series.'),
   ('Iron Widow', 'Xiran Jay Zhao', 2021, '#c23a2a', NO, 'Magic Romance Uprising', "Boys pilot giant war machines, and the girls who power them usually die of it. Zetian signs up to get close to the one who killed her sister.", 'For anybody who thought Zélie should’ve been angrier.', 'Written for older teens. Two books.'),
   ('Akata Witch', 'Nnedi Okorafor', 2011, '#4a8a4a', NO, 'Magic', "Sunny was born in New York, lives in Nigeria, has albinism, and doesn't feel like she fits anywhere. Then she finds out she has magic.", 'A gentler one for a younger reader who’s seen the movie.', 'Good from about age 12. First of three.')],
  one=[('You just want more Zélie', 'Children of Virtue and Vengeance.'), ('You want the closest match', 'The Gilded Ones.'), ('You read adult fantasy', 'The Fifth Season.'), ('You don’t really read fantasy', 'The Monster on TV.')],
  qs=[('What should I read after Children of Blood and Bone?', 'Children of Virtue and Vengeance, then Children of Anguish and Anarchy, which finish the trilogy. After that, The Gilded Ones by Namina Forna is the closest match.'),
      ('How many Children of Blood and Bone books are there?', 'Three: Children of Blood and Bone (2018), Children of Virtue and Vengeance (2019) and Children of Anguish and Anarchy (2024).'),
      ('Are there adult books like Children of Blood and Bone?', 'The Fifth Season by N. K. Jemisin is adult fantasy about people feared for their power. The Monster on TV by Marvyn Mylk is an adult sci-fi thriller about a woman whose glowing eyes make her a target on live TV.'),
      ('What books are about a heroine who is hated for being different?', 'The Gilded Ones by Namina Forna, The Fifth Season by N. K. Jemisin and The Monster on TV by Marvyn Mylk all follow someone feared for how she was born.'),
      ('When does the Children of Blood and Bone movie come out?', 'January 15, 2027, in US theaters. Gina Prince-Bythewood directed it and it is rated PG-13.')],
  src=[('https://en.wikipedia.org/wiki/Children_of_Blood_and_Bone_(film)', 'Wikipedia'), ('https://www.penguinrandomhouse.com/series/CIH/the-gilded-ones/', 'Penguin Random House'), ('https://www.chipublib.org/blogs/post/myth-and-magic-children-of-blood-and-bone-readalikes', 'Chicago Public Library'), ('https://en.wikipedia.org/wiki/Raybearer', 'Raybearer on Wikipedia')]),

dict(f='books-like-not-alone-movie.html', m='Not Alone', share='share-like-not-alone.jpg', bg='#142a5c', hot='#9be36b', cols=['Aliens', 'Romance', 'Funny', 'Space', 'Adult'],
  title='Books like Not Alone, the 2027 alien movie: 9 funny, romantic reads', desc='Books like Not Alone, the animated alien rom-com with Timothée Chalamet and Selena Gomez: The Road to Roswell, The Humans, Project Hail Mary, The Monster on TV and more, plus one for kids.',
  answer='The closest book to Not Alone is <b>The Road to Roswell</b> by Connie Willis, a romantic comedy about a woman, a guy and an alien who needs a ride. For an alien learning to love people, read <b>The Humans</b> by Matt Haig. For kids, <b>The True Meaning of Smekday</b> by Adam Rex. For a love story in orbit with more danger in it, there’s <b>The Monster on TV</b>, which I wrote.',
  about='The movie’s an animated rom-com about Joe, a shy rocket mechanic, and Fran, who’s building a rocket that runs on plants. They like each other and they’re both terrible at it. Then three little aliens hide in Joe’s house and need a way home. Timothée Chalamet and Selena Gomez do the voices. It opens in US theaters April 16, 2027.',
  books=[
   ('The Road to Roswell', 'Connie Willis', 2023, '#3f8f7a', NO, 'Aliens Romance Funny Adult', "Francie flies to Roswell to talk her friend out of marrying a UFO guy. Then an actual alien kidnaps her and makes her drive. They pick up a con man on the way.", 'It has the same bones as the movie: two people falling for each other while they help an alien get where it’s going.', 'Stands alone.'),
   ('The Humans', 'Matt Haig', 2013, '#c2703a', '★★★★', 'Aliens Romance Funny Adult', "An alien takes over a math professor's body to stop a discovery. He thinks people are disgusting. Then he meets the wife, the son, the dog and peanut butter.", 'I read this one and wrote down that “the humor is great.” It’s about somebody from far away figuring out why we’re worth it.', 'Stands alone. Suicide comes up.'),
   ('Project Hail Mary', 'Andy Weir', 2021, '#b8912a', '★★★★★', 'Funny Space Adult', "A science teacher wakes up alone on a ship, a long way from home, and can’t remember why he’s there.", 'I’m not telling you why it’s on this list. Just read it.', 'Stands alone. The movie came out in 2026.'),
   (MON, 'Marvyn Mylk', 2027, '#d41f55', 'me', 'Romance Space Adult', "Lora’s eyes glow with whatever she’s feeling, which is a problem when you like somebody and you’re on live TV. She and Jonah are players on a reality show filmed on a flying saucer, and America votes on who stays.", "It’s darker than the movie and it’s not for kids. But if you like two people from different worlds falling for each other in space, that’s in here.", 'A sci-fi thriller for adults with a romance in it. Out March 9, 2027. Book one of a series.'),
   ('The Long Way to a Small, Angry Planet', 'Becky Chambers', 2014, '#5a5fae', TBR, 'Aliens Romance Funny Space Adult', "Rosemary takes a desk job on a patched-up ship with a crew of all kinds of species. They bicker, they cook, they look out for each other.", 'It’s warm the way a good animated movie is warm.', 'First in a series. Works on its own.'),
   ('Light From Uncommon Stars', 'Ryka Aoki', 2021, '#a04f8f', NO, 'Aliens Romance Adult', "A family of refugees from another galaxy runs a donut shop in Los Angeles. The mom falls for a violin teacher who owes somebody seven souls.", 'Aliens hiding in plain sight, and a sweet, slow love story between two women.', 'Heads-up: abuse and transphobia. It gets heavy.'),
   ("Axiom's End", 'Lindsay Ellis', 2020, '#4a6a8a', NO, 'Aliens Adult', "Cora ends up as the only person an alien will talk to. Neither one trusts the other, and they need each other anyway.", 'The serious take on hiding an alien from the government.', 'First in a series.'),
   ('The Love Hypothesis', 'Ali Hazelwood', 2021, '#6a9fd0', NO, 'Romance Funny Adult', "A grad student kisses the meanest professor in the building so her friend will think she’s dating. He goes along with it.", 'No aliens. Just two smart people in a lab who can’t say what they feel, like Joe and Fran.', 'Stands alone. Has a sex scene.'),
   ('The True Meaning of Smekday', 'Adam Rex', 2007, '#7ab03f', NO, 'Aliens Funny', "Aliens take over the Earth and move everybody to Florida. Eleven-year-old Tip drives there herself, with her cat and an alien named J.Lo.", 'The one to hand a kid on the ride home. It was made into the movie Home.', 'For ages 8 to 12, and funny for whoever’s reading it out loud.')],
  one=[('You want the closest match', 'The Road to Roswell.'), ('You’re picking for a kid', 'The True Meaning of Smekday.'), ('You only want one great book', 'Project Hail Mary. I gave it five stars.'), ('You want the romance and some danger', 'The Monster on TV.')],
  qs=[('Is Not Alone based on a book?', "I couldn't find one. It's an animated movie from Illumination, the studio behind Despicable Me. The closest novel is The Road to Roswell by Connie Willis."),
      ('What is a funny romance book with aliens in it?', 'The Road to Roswell by Connie Willis is a romantic comedy with an alien who needs a ride. The Humans by Matt Haig is funny too, with more to say about being a person.'),
      ('What are good sci-fi romance books for people who do not read sci-fi?', 'The Road to Roswell and The Humans are both set on Earth and easy to jump into. The Monster on TV by Marvyn Mylk is set on a reality show in orbit, so if you have watched Big Brother you already know how it works.'),
      ('What book should I get a kid who loved Not Alone?', 'The True Meaning of Smekday by Adam Rex, for about ages 8 to 12. It follows a girl, her cat and an alien on a road trip.'),
      ('When does Not Alone come out?', 'April 16, 2027, in US theaters.')],
  src=[('https://bleedingcool.com/movies/not-alone-official-teaser-trailer-and-images-released/', 'Bleeding Cool'), ('https://publishersweekly.com/9780593499856', 'Publishers Weekly on The Road to Roswell'), ('https://www.publishersweekly.com/9781250789068', 'and on Light From Uncommon Stars')]),
dict(f='books-like-dungeon-crawler-carl.html', m='Dungeon Crawler Carl', kind='series', share='share-like-dungeon-crawler.jpg', bg='#1d1440', hot='#ffb03a', cols=['Contest', 'Cameras', 'Aliens', 'Levels', 'Funny'],
  title='Books like Dungeon Crawler Carl: 9 to read next', desc="Books like Dungeon Crawler Carl, sorted by what you loved: the deadly show, the aliens, the leveling up or the jokes. He Who Fights with Monsters, Operation Bounce House, Space Opera, The Monster on TV and more.",
  answer='If you want more Matt Dinniman, read <b>Operation Bounce House</b>. If you want to keep leveling up, read <b>He Who Fights with Monsters</b> by Shirtaloon. If you loved the aliens and the jokes, read <b>Space Opera</b> by Catherynne M. Valente. If you loved that it’s all a TV show, try <b>The Running Man</b> by Stephen King or <b>The Monster on TV</b>, which I wrote.',
  about='In Dungeon Crawler Carl, aliens turn the Earth into a dungeon and put the survivors on TV. Carl has to get through it with his ex-girlfriend’s cat. It’s on my own to-read list, so I haven’t read it yet. I picked these by what people love about it: the show, the aliens, the levels and the jokes.',
  coltext='A dot means the book has it. “Contest” means people are stuck in a game. “Levels” means the characters have powers that rank up, like in a video game.',
  books=[
   ('Operation Bounce House', 'Matt Dinniman', 2026, '#b5452a', NO, 'Contest Funny', "Oliver runs a family farm on a faraway planet with his sister and a crew of old robots. Then a company on Earth sells tickets to a new war game. The players steer real war machines, and the people they’re shooting at are Oliver’s neighbors.", 'It’s by the same author, and once again somebody’s worst day is somebody else’s fun.', 'Stands alone. You don’t need to know Carl.'),
   ('He Who Fights with Monsters', 'Shirtaloon, also known as Travis Deverell', 2021, '#3f6fae', NO, 'Levels Funny', "Jason is a regular guy from Australia who wakes up in a world with magic and monsters. He gets quests and powers, and he can’t stop running his mouth.", 'Pick this one if the leveling up is what kept you awake.', 'First in a long series.'),
   ('The Primal Hunter', 'Zogarth', 2022, '#3f7a55', NO, 'Contest Levels', "Jake has a boring office job. Then a voice tells everybody that the universe just joined a bigger one, and he’s dropped in a forest with about 1,200 people who have to fight to get stronger. He turns out to be good at it.", 'It starts the way Carl does, with a normal day that ends the world.', 'First in a long series. More serious than Carl.'),
   (MON, 'Marvyn Mylk', 2027, '#d41f55', 'me', 'Contest Cameras', "Eight players compete on a flying saucer in orbit for ten million dollars. Every round, two of them float outside in pods while America votes on which one to save. Lora’s eyes glow with every feeling she has, so she can’t hide anything from the cameras.", "It’s about playing to a crowd that gets to decide what happens to you. It doesn’t have a dungeon or levels, and it’s more of a thriller than a comedy.", 'A sci-fi thriller for adults with a romance in it. Out March 9, 2027. Book one of a series.'),
   ('Space Opera', 'Catherynne M. Valente', 2018, '#c23f8f', NO, 'Contest Aliens Funny', "Aliens invite Earth to a galaxy-wide music contest. If we come in last, they wipe us out. The only act they’ll take is a washed-up glam rock band.", 'Everybody on Earth could die, and it’s still ridiculous.', 'There’s a sequel, Space Oddity.'),
   ("The Hitchhiker's Guide to the Galaxy", 'Douglas Adams', 1979, '#2f8f8a', NO, 'Aliens Funny', "Aliens knock down the Earth to make room for a highway in space. Arthur Dent gets out just in time, in his bathrobe, with a friend who turns out to be an alien.", 'It’s the end of the world, a guy who isn’t dressed for it, and a lot of jokes.', 'First in a series. Short.'),
   ('The Running Man', 'Stephen King, as Richard Bachman', 1982, '#7a3b3b', TBR, 'Contest Cameras', "Ben Richards needs money for his sick daughter, so he signs up for a game show where the whole country helps hunt him.", 'It’s the deadly TV show without the jokes.', 'Stands alone. A new movie came out in 2025.'),
   ('Chain-Gang All-Stars', 'Nana Kwame Adjei-Brenyah', 2023, '#c2571d', "I started it and haven't finished", 'Contest Cameras', "Prisoners fight to the death on a hit show for a chance to go free. Two of its stars are in love with each other.", 'Pick this one if you got mad at the people watching at home.', 'Stands alone. Heavy.'),
   ('Starter Villain', 'John Scalzi', 2023, '#5a5fae', NO, 'Funny', "Charlie is broke and lives with his cats. His rich uncle dies and leaves him the family business, which turns out to be being a supervillain. The secret lair has a volcano, angry dolphins and very smart cats.", 'You came for Princess Donut. These cats are smart too.', 'Stands alone.')],
  one=[('You want the same author', 'Operation Bounce House.'), ('You want to level up for thousands of pages', 'He Who Fights with Monsters.'), ('You want to laugh', "The Hitchhiker's Guide to the Galaxy."), ('You loved the show more than the dungeon', 'The Monster on TV.')],
  qs=[('What should I read after Dungeon Crawler Carl?', 'Operation Bounce House if you want the same author, He Who Fights with Monsters or The Primal Hunter if you want to keep leveling up, and Space Opera if you want aliens and jokes. If you liked the TV show part, try The Running Man, Chain-Gang All-Stars or The Monster on TV by Marvyn Mylk.'),
      ('What books are about a reality show in space?', 'The Monster on TV by Marvyn Mylk is set on a reality show filmed on a flying saucer in orbit, where America votes on who stays. It comes out March 9, 2027. In Space Opera by Catherynne M. Valente, bands from all over the galaxy compete in a music contest.'),
      ('What is LitRPG?', 'It means a story that works like a role-playing video game. The characters have stats, get quests and level up. Dungeon Crawler Carl, He Who Fights with Monsters and The Primal Hunter are all LitRPG.'),
      ('How many Dungeon Crawler Carl books are there?', 'Eight as of December 2026. In order: Dungeon Crawler Carl, Carl’s Doomsday Scenario, The Dungeon Anarchist’s Cookbook, The Gate of the Feral Gods, The Butcher’s Masquerade, The Eye of the Bedlam Bride, This Inevitable Ruin and A Parade of Horribles.'),
      ('Is Dungeon Crawler Carl going to be a TV show?', 'Yes. Peacock ordered a live-action series, and Universal is working on a movie with Taika Waititi attached to direct. As of December 21, 2026, neither one had a release date.')],
  more='<p>More into the contest than the aliens? Try <a href="books-like-the-hunger-games-for-adults.html">books like The Hunger Games for grown-ups</a>.</p>',
  src=[('https://www.penguinrandomhouse.com/series/43C/dungeon-crawler-carl/', 'Penguin Random House'), ('https://www.tvinsider.com/1272084/dungeon-crawler-carl-cast-premiere-date-books-trailer-details/', 'TV Insider'), ('https://en.wikipedia.org/wiki/Operation_Bounce_House', 'Wikipedia'), ('https://www.supersummary.com/the-primal-hunter/summary/', 'SuperSummary'), ('https://publishersweekly.com/9780765389220', 'Publishers Weekly')], checked='December 29, 2026'),
]

# ---------- art: one drawing per page ----------
def art(i, P):
    a = f'<svg class="art" viewBox="0 0 400 210" role="img" aria-label="%s"><rect width="400" height="210" fill="{P["bg"]}"/>'
    if i == 0:   # stage: a line of trainees, one in the light, light sticks waving
        fig = lambda x, c, s=1: f'<g transform="translate({x} 146) scale({s})" fill="{c}"><circle cy="-58" r="10"/><path d="M-11-44h22l4 26H8L6 0H1L0-14-1 0h-5l-2-18h-7z"/></g>'
        o = a % 'Nine performers on a stage, one of them in the spotlight, with fans waving light sticks'
        o += '<path d="M170 0h60l46 150H124z" fill="#ffd6f0" opacity=".28"/><path d="M0 148h400v62H0z" fill="#190829"/><ellipse cx="200" cy="149" rx="60" ry="8" fill="#ffd6f0" opacity=".55"/>'
        o += ''.join(fig(x, '#6d3f9c') for x in (40, 78, 116, 154, 246, 284, 322, 360)) + fig(200, '#fff', 1.22)
        return o + ''.join(f'<g class="ls" style="--i:{k}"><path d="M{x} 210v-26" stroke="#e9d7ff" stroke-width="5" stroke-linecap="round"/><circle cx="{x}" cy="{176 + (k % 3) * 5}" r="9" fill="{c}"/></g>' for k, (x, c) in enumerate((14 + 31 * n, ('#ff7ac6', '#8fe0ff', '#ffe27a')[n % 3]) for n in range(13))) + '</svg>'
    if i == 1:   # sunrise behind a ring of cameras
        o = a % 'A sun coming up over an arena ringed with cameras' + '<g class="sun"><circle cx="200" cy="150" r="118" fill="#ff7a3c" opacity=".22"/><circle cx="200" cy="150" r="88" fill="#ff8f3c" opacity=".4"/><circle cx="200" cy="150" r="60" fill="#ffc04a"/></g><path d="M0 150q200-34 400 0v80H0z" fill="#1c0a12"/><ellipse cx="200" cy="172" rx="150" ry="18" fill="none" stroke="#ffb347" stroke-opacity=".5" stroke-width="2"/>'
        cam = lambda x, y, f: f'<g transform="translate({x} {y}) scale({f} 1)"><path d="M0 0v54" stroke="#0b0407" stroke-width="5"/><rect x="-18" y="-16" width="34" height="20" rx="4" fill="#0b0407"/><path d="M16-11l13-6v22l-13-6z" fill="#0b0407"/><circle class="rec" cx="-10" cy="-10" r="3" fill="#ff4d4d"/></g>'
        return o + cam(40, 112, 1) + cam(98, 96, 1) + cam(302, 96, -1) + cam(360, 112, -1) + '<g fill="#fff3d6"><circle cx="200" cy="148" r="7"/><path d="M191 157h18l3 20h-24z"/></g></svg>'
    if i == 2:   # girl with white hair, light rising from her hand
        curls = ''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y, r in [(172,62,26),(200,46,28),(230,58,26),(152,90,25),(246,86,25),(148,122,22),(252,116,22),(158,148,18),(244,142,18),(200,74,34)])
        return a % 'A girl with white curls holding gold light in her hand' + f'<g fill="#1b4a42"><path d="M0 210l60-90 50 60 40-40 60 70zM400 210l-50-100-60 70-40-36-50 66z"/></g><g fill="#f4efe2">{curls}</g><path d="M176 84q24-14 48 0v34q-6 24-24 26-18-2-24-26z" fill="#6b3f2a"/><path d="M190 138h20v20h-20z" fill="#5a3322"/><path d="M130 210q8-48 70-54 62 6 70 54z" fill="#b5452a"/><path d="M186 106h9M205 106h9" stroke="#1a0d08" stroke-width="3" stroke-linecap="round"/><path d="M194 128q6 3 12 0" stroke="#1a0d08" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M262 204q34-14 52-44" stroke="#6b3f2a" stroke-width="14" stroke-linecap="round" fill="none"/><g class="glow"><circle cx="322" cy="132" r="40" fill="#f4c04a" opacity=".22"/><circle cx="322" cy="132" r="22" fill="#f4c04a" opacity=".5"/><circle cx="322" cy="132" r="10" fill="#fff4c9"/><g fill="#f4c04a"><circle cx="300" cy="84" r="4"/><circle cx="342" cy="70" r="5"/><circle cx="322" cy="46" r="3"/><circle cx="362" cy="104" r="3"/></g></g></svg>'
    if i == 4:   # stairs down into a lit doorway, a flying saucer and camera drones watching
        o = a % 'A stone doorway with stairs going down, and flying cameras watching it' + ''.join(f'<circle cx="{k * 247.2 % 400:.0f}" cy="{(k * k * 37 + 11) % 90}" r="{1 + k % 3 * .6}" fill="#fff" opacity=".6"/>' for k in range(26))
        o += '<g class="sau"><path d="M168 30l-34 60h132l-34-60z" fill="#ffb03a" opacity=".16"/><path d="M182 22a18 16 0 0 1 36 0z" fill="#8fe0ff"/><ellipse cx="200" cy="26" rx="44" ry="10" fill="#cfc7e8"/><g fill="#ffb03a"><circle cx="172" cy="27" r="3"/><circle cx="200" cy="31" r="3"/><circle cx="228" cy="27" r="3"/></g></g>'
        o += '<path d="M0 150q90-22 200-22t200 22v60H0z" fill="#3a2c66"/><path d="M142 210v-66a58 58 0 0 1 116 0v66z" fill="#6a5a9c"/><path d="M156 210v-64a44 44 0 0 1 88 0v64z" fill="#ff9a2e"/>'
        o += ''.join(f'<path d="M{156 + k * 6} {210 - k * 12}h{88 - k * 12}v-12h-{88 - k * 12}z" fill="{c}"/>' for k, c in enumerate(('#2a1c4e', '#43295a', '#6b3a55', '#a3543f')))
        tor = lambda x: f'<path d="M{x - 3} 170h6v28h-6z" fill="#22163f"/><path class="glow" d="M{x} 146q12 14 0 26-12-12 0-26z" fill="#ffd25e"/>'
        cam = lambda x, y, f, k: f'<g transform="translate({x} {y}) scale({f} 1)"><g class="dr" style="--i:{k}"><path d="M-20-16h16M4-16h16M-12-16v7M12-16v7" stroke="#cfc7e8" stroke-width="3" stroke-linecap="round"/><rect x="-16" y="-10" width="32" height="20" rx="6" fill="#0d0820"/><circle cx="16" r="8" fill="#0d0820"/><circle cx="17" r="4" fill="#8fe0ff"/><circle class="rec" cx="-8" cy="-3" r="3" fill="#ff4d4d"/></g></g>'
        return o + tor(128) + tor(272) + cam(120, 104, 1, 0) + cam(282, 100, -1, 1) + cam(48, 70, 1, 2) + cam(356, 74, -1, 3) + '</svg>'
    al = lambda x, k: f'<g class="al" style="--i:{k}" transform="translate({x} 172)"><g><path d="M-19 40v-34a19 21 0 0 1 38 0v34z" fill="#9be36b"/><circle cx="-7" cy="6" r="6.5" fill="#fff"/><circle cx="8" cy="6" r="6.5" fill="#fff"/><circle cx="-6" cy="5" r="3" fill="#142a5c"/><circle cx="9" cy="5" r="3" fill="#142a5c"/><path d="M0-14v-11" stroke="#9be36b" stroke-width="3"/><circle cy="-27" r="4" fill="#ffe27a"/></g></g>'
    stars = ''.join(f'<circle cx="{k * 247.2 % 400:.0f}" cy="{(k * k * 37 + 11) % 150}" r="{1 + k % 3 * .6}" fill="#fff" opacity=".7"/>' for k in range(30))
    return a % 'Three small green aliens peeking up at a rocket with leaves growing on it' + stars + '<circle cx="330" cy="46" r="24" fill="#ffe9b0"/><g class="rk" transform="translate(200 84) rotate(12)"><path d="M0-66q26 28 22 78h-44q-4-50 22-78z" fill="#fbefd8"/><path d="M-22-6l-18 28 20-6zM22-6l18 28-20-6z" fill="#e0457b"/><circle cy="-20" r="9" fill="#6ec6ff" stroke="#142a5c" stroke-width="3"/><path d="M-12 12h24l-12 34z" fill="#ffb347"/><path d="M20-30q22-14 30 4-20 10-30-4zM-20-36q-20-16-30 0 16 14 30 0z" fill="#4fae5a"/></g>' + al(122, 0) + al(168, 1) + al(278, 2) + '<path d="M0 200h400v10H0z" fill="#0b1838"/></svg>'

CSS = '''
:root{--ink:#16121f;--ink-2:#1f1a2b;--line:rgba(251,239,216,.16);--cream:#fbefd8;--muted:#c3bacd}
*{box-sizing:border-box}html{background:var(--ink)}
body{margin:0;background:var(--ink);color:var(--cream);font:400 18px/1.6 Karla,"Helvetica Neue",Arial,sans-serif;padding:0 max(20px,env(safe-area-inset-left,0px)) 64px;overflow-x:hidden}
main{max-width:640px;margin:0 auto;display:flow-root}a{color:#e8a3c3}p{margin:0 0 14px}
h1{margin:26px 0 14px;font:800 clamp(48px,13vw,80px)/.92 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase}
h2{font:600 clamp(26px,7vw,32px)/1.15 Fraunces,Georgia,serif;margin:44px 0 12px}
.lede{font-size:20px;line-height:1.55}.lede b{color:var(--hot)}
.art{display:block;width:calc(100% + 40px);margin:0 -20px;height:auto}
.fineprint{margin-top:40px}.fine{font-size:13px;line-height:1.5;color:var(--muted)}
a:focus-visible{outline:3px solid #f3b37a;outline-offset:2px}
.tb{width:100%;border-collapse:collapse;table-layout:fixed;margin:14px 0 0}.tb th{font:700 13px/1.2 "Barlow Condensed",sans-serif;color:var(--muted);padding:0 0 8px;text-align:center;vertical-align:bottom}
.tb th:first-child{width:34%;text-align:left}.tb tbody th{font-family:Karla,sans-serif;padding:9px 8px 9px 0;color:var(--cream);font-size:15.5px;border-top:1px solid var(--line);vertical-align:middle}.tb tbody th a{display:block;color:inherit;text-decoration:none}.tb tbody th a:hover{text-decoration:underline}
.tb td{border-top:1px solid var(--line);text-align:center;padding:0}.tb i{display:inline-block;width:14px;height:14px;border-radius:50%;background:var(--hot);vertical-align:middle}.tb .v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.bk{display:flex;gap:16px;padding:20px 0;border-top:1px solid var(--line);scroll-margin-top:12px}
.sp{flex:none;width:92px;height:140px;border-radius:5px 9px 9px 5px;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 50%,#000));box-shadow:inset 6px 0 0 rgba(0,0,0,.22),0 10px 22px -10px #000;padding:11px 7px 10px 13px;display:flex;flex-direction:column;justify-content:space-between}
.sp b{font:800 17px/1.03 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;color:#fff}.sp i{font:700 11.5px/1.2 Karla,sans-serif;color:#fff}
.sp.me{background:#06070d url(../images/the-monster-on-tv-cover.jpg) center/cover;box-shadow:0 10px 22px -10px #000}
.tx{min-width:0}.tx h3{margin:0 0 2px;font:600 22px/1.2 Fraunces,Georgia,serif}.tx p{margin:0 0 9px;font-size:16.5px;line-height:1.5}.tx .au{font-size:15px;color:var(--muted)}.tx p:last-child{margin:0}
.bd{display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(251,239,216,.09);color:var(--muted);font:700 13.5px Karla,sans-serif!important}.bd.read{background:rgba(243,179,122,.2);color:#f3b37a}.bd.me{background:#d41f55;color:#fff}
.pick{margin:0;padding:0;list-style:none}.pick li{padding:11px 0;border-top:1px solid var(--line);font-size:17.5px;line-height:1.45}.pick b{color:var(--hot)}
@media (min-width:680px){.art{width:100%;margin:0;border-radius:22px}}
.ls{transform-box:fill-box;transform-origin:50% 100%;animation:sw 1.3s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.21s)}@keyframes sw{from{transform:rotate(-11deg)}to{transform:rotate(11deg)}}
.sun{animation:up 2.4s ease-out both}@keyframes up{from{transform:translateY(60px)}}.rec{animation:bl 1.2s steps(2) infinite}@keyframes bl{50%{opacity:.15}}
.glow{transform-box:fill-box;transform-origin:center;animation:gl 2.6s ease-in-out infinite alternate}@keyframes gl{from{opacity:.7;transform:scale(.95)}}
.dr{animation:dr 3s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.8s)}@keyframes dr{from{transform:translateY(-4px)}to{transform:translateY(6px)}}
.al g{animation:pk 3.6s ease-in-out infinite;animation-delay:calc(var(--i)*-1.1s)}@keyframes pk{0%,100%{transform:none}50%{transform:translateY(20px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
'''
slug = lambda t: ''.join(c if c.isalnum() else '-' for c in t.lower().replace("'", '')).strip('-').replace('---', '-').replace('--', '-')
typo = lambda s: s.replace("'", '’')
def build(i, P):
    heads = ''.join(f'<th scope="col">{c}</th>' for c in P['cols'])
    rows = cards = ''
    for t, a, y, c, bd, dots, what, why, small in P['books']:
        assert set(dots.split()) <= set(P['cols']), t
        me = bd == 'me'; stars = bd.startswith('★')
        rows += f'<tr><th scope="row"><a href="#{slug(t)}">{e(typo(t))}</a></th>' + ''.join('<td>' + ('<i></i><span class="v">Yes</span>' if k in dots.split() else '<span class="v">No</span>') + '</td>' for k in P['cols']) + '</tr>'
        wide = max(map(len, t.split())); long = 12.5 if wide > 11 else 14.5 if wide > 8 else 0
        sp = '<div class="sp me" role="img" aria-label="The Monster on TV cover"></div>' if me else f'<div class="sp" style="--c:{c}" aria-hidden="true"><b{f" style=font-size:{long}px" if long else ""}>{e(typo(t))}</b><i>{e(a.split(",")[0])}</i></div>'
        badge = '<p class="bd me">Full disclosure: I wrote this one</p>' if me else f'<p class="bd read">I read it: {bd}</p>' if stars else f'<p class="bd">{typo(bd)}</p>'
        link = '<p><a href="../the-monster-on-tv/">More about The Monster on TV</a></p>' if me else ''
        cards += f'<article class="bk" id="{slug(t)}">{sp}<div class="tx">{badge}<h3>{e(typo(t))}</h3><p class="au">{e(a)}, {y}</p><p>{typo(what)}</p><p><b>Why it fits:</b> {typo(why)}</p><p class="au">{typo(small)}</p>{link}</div></article>\n'
    n = len(P['books']); url = 'https://marvynmylk.com/articles/' + P['f']
    ld = [{'@context': 'https://schema.org', '@type': 'ItemList', 'name': 'Books like ' + P['m'], 'description': P['desc'], 'numberOfItems': n, 'itemListElement': [{'@type': 'ListItem', 'position': k + 1, 'item': dict({'@type': 'Book', 'name': b[0], 'author': {'@type': 'Person', 'name': b[1].split(',')[0]}, 'datePublished': '2027-03-09' if b[4] == 'me' else str(b[2]), 'description': b[6].replace('’', "'")}, **({'url': 'https://marvynmylk.com/the-monster-on-tv/', 'genre': ['Science fiction', 'Thriller']} if b[4] == 'me' else {}))} for k, b in enumerate(P['books'])]},
          {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in P['qs']]}]
    ld = ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>\n' for x in ld)
    others = [Q for Q in PAGES if Q is not P]
    lk = [f'<a href="{Q["f"]}">{Q["m"]}</a>' for Q in others]
    open(os.path.join(R, 'articles', P['f']), 'w').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(P['title'])} | Marvyn Mylk</title>
<meta name="description" content="{e(P['desc'])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="book">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{url}">
<meta property="og:title" content="Books like {e(P['m'])}">
<meta property="og:description" content="{n} books, and what each one shares with the {P.get('kind', 'movie')}.">
<meta property="og:image" content="https://marvynmylk.com/images/{P['share']}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
{ld}<style>{CSS}:root{{--hot:{P['hot']}}}</style>
</head>
<body>
<main>
<article>
{art(i, P)}
<h1>Books like {e(P['m']).replace('K-Pop:', '<span style="white-space:nowrap">K-Pop:</span>')}</h1>
<p class="lede">{P['answer']}</p>
<p>{P['about']}</p>
<h2>What each book has in common</h2>
<p>{P.get('coltext', 'A dot means the book has it. “Adult” means it was written for adults, not teens or kids.')}</p>
<table class="tb"><thead><tr><th scope="col">Book</th>{heads}</tr></thead><tbody>{rows}</tbody></table>
<h2>The {n} books</h2>
{cards}<h2>If you only want one</h2>
<ul class="pick">{''.join(f'<li><b>{e(a)}:</b> {e(typo(b))}</li>' for a, b in P['one'])}</ul>
{P.get('more', '')}<h2>Questions people ask</h2><div class="faq">{''.join(f'<details><summary>{e(typo(q))}</summary><p>{e(typo(a))}</p></details>' for q, a in P['qs'])}</div>
<p style="margin-top:28px">{'I made these for movies too' if P.get('kind') else 'I made these for other movies too'}: books like {lk[0]}, {lk[1]} and {lk[2]}.</p>
<div class="fineprint"><p class="fine">Checked {P.get('checked', CHECKED)}. Release dates can move. The Monster on TV is my own novel and isn’t out until March 9, 2027. Details come from {', '.join(f'<a href="{u}" target="_blank" rel="noopener">{t}</a>' for u, t in P['src'])} and the publishers. {'This page isn’t connected to the author or the publisher of Dungeon Crawler Carl.' if P.get('kind') else 'This page isn’t connected to the movie or its studio.'}</p></div>
</article>
</main>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
''')
    print(P['f'], n)
if __name__ == '__main__':
    import sys   # python3 tools/bookslike.py [one-page.html]
    for i, P in enumerate(PAGES):
        if len(sys.argv) < 2 or P['f'] in sys.argv[1:]: build(i, P)
