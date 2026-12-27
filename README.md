# So Close

A quick guessing game for one phone. One side sees the card and describes it or acts it out, the other side guesses, and you beat the clock.

Built with Vue 3, TypeScript, Pinia, Vue Router and Tailwind CSS 4, from [Vue_Template_Project](https://github.com/TomGreener91/Vue_Template_Project). There is no backend: everything stays on the phone.

## How to play

Open a series, pick a deck, then choose how to give clues, a round length and how you want to hold the phone:

- **In your hand** (default): the person holding the phone sees the card and gives the clues. They press **Got it** or **Pass**.
- **On your forehead**: the guesser holds the phone sideways on their forehead, facing everyone else. The countdown starts when it's still. Tilt the screen to the floor for a correct guess, or to the ceiling to pass, then come back level for the next card.

When time's up, the results list shows every card. Tap one to change its result. On a keyboard, the down arrow is correct and the up arrow is pass.

If a phone has no motion sensor or refuses access, forehead rounds switch to in-hand.

## Getting started

Needs Node.js `>=22.13.0` (24 LTS is pinned in `.nvmrc`).

```sh
npm install
npm run dev
```

Motion sensors only work over HTTPS, so test tilting on a deployed build rather than on `http://<your-ip>`.

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Dev server with hot reload                    |
| `npm test`             | Unit tests for the rules, tilt maths, decks   |
| `npm run lint`         | ESLint, Stylelint, Prettier check and vue-tsc |
| `npm run build`        | Type-check and production build into `dist/`  |
| `npm run health-check` | The same quality gate CI runs                 |

## Structure

```text
src/
  types/        Game types
  data/         Rules, series, costumes, and one file per deck
  services/     Round rules, tilt maths, sound, sensors, storage (no Vue code)
  stores/       Pinia: settings, seen cards, the current game
  composables/  Live round, sensor, text fitting, wake lock
  components/   The mascot, folding series, the split disc, card text
  views/        Home, Setup, Play, Results
tests/          Vitest
```

### Rules

Rules are the ways to give clues, such as No talking or Hum it. They live in `src/data/rules.ts`. Each deck lists the ones that suit its cards in `rules`, with its default first, and the setup screen only offers a choice when there's more than one. To add a rule, add its id to `RuleId` in `src/types/game.ts`, its wording to `RULES`, and how the mascot acts it out to `RULE_ACTS` in `src/data/dogMoods.ts`.

### Adding a deck

Copy a file in `src/data/decks/`, then add it to a series in `src/data/series.ts`. A new series also needs two colours in `SeriesFold.vue`. Then give the mascot something to wear for it in `src/data/costumes.ts`. Tests check that each deck has a costume, at least 50 cards, no repeats and nothing too long to read.

### The mascot

A sausage dog who is the logo, the timer and the one reacting to every answer. [docs/MASCOT.md](docs/MASCOT.md) covers how he looks and behaves, and how to add costumes, moods and poses. Run `npm run dev` and open `/mascot` to see everything he can do on one page.

## Hosting

`netlify.toml` holds the build settings for Netlify. GitHub Actions deploys every push to `main` once the tests pass, using the `NETLIFY_AUTH_TOKEN` Actions secret. Without that secret, the deploy is skipped.
