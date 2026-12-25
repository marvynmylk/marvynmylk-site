"""The tap-through stories, one list per section. Every number here comes from the page it links to (p).
k: 'swing' (drag to guess where a town landed), 'ask' (pick an answer; a = index of the right one),
'big' (one big line over the page's picture)."""
SW = lambda p: dict(k='swing', p=p)
ASK = lambda p, q, o, a, r: dict(k='ask', p=p, q=q, o=o, a=a, r=r)
BIG = lambda p, q: dict(k='big', p=p, q=q)
M = 'the-monster-on-tv/'
SLIDES = {
    'elections': [
        ASK('articles/alabama-governor-2026-tuberville-jones-county-results.html', 'How many votes decided the Alabama governor’s race?', ['66,042', '266,042', '466,042'], 0, 'Tuberville beat Jones by 66,042.'),
        ASK('districts/alabama-senate-district-7.html', 'How many votes flipped Senate District 7?', ['64,600', '6,460', '646'], 2, 'Jared Sluss won it by 646.'),
        BIG('articles/alabama-voter-report-2026.html', '1.69 million voted. 2.16 million didn’t.'),
        ASK('districts/alabama-house-district-10.html', 'Marilyn Lands lost by 973 votes in 2022. In 2026 she won by…', ['42', '420', '4,207'], 2, 'She ran again and won by 4,207.'),
        SW('articles/is-alabama-turning-blue.html'),
        ASK('articles/tennessee-governor-2026-blackburn-green.html', 'Republicans won Tennessee by 32% in 2022. And in 2026?', ['About 3%', 'About 13%', 'About 23%'], 0, 'Blackburn won by 2.6%. That’s 54,183 votes.'),
        ASK('guides/early-voting-in-alabama.html', 'How many states let anyone vote early, no excuse?', ['17', '32', '47'], 2, '47 of them. Alabama isn’t one.'),
        BIG('articles/jones-won-no-democrat-ran-alabama-2026.html', 'He won 6 districts where no Democrat even ran.'),
    ],
    'town': [
        SW('limestone-county/athens.html'), SW('articles/auburn-voted-against-tuberville.html'), SW('colbert-county/muscle-shoals.html'),
        SW('mobile-county/mobile-county-2026.html'), SW('etowah-county/gadsden.html'), SW('shelby-county/shelby-county-2026.html'),
        SW('lauderdale-county/florence.html'),
        BIG('articles/alabama-counties-you-have-been-to.html', '67 counties. How many have you been to?'),
        BIG('articles/did-your-county-move-left-alabama-2026.html', 'Now look up your county.'),
    ],
    'know': [
        ASK('articles/how-to-run-for-office-in-alabama.html', 'Alabama had 140 legislative races in 2026. How many had just one name on the ballot?', ['8', '28', '88'], 2, '88 of them were over before anyone voted.'),
        ASK('guides/how-to-vote-in-alabama.html', 'Does Alabama have early voting?', ['Yes', 'No'], 1, 'No. It’s Election Day, or absentee with an excuse.'),
        BIG('articles/holidays-family-votes-differently.html', '72% of us hoped to skip politics at the holidays.'),
        ASK('articles/alabama-universal-healthcare-small-business.html', 'How many small Alabama businesses offered health insurance in 2025?', ['About 1 in 3', 'About 2 in 3', 'Nearly all'], 0, 'About 32%. For bigger ones it’s about 97%.'),
        BIG('articles/who-represents-your-alabama-county.html', '140 lawmakers. Which ones are yours?'),
        BIG('guides/alabama-election-dates-2027-2028.html', 'The next statewide election is March 7, 2028.'),
    ],
    'reality': [
        ASK('articles/closest-reality-tv-votes.html', '78 Survivor and Big Brother finales. How many came down to one vote?', ['3', '9', '16'], 2, '16 of them. One vote.'),
        ASK('articles/how-audience-voting-works-on-reality-tv.html', 'Who picks the winner of Big Brother US?', ['America', 'A jury of evicted players', 'The producers'], 1, 'The jury. America only picks its favorite.'),
        BIG('articles/reality-show-simulator.html', 'Put your friends in a house. See who wins.'),
        ASK('articles/closest-reality-tv-votes.html', 'Ruben beat Clay on American Idol in 2003 by about…', ['Half a point', '5 points', '15 points'], 0, '50.28% to 49.72%, from over 24 million votes.'),
        BIG('articles/which-reality-contestant-are-you.html', 'Villain or fan favorite? Eight questions.'),
        BIG('articles/how-to-play-big-brother-at-home.html', 'You can run a whole season in your living room.'),
        BIG('articles/reality-shows-you-have-watched.html', '48 reality shows. How many have you watched?'),
        BIG('articles/reality-tv-bingo.html', 'Bingo for tonight’s episode.'),
    ],
    'books': [
        BIG('articles/books-like-the-hunger-games-for-adults.html', 'You’re grown now. The arena’s still fun.'),
        ASK('articles/books-to-read-before-the-movie-2027.html', 'Which sisters play the sisters in The Nightingale?', ['The Olsens', 'The Fannings', 'The Haims'], 1, 'Dakota and Elle Fanning. In theaters March 19.'),
        BIG('articles/scary-movies-coming-out-2027.html', '13 scary movies by the end of May. Who’s going with you?'),
        BIG('articles/what-book-should-i-give-a-friend.html', 'Tell me about your friend. I’ll pick the book.'),
        BIG('articles/space-books-for-people-who-dont-read-sci-fi.html', 'You don’t need to know what a warp drive is.'),
        BIG('articles/books-for-anyone-who-grew-up-different.html', 'For the quiet one. Or the one who was too much.'),
        BIG('articles/school-books-you-really-read.html', 'Be honest. Which ones did you fake?'),
        BIG('articles/how-to-host-a-book-swap-party.html', 'Everybody brings one. Everybody leaves with one.'),
        BIG('no-takebacks/index.html', 'Could you write without a delete key?'),
    ],
    'play': [
        BIG(M + 'reality-check-game.html', 'Eight players. 14 endings. Which one do you get?'),
        ASK(M + 'would-america-save-you.html', 'You’re in the pod. America’s watching. What do you do?', ['Smile and wave', 'Tell the truth', 'Cry a little'], -1, 'Bold. Now see if they save you.'),
        BIG('articles/huntsville-space-quiz.html', 'Twelve questions about the Rocket City.'),
        BIG('articles/which-reality-contestant-are-you.html', 'Find out what kind of player you’d be.'),
        BIG('articles/reality-show-simulator.html', 'Cast your group chat in a reality show.'),
        BIG('articles/alabama-places-you-have-been-to.html', '40 places in Alabama. How many have you seen?'),
        BIG(M + 'pop.html', 'Pop a bubble. See what’s inside.'),
    ],
    'monster': [
        ASK(M + 'reality-check.html', 'Two players float in pods outside the ship. America votes on…', ['Who to send home', 'Who to save'], 1, 'Who to save. The other one goes back to Earth.'),
        ASK(M + 'novus.html', 'Lora’s eyes just turned pink on live TV. She’s feeling…', ['Fear', 'Attraction', 'Anger'], 1, 'Attraction. And everybody saw it.'),
        BIG(M + 'characters.html', 'Meet Lora, Jonah and the rest of the ship.'),
        BIG(M + 'reality-check-game.html', 'Think you’d last? Play a season.'),
        BIG(M + 'index.html', 'She can’t hide a single thing she feels.'),
    ],
}
