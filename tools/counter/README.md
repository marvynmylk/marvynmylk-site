# The counter for Light Up Alabama

Built and tested on a practice copy. Not switched on. Needs Wesley's yes and a free Cloudflare account.

Keeps: players per county, which counties sent the early voting email, whose link a player used. Never gets names, emails or messages.

## Switch it on
1. Free Cloudflare account. Make a D1 database called `light-up-alabama`, and put its id in `wrangler.toml`.
2. `python3 tools/counter/schema.py`, then from this folder: `npx wrangler d1 execute light-up-alabama --remote --file schema.sql` and `npx wrangler deploy`. (Or connect this repo in Cloudflare with `tools/counter` as the root folder.)
3. Put the address it prints into `const API=window.LU_API||''` in `lightup/light.js`. Until then the game shows pretend players, so never put the page live with that blank.
4. Add `/light /lightup/ 302` to `_redirects` (check that `?f=` and `?c=` survive), take `noindex` off `lightup/index.html`, then the usual new-page steps in CLAUDE.md.

## Good to know
- Free limits: 100,000 requests and 100,000 rows written a day. Past that, the game still plays and counts people the next time they open it.
- 60 new players a day from one internet connection. Raise `PER_DAY` in `worker.js` if a big group plays together.
- The first county to reach its goal is the winner and stays the winner.
- A new race: clear `players`, and set `players`, `mails` to 0 and `full_at` to NULL in `counts`. Ask first, it can't be undone.
