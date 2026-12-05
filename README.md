# Our Phase 10

Live artifact: https://claude.ai/artifact/E94Jf7kUaAtoVSqrF5iPQ8
Artifact slug: 6a66ca07-072c-4e83-b52e-bb8977cf14fd

`index.html` is the whole app. The first commit is the live artifact exactly as it was
(version 1796436117-4e96), with no changes.

## What it is

A two-player scorekeeper (Aaron and Corrina) for our house version of Phase 10, played
with real cards on a table, mostly on an iPhone.

## Keep

- Our 10 custom phases, each using all 10 cards
- Landscape and portrait layouts that fill the screen
- Big popping phase numbers and the bright colorful look
- Example card row per player (oval = set, line = run, dashed = one color)
- Made phase = 0 points. Not made = 50, plus 5 per 10-12, 10 per Skip, 20 per Wild
- Tap "this hand" to type a score
- Undo, Save hand, New game (tap twice), Phases view

## Saved scores

Do not break saved scores. They are in localStorage key `p10`:

```
{names:[a,b], hands:[[{v,c,n,t},{v,c,n,t}], ...]}
```

- `v` = points
- `c` = made phase
- `n` = [10-12, skip, wild] counts
- `t` = typed score or null

## Publishing

- Publish changes only to the artifact above. Never create a new artifact.
- Read the artifact's current version first and use it as the base version.
- Don't change behavior or design unless asked.
- Never use em dashes, in the app or in these notes.
