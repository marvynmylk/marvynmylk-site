"""Marvyn's signature, used lightly. Run by page_end.py; safe to run more than once.
- Articles in his own voice: put <!--sig--> in the page where the letter ends
  (<!--sig ink--> on a light page, for dark ink). The signature writes itself there.
- Every page with the sign-up: it writes itself under "You're in. Talk soon." after someone joins, and is hidden until then.
Never on data, map, quiz or review pages, menus, share pictures or the footer."""
import re
CSS = '''/*mmsig*/.mmsig{margin:26px 0 34px}div.mmsig.mmsig img{display:block;width:210px;max-width:64%;height:auto;border:0;border-radius:0;box-shadow:none;aspect-ratio:auto;object-fit:contain}
.join .mmsig.joined{margin:12px 0 4px}.join .mmsig.joined img{width:190px;height:auto;border:0;border-radius:0;margin:0 auto}/*/mmsig*/
'''
def apply(s, root):
    s = re.sub(r'/\*mmsig\*/.*?/\*/mmsig\*/\n?', '', s, flags=re.S)
    s = re.sub(r'<script src="[^"]*assets/signature\.js" defer></script>\n?', '', s)
    s = re.sub(r'<!--sig( ink)?-->(<div class="mmsig">.*?</div>)?',
               lambda m: f'<!--sig{m[1] or ""}--><div class="mmsig"><img src="{root}images/signature.svg{"#ink" if m[1] else ""}" alt="Marvyn Mylk" width="1560" height="448"></div>', s, count=1, flags=re.S)
    if 'class="mmsig"' not in s and '<form class="signup"' not in s: return s
    s = s.replace('</style>', CSS + '</style>', 1)
    return s.replace('</body>', f'<script src="{root}assets/signature.js" defer></script>\n</body>', 1)
