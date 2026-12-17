# Blackjack Odds Desk

A self-contained blackjack expected-value dashboard (single static `index.html`, no build step).

**Rules modeled:** 6 decks · dealer hits soft 17 · late surrender · double after split · blackjack pays 3:2.

## What's here
- `index.html` — the entire app (HTML + CSS + JS inline). A recursive solver computes win/push/lose
  and EV for stand/hit/double/split/surrender, an EV heatmap for every starting hand vs. dealer up card,
  and a Hi-Lo true-count adjustment.
- `trainer.html` — **Count Trainer.** An auto-dealt shoe game for practicing Hi-Lo counting:
  - Deals like a real table (2–8 decks, cut card, optional bot players who play basic strategy) and waits for your
    decisions, made with real table signals on the felt (mouse or touch):
    | Decision | Motion |
    |---|---|
    | Hit | Tap the felt |
    | Stand | Wave back and forth (fires as soon as you reverse) |
    | Double | Drag a chip from your stack onto your bet |
    | Split | Draw a V |
    | Surrender | Draw one straight line behind your chips |
    | Insurance / decline | Drag a chip onto the insurance line / wave it off |
    | Next hand | Tap the felt |

    Keyboard shortcuts (`H S D P R`, `I`/`N`, `Space`) also work, and on-screen buttons can be re-enabled in settings.
  - Before each hand you place a bet (tap your chip stack / the bet circle, quick chips, or keys 1–9) and it's graded
    against a Hi-Lo ramp: bet (true count − 1) units, min 1, capped at your spread (1–4, 1–8 or 1–12).
  - Bets within 1 unit of the ramp count as correct (within 2 once the ramp is 4+ units, i.e. TC +5 and up), and bet sizing is tracked in its own accuracy bar (not the mistake log).
  - Before every reshuffle you're asked for your final running count for the shoe, even with regular quizzes off.
  - A Start screen appears before the first hand and again whenever the shoe is reshuffled.
  - Grades every decision against basic strategy for these rules, with an option to grade Illustrious 18 / Fab 4 index plays.
  - Quizzes you on the running count every few hands (switchable to true count or both in settings; estimate decks left from the discard tray for true count).
  - A **Net units** chart plots seven cumulative lines: actual; theoretical from the dealt cards with your play and with
    perfect play; basic-strategy theoretical from the true count with your bets and with the ramp's bets; and true-count theoretical for your play + your bets and for perfect play (index plays) + perfect bets. Toggle lines from
    the legend; **Expand** opens a large view (Esc closes).
  - **Hand history** logs every hand (TC, bet vs ramp, cards, plays, result) with three figures: **actual**, **theoretical
    with your play** (your bet × the 3-card value, minus each misplay's EV cost from a built-in infinite-deck calculator),
    and **theoretical with perfect play**, both from the value of the 3 dealt cards (your two + dealer upcard). Actual − your play = luck of the draw;
    misplays and bet sizing (vs the ramp, at your edge for that count) are shown separately.
  - Your bet resets to 1 unit at the start of every new shoe.
  - A **True count** chart shows the TC at each bet (shoe boundaries marked, break-even line at +1) above a bet panel (your bet as gray bars vs the ramp bet as a dark line), plus a **Bets by true count** bubble scatter (bubble size = hands, blue on the ramp, orange off, ramp as a staircase) with how often you saw +2/+3/+5 and what the ramp should earn at those counts.
  - Expected values use edge-by-true-count tables measured from 600M simulated hands each: basic strategy (≈ −0.52% at TC 0, rising ~0.55% per TC) and with index plays + insurance (much steeper at high counts, e.g. +3.4% vs +2.6% at TC +6). The trainer picks the one matching your "Grade count deviations" setting.
  - **Drills** (practice only, never touch stats): Deviations (TC shown, set around each trigger), Soft totals, and Doubles; 10/20/30 hands with instant feedback and a final score with your misses.
  - An **Index plays cheat sheet** (sidebar, expandable to full screen) with Surrender / No surrender and H17 / S17 toggles; H17 + surrender (the game's rules) matches exactly what is graded. With those rules it also shows what each index play is worth (units per 100 hands and per occurrence, from a 1.6-billion-hand paired simulation at 6 decks / 80% pen / 1–8 spread): about +0.26 units per 100 hands in total, led by insurance.
  - **Simulate perfect play** runs 1,000–1,000,000 hands with perfect basic strategy (plus index plays if enabled) and ramp
    betting on your current table settings, and charts simulated net units against expected with ±1σ/±2σ bands. It uses
    its own shoe and never touches your stats.
  - An **Accuracy trend** chart (graph buttons on Strategy and Count quiz in the Session box) shows smoothed rolling accuracy (last 20 / 50 / 100) or cumulative accuracy for plays, bets and count quizzes against hand number; plays and bets are backfilled from the hand history, and count from the last 30 saved quiz answers (positions estimated).
  - End-of-shoe summary on the reshuffle screen: count, bet, play and index-play accuracy for that shoe, and a sparkline of net units from the start of the shoe to the end, plus **Retry mistakes**, which replays each missed decision (same cards, true count shown) as a practice drill that doesn't touch your stats. The mistake log now shows the true count for each miss.
  - **Late surrender** can be turned off in settings (No surrender). Surrender is then never offered, grading uses no-surrender basic strategy and index plays (e.g. 16 vs 10 stands at TC 0+), the cheat sheet switches to match, and the expected-value lines drop about 0.09%.
  - With feedback set to Mistakes only, a mistake alert clears when the next hand starts.
  - The Net units chart also has a dotted gray **flat 1 unit, basic strategy** line: the expected result of betting 1 unit every hand with basic strategy, from each hand's true count.
  - A **Results** card: share of hands won (blackjacks shown separately), pushed, surrendered and lost, then the same split by starting bet size with net units and units per hand, plus how doubled hands turned out. A **By bet size / By true count** switch regroups the table by the true count when each hand was dealt (floored; below −2 and +6 up are grouped), with the average bet per count. It starts from the saved hand history (last 1,000 hands) and adds every hand after that.
  - Slip guard: hitting a hard 17 or more, or standing on 11 or less, asks you to repeat the move to confirm (any other move replaces it).
  - The Net units tile in the Session box has a graph button that opens the full-screen net units chart.
  - A **Speed** view of the same chart times each decision (hit, stand, double, split, surrender, insurance) from when the game waits on you until you act; anything over 10 seconds is capped at 10 seconds so walking away doesn't skew it. The Strategy row shows your average over the last 50 timed decisions.
  - Each accuracy row in the Session box (Hard, Soft, Pairs, Insurance, Bet size, Index plays) shows its miss count and opens that category's misses, grouped by spot (with miss rate) and newest first.
  - Play feedback under the table can be set to All, Mistakes only, or Off (quick button or settings); grading and stats keep recording.
  - Keeps every chart point and every mistake/leak (with how often each spot came up); the hand history keeps the last 1,000 hands.
    If browser storage ever fills, the oldest chart points are thinned rather than losing a save.
  - Tracks accuracy by hand type, recent mistakes, repeat leaks and a quiz log (saved in your browser's localStorage).
- `vercel.json` — static hosting config (clean URLs, no-cache revalidate).

## Deploy on Vercel (Git auto-deploy)
1. Push this repo to GitHub (see below).
2. In the Vercel dashboard: **Add New → Project → Import** this repo.
3. Framework preset: **Other**. Root directory: `./`. No build command, no output dir — it's static.
4. **Deploy.** Every future `git push` to the default branch redeploys automatically.

## Push to GitHub
```bash
gh repo create blackjack-odds --public --source=. --push   # with the GitHub CLI
# — or, manually —
git remote add origin git@github.com:<you>/blackjack-odds.git
git push -u origin main
```

## Local preview
```bash
python3 -m http.server 4599
# open http://localhost:4599
```

## Offline / install

Both pages work offline. A service worker (`sw.js`) saves a copy of the pages and icons the first time you open the site; after that it always fetches the latest version when you're online and falls back to the saved copy when you're not. Stats are kept in your browser's localStorage, so they work offline too. You can also install it as an app (`manifest.webmanifest`): on iPhone, Share → Add to Home Screen; on Android / desktop Chrome, Install app.

## Sync between devices

Settings → **Sync code**: enter the same code on each device and tap **Turn on sync**. Stats (not settings) are saved under that code via `api/sync.js` (a Vercel function backed by a Vercel Blob store; the code is SHA-256 hashed in the browser and only the hash is sent). Each device pushes a few seconds after every hand and pulls when opened, when it comes back online, and every minute while idle. Newer stats from another device load between hands. If two devices both played since the last sync you're asked which to keep. Anyone who knows a code can read and overwrite its stats, so use something not easy to guess.
