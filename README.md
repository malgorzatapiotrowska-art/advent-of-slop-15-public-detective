# The Public Detective: It's All Connected

Day 15 of [Advent of AI Slop](https://advent-of-slop.quesma.com), "Public detective".

A corkboard pinned with twelve real conspiracy theories: Phantom Time, Finland and Bielefeld not existing, Birds
Aren't Real, the staged moon landing, Flat Earth, Area 51, Paul is dead, Avril's replacement, Denver Airport's
bunkers, Mattress Firm and the Shakespeare authorship question. Drag red string from one case to another and a sticky
note explains, with unshakeable numerology, how they are connected. Keep going until the paranoia meter fills up,
the lights flicker and the birds start flying past with their red lights blinking. Tap a case to open its file.

Satire. It plays along and debunks nothing.

Live: https://malgorzatapiotrowska-art.github.io/advent-of-slop-15-public-detective/

## Sources

- The theories are well-known ones; summaries written from general knowledge, e.g. Wikipedia's
  [list of conspiracy theories](https://en.wikipedia.org/wiki/List_of_conspiracy_theories),
  [Phantom time hypothesis](https://en.wikipedia.org/wiki/Phantom_time_hypothesis),
  [Bielefeld conspiracy](https://en.wikipedia.org/wiki/Bielefeld_conspiracy),
  [Birds Aren't Real](https://en.wikipedia.org/wiki/Birds_Aren%27t_Real),
  [Finland conspiracy theory](https://en.wikipedia.org/wiki/Finland_conspiracy_theory).
- Fonts: [Permanent Marker](https://fonts.google.com/specimen/Permanent+Marker) and
  [Special Elite](https://fonts.google.com/specimen/Special+Elite) from Google Fonts.
- Pictures are emoji; cork, paper, pins and string are CSS and SVG.

## How it was made

Built by Claude Opus 5.5 (Anthropic), working as an agent in Claude, from a one-line brief ("real conspiracy
theories, play along"). Vite and TypeScript, no other libraries. Roughly 150k tokens, including setup and testing.

```sh
pnpm install
pnpm dev
pnpm build
```
