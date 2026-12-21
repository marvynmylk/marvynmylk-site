# Turning on The Ninth Player

Do this once, signed in to a Google account made for Marvyn Mylk (player emails and the script show the account's name). About ten minutes.

1. Make a new Google Sheet. Open Extensions > Apps Script.
2. Delete what's there, paste in all of `engine.gs`, and save.
3. Run `setup`. Google asks for permission the first time. The tabs appear in the sheet.
4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the web app address.
5. Put that address in `API` at the top of `the-monster-on-tv/ninth-player.js`.
6. In the Settings tab, turn "Show is on" to ON when you're ready. "Email players for me" stays OFF unless you want the sheet to send the emails.

## Week to week

- Auditions land in the Casting tab. Pick the thumbs up in the first column. At eight, the season schedules itself.
- To invite somebody, type their name in the Name column. Their message and private link fill in for you to send.
- The Messages tab holds the note to send each player.
- "Busiest minute" in the Episodes tab shows a sudden pile of votes. One vote per phone stops casual repeat voting, not a determined cheater.

## Before the pages go live

Get Marvyn's yes, then add both pages to `tools/footer.py`, `tools/pages.json` and the sitemap, and re-run `tools/page_end.py` on every page.

Test: `node --test tools/ninth-player/test/season.test.js`
