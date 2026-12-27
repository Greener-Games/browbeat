# The mascot

A cartoon sausage dog, red at the back and blue at the front. He doesn't have a name yet, so the code calls him the dog.

To see every costume, reaction and rule on one page, run `npm run dev` and open `/mascot`. That page is left out of the real build.

## Who he is

- **One dog who dresses up.** Each deck gets a costume, never a different animal or a second character.
- **He joins in.** He's the timer, he reacts to answers, and he acts out the clue rules. Before adding him somewhere new, give him a job to do there.
- **Eager and a bit hopeless.** He's thrilled by a right answer and crushed by a pass. He's never smug, and never laughs at the players.
- **He doesn't talk.** The words on screen belong to the game.

## How he looks

- **Two halves that nearly touch.** That's the So Close joke, so keep the gap in his middle when he's standing. It closes when he reacts, or when a costume runs across it.
- **Red back, blue front, red ears.** Blue means correct and red means pass everywhere in the game. Never recolour him to match a deck; his costume does that.
- **Flat shapes.** No outlines, gradients or shadows. Lines are only for small details such as his mouth, with round ends.
- **Always side on, facing right.**
- **His body stretches as a plain sausage.** No spring or concertina middle, which looks like a well-known film character.
- **No everyday clothes.** He wears nothing on the home screen and app icon.
- **Our own costumes only.** Suggest a theme with ordinary things, such as a cape or 3D glasses. Don't copy a real character's outfit, a logo or a team kit.

## Where he appears

| Screen  | What he does                                                                |
| ------- | --------------------------------------------------------------------------- |
| Home    | Is the logo, with the name along his body                                   |
| Setup   | Wears the deck's costume and acts out the chosen rule                       |
| Play    | Is the timer: starts very long, shrinks towards his head, panics at 10      |
| Got it  | Leaps, ears flying                                                          |
| Pass    | Flops flat on the floor                                                     |
| Time up | A stunned little stub                                                       |
| Results | Flat out for 0, pleased for a score, crowned for one right every 10 seconds |

While playing, he keeps the face for the rule in play (a zipped mouth for No talking) until he panics.

## Where the code lives

| File                                | What's in it                                        |
| ----------------------------------- | --------------------------------------------------- |
| `src/components/dog/SausageDog.vue` | His body, poses, stretching and movement            |
| `src/components/dog/DogHead.vue`    | His face and ears                                   |
| `src/components/dog/DogLeg.vue`     | A leg, with or without a boot                       |
| `src/data/costumes.ts`              | A costume for each deck, and the winner's crown     |
| `src/data/dogMoods.ts`              | His moods, and how he acts out each rule            |
| `src/views/MascotView.vue`          | The `/mascot` preview page                          |
| `tests/mascot.test.ts`              | Fails if a deck has no costume or a rule has no act |

The main props on `SausageDog`:

- `costume`: usually `COSTUMES[deck.id]`.
- `mood` and `pose`: his face and his body.
- `acting`: a rule id. Replaces `mood`, and shows props such as a speech bubble or cup of tea.
- `red` and `blue`: extra length for each half. 50 and 0 is his normal size, and -28 and 0 is the stub.
- `view`: the part of the drawing to show, as x, y, width, height.

## The drawing grid

Everything is drawn on one grid, with x going right and y going down. His front end never moves. When he stretches, his back end moves left.

| Part                      | Position                       |
| ------------------------- | ------------------------------ |
| Top of his head           | (258, 46)                      |
| Eyes                      | (262, 76) and (293, 76)        |
| Nose                      | (338, 96)                      |
| Mouth                     | (302, 118)                     |
| Neck, where a collar sits | (212, 146) to (286, 150)       |
| Body                      | y 130 to 230, with x up to 282 |
| Floor                     | y 270                          |

## Adding a costume

1. Add an entry to `COSTUMES`, keyed by the deck's id, with a comment saying what it is.
2. Pick one strong idea, usually a hat plus one other thing. He's about 5 cm wide on a phone, and smaller as the forehead timer.
3. Draw it as SVG in the layers it needs, using the colour tokens from `src/assets/main.css`, such as `var(--color-yellow)`:

   | Layer        | Use it for                                          |
   | ------------ | --------------------------------------------------- |
   | `back`       | Behind all of him, such as a cape                   |
   | `body`       | On his body, near the front                         |
   | `bodyWrap`   | Covers his whole body and stretches with him        |
   | `neck`       | Collars, scarves and medals                         |
   | `behindHead` | Manes                                               |
   | `mask`       | On his face, under his eyes                         |
   | `glasses`    | On his face, over his eyes                          |
   | `hat`        | On top of his head                                  |
   | `sheet`      | Covers all of him. Needs a `flatSheet` for his flop |
   | `prop`       | Beside him, on the setup screen only                |

4. Set `boots` for boots, `joined` if the costume runs across the gap in his middle, and `headroom` if a hat goes above y -30.
5. Check it on `/mascot` in all six columns. His eyes must show in every one except under a sheet, and his flop has no neck, so `neck` pieces disappear there.
6. Check the colours against the pink pages and the lilac results header.

## Adding a mood

Add its name to `DogMood` and its face to `DOG_FACES` in `src/data/dogMoods.ts`. A new kind of eyes or mouth also needs drawing in `DogHead.vue`.

## Adding a rule

Add its act to `RULE_ACTS`: a mood, plus a `prop` beside his head or a `disguise` over his face if the mood isn't enough. It has to work on top of any costume.

## Adding a pose

Add it to `Pose` in `SausageDog.vue`, with an angle for each leg in `LEGS`. Then add a column to `MascotView.vue`.

## Movement

- Animate `transform` only, so it stays smooth on older phones.
- Keep loops small while a card is showing. The card is what people need to read.
- Put new animations inside the `prefers-reduced-motion: no-preference` block.

## App icon

`public/icon.svg` is his head on pink. The three PNGs are made from it, so export them again at 180, 192 and 512 pixels if it changes.

## Ideas not built yet

- A bark for a right answer and a whine for a pass.
- Costumes to unlock.
- A name.
