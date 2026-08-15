# Nord & Bert — Graphical Edition

An unofficial graphical adaptation of *Nord and Bert Couldn't Make Head or Tail of It*, written by Jeff O'Neill and published by Infocom in 1987.

This edition selects seven chapters and reimplements them as connected graphical mini-games:

1. **The Shopping Bizarre** — an illustrated supermarket of homophone transformations
2. **Playing Jacks** — a transforming toy-machine control panel
3. **Buy the Farm** — an illustrated board game of literal clichés
4. **Act the Part** — a live television gag show
5. **The Manor of Speaking** — a cutaway-house escape room
6. **Shake a Tower** — a kinetic paper-cut spoonerism journey
7. **Meet the Mayor** — a civic finale combining earlier ideas

The first six chapters can be played in any order. Their completion codes unlock the seventh. Progress is saved locally on the player's device. Failed attempts do not remove progress, and every screen supports keyboard, touch, reduced-motion preferences, and small viewports.

## Puzzle fidelity

The puzzle model in [`app/game-data.ts`](app/game-data.ts) was checked against the historical ZIL source. The seven-chapter edition contains 102 score points and preserves the selected transformations, prerequisite actions, inventory dependencies, chapter passwords, and final unlock structure. The interface never presents complete solutions as multiple-choice answers: homophones and spoonerisms are discovered by relabeling, machine puzzles use persistent controls, and physical actions are assembled from movable word tiles or entered directly.

Every successful move pauses on a dedicated reveal that keeps the submitted solution, before/after wordplay, and source-derived comic payoff visible until the player chooses to continue. The cover, chapter vignettes, and supermarket scenes were created for this graphical edition.

Historical source reference: [the-infocom-files/nordandbert](https://github.com/the-infocom-files/nordandbert).

Live edition: [nord-and-bert.netlify.app](https://nord-and-bert.netlify.app/).

## Development

```sh
npm install
npm run dev
```

Build and run all puzzle-path checks:

```sh
npm test
```

The static export is written to `out/`.

## Credits

The original game, *Nord and Bert Couldn't Make Head or Tail of It*, was written by Jeff O'Neill and published by Infocom in 1987. Its game design, characters, original writing, and original puzzles should be credited to Jeff O'Neill and Infocom.

This unofficial graphical edition was created with OpenAI Codex. Its selection and restructuring of material, newly written connective copy, transcription, answer recognition, artwork, interface, code, and tests belong to this edition. Any error in any of those areas is ours—not Jeff O'Neill's, Infocom's, or the original game's.

This project is not affiliated with or endorsed by Activision.

See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) for provenance details.
