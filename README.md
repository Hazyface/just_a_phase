# Just a Phase

Play it here: https://hazyface.github.io/just_a_phase/

Code: https://github.com/Hazyface/just_a_phase

`index.html` is the whole app. It started as a Claude artifact
(https://claude.ai/artifact/E94Jf7kUaAtoVSqrF5iPQ8, version 1796436117-4e96). The artifact is no
longer updated: GitHub Pages is its home now.

## What it is

A scorekeeper for 2 to 6 players (usually two: Aaron and Corrina) for our house version of
Phase 10, played with real cards on a table, mostly on an iPhone.

## Keep

- Our 10 custom phases, each using all 10 cards
- Landscape and portrait layouts that fill the screen. On big landscape screens (an iPad),
  the scoring buttons sit two by two, and the phase number, phase name, Made phase button
  and bottom buttons are bigger.
- Popping phase numbers (a compact circle) and the bright colorful look
- Dark mode, always on: dark panels and background, with the bright phase colors and cards on top
- Example cards inside each phase card: always one row of 10, shaped like playing cards.
  Every group has the same dashed box around it; the cards show what the group is.
  The boxes' corners match the cards' corners. Every 0.8 seconds the cards move up one to show
  every way to make the phase: the numbers fade out and back in, and the color cards blend into
  the next color. Groups of the same kind count up side by side: 5 pairs start as
  1s, 2s, 3s, 4s, 5s, then become 2s, 3s, 4s, 5s, 6s, and so on through 12. Runs slide
  along the same way (1-5 and 2-6, then 2-6 and 3-7), and one-color groups turn red,
  blue, green and yellow (red and blue, then blue and green). Sets and runs are white cards
  with dark numbers; one-color groups are filled with color and have no numbers.
  Phase 10's run in one color shows both.
- Changes get a preview (screenshots) before they are pushed.
- Top bar: "Just a Phase" on the left, a menu (three lines) on the right: Players, Load a
  game, Check for update, Sound and Keep screen awake.
- Players (menu): rename players, add players (up to 6) or take one out (2 at least). A new
  player starts on Phase 1 with 0 points (Load a game can give them a score). Taking a player
  out takes two taps (the second says "Take out") and takes their scores out of the game; Undo
  right after brings them back.
- With 2 players the screen is exactly as it always was. With 3 to 6, each player gets a smaller
  panel: the phase card (in the phase's color) has the phase number, name, phase and score on
  it, and under it one row of buttons: Made phase, 10-12, Skip, Wild and this hand. On a phone
  held upright the panels go one under another, with example cards for 3 or 4 players; on its
  side they go 3 across (4 as 2 by 2, 5 or 6 as 3 by 2), with example cards for 3. An iPad
  always shows the cards, and its buttons are taller.
- Load a game (menu): type each player's score and phase to put a game back, for example
  after a lost save or on a new Home Screen icon. It starts filled in with the current
  game, replaces the game on this device, and Undo right after brings the old one back.
- Check for update (menu): loads a newer version from GitHub if there is one (keeping the
  saved game and the hand being entered) or says "Up to date". The app also checks by
  itself when it opens, comes back to the front, and every 10 minutes, and puts a small
  green dot on the menu icon when a newer version is waiting. The check compares the
  page's style and script with GitHub's copy, so a change only to the HTML outside them
  won't count as an update.
- Sounds, made the same way as Farkler's (synthesized with Web Audio, nothing to download), and
  simple: a click for plain buttons, one fixed sound each for 10-12, Skip and Wild, a
  level-up for Made phase, a cash register for Save hand, a slide down for Undo, a chime for
  New game and Load a game, and a fanfare with applause for a win. Sound (menu, on unless
  turned off) is saved per device in localStorage key `p10sound`. On an iPhone, silent mode
  mutes them.
- Keep screen awake (menu, on unless turned off): keeps the screen on while the app is on
  screen, using the browser's screen wake lock. Safari grants it after a tap, so it starts
  with the first tap and comes back with the first tap after the app returns to the screen.
  The switch is saved per device in localStorage key `p10awake`. Browsers without a wake
  lock don't show it.
- Made phase = 0 points. Not made = 50, plus 5 per 10-12, 10 per Skip, 20 per Wild
- Made phase button in the top right of each phase card, and big scoring buttons
  (10-12, Skip, Wild, this hand) that take the rest of each player's panel
- Save hand needs someone to have tapped Made phase first (whoever goes out has made their
  phase). Until then it's dimmed, and tapping it says "Tap Made phase first". So an extra tap
  can't add a hand of 50s, and a second tap right after saving does nothing. After a save, a
  note shows what each player got (Aaron +0, Corrina +85; with 4 or more players, two to a
  line), and Undo takes the hand back.
- Whoever finishes Phase 10 wins. If more than one player finishes in the same hand, the lowest
  score wins, and a tie says "Tie! Replay phase 10".
- Tap "this hand" to type a score
- Undo, Save hand, New game (tap twice), Phases view (the list of all 10 phases, each with
  the same cycling cards as the game; it scrolls)

## Saved scores

Games are saved on the device, in the browser you play in. Safari and a Home Screen icon
each keep their own copy, so play from one place. A Home Screen icon keeps games longest.

Do not break saved scores. They are in localStorage key `p10`:

```
{names:[a,b], hands:[[{v,c,n,t},{v,c,n,t}], ...]}
```

With more players there are more names (2 to 6), and each hand has one `{v,c,n,t}` per player,
in the same order as the names. Adding a player adds `{v:0,c:false,n:[0,0,0],t:0}` to every
earlier hand; taking one out takes their entry out of every hand.

- `v` = points
- `c` = made phase
- `n` = [10-12, skip, wild] counts
- `t` = typed score or null

## Restore link

If a game is lost, the menu's Load a game is the easy way to put it back. A link can also
put the totals back:

```
https://hazyface.github.io/just_a_phase/#load-<score 1>-<phase 1>-<score 2>-<phase 2>
```

Phase is the phase the player is on (1 to 10, or 11 when all 10 are done). Add a score and
phase for each player, 2 to 6 players; a link with a different number of players than the game
changes the number of players (new ones are named Player 3 and so on). The link only loads
into an empty game, and only once per device (it remembers the link in localStorage key
`p10load`), so it never overwrites a game in progress. The loaded game is made of filler
hands: one per phase made, then one hand with the typed totals.

Restore of the 2026-12-05 game (Aaron 430 on Phase 7, Corrina 575 on Phase 6):
https://hazyface.github.io/just_a_phase/#load-430-7-575-6

## History

https://hazyface.github.io/just_a_phase/history/ shows every version with visible changes to
the interface (not changes only to the menu), on an iPhone and an iPad in portrait and
landscape. It is not linked from the app (the user didn't want it there): open it by its
address. Every picture shows the same sample game, so they differ only where the app changed.

- `history/revisions.json` lists the versions, oldest first.
- `history/shots/<id>/` holds each version's four pictures (WebP).
- `history/early/` keeps artifact stages 1 to 4, from before the move to code (stage 5 is the
  first commit). They're saved as `.txt` so the site never runs them: an old version served
  from the same site would share the saved game and could overwrite it.
- `history/shoot.js` makes the pictures (Node and Playwright).

When a change visibly changes the interface, add it to the history in the same pull request:

1. Commit the change.
2. Add an entry to `history/revisions.json`: id, title, date and commit of that change, source
   `git:<commit>`, a short note, and `"view": "phases"` if what changed is the Phases view.
3. Run `node history/shoot.js <id> git:<commit>` (add `phases` for the Phases view), or
   `node history/shoot.js all` to make every picture again. Commit the pictures.

## Publishing

- Every change goes out as a pull request on Hazyface/just_a_phase, with preview screenshots.
  When it's approved, merge it with a merge commit (not squash, so the commit ids in the
  history stay right). GitHub deletes the branch, and GitHub Pages serves `index.html` from
  `main`.
- Don't change behavior or design unless asked.
- Never use em dashes, in the app or in these notes.
