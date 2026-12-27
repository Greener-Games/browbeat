/**
 * What the sausage dog wears for each deck, keyed by deck id.
 *
 * Every layer is SVG drawn on the same grid as SausageDog.vue. Useful landmarks when adding one:
 * the top of his head is about (258, 46), his eyes are at (262, 76) and (293, 76), his nose is at
 * (338, 96), and his neck runs from (212, 146) to (286, 150). Use the colour tokens from main.css.
 */
export interface Costume {
  /** Behind the whole dog, such as a cape. */
  back?: string;
  /** Over his body but under his neck and head. */
  body?: string;
  /** Like `body`, but covers all of him, so it's redrawn as he stretches. `backX` is his back end. */
  bodyWrap?: (backX: number) => string;
  /** Around his neck. Left off when he flops, because his neck isn't there. */
  neck?: string;
  /** Behind his head, such as a mane. */
  behindHead?: string;
  /** On his face, under his eyes. */
  mask?: string;
  /** On his face, over his eyes. */
  glasses?: string;
  /** On top of his head. */
  hat?: string;
  /** Over everything but his hat, redrawn as he stretches, and a version for when he's flat out. */
  sheet?: (backX: number) => string;
  flatSheet?: string;
  /** Beside him. Only shown on the setup screen, where there's room. */
  prop?: string;
  boots?: boolean;
  /** Closes the gap in his middle when the costume runs across it. */
  joined?: boolean;
  /** Extra room above his head for a tall hat, in drawing units. */
  headroom?: number;
}

const STRIPE = 13;

function stripes(backX: number): string {
  let bars = '';
  for (let x = 213; x > backX; x -= STRIPE * 2) {
    bars += `<rect x="${x}" y="130" width="${STRIPE}" height="100" fill="var(--color-ink)"/>`;
  }
  return `<rect x="${backX}" y="130" width="${226 - backX}" height="100" fill="var(--color-paper)"/>${bars}`;
}

function bedsheet(backX: number): string {
  const left = backX - 61;
  const points = Math.round((292 - left) / 48) * 2;
  let hem = '';
  for (let i = 1; i < points; i += 1) {
    const x = 292 - ((292 - left) * i) / points;
    hem += `L${x.toFixed(1)} ${i % 2 ? 222 : 238}`;
  }
  return `
    <path d="M${left} 236Q${left - 10} 126 ${left + 70} 124H196Q204 40 262 40Q316 42 314 96L300 150Q304 200 292 236${hem}Z" fill="var(--color-paper)"/>
    <circle cx="260" cy="82" r="12" fill="var(--color-ink)"/>
    <circle cx="290" cy="82" r="12" fill="var(--color-ink)"/>
    <circle cx="263" cy="79" r="4" fill="var(--color-paper)"/>
    <circle cx="293" cy="79" r="4" fill="var(--color-paper)"/>
  `;
}

export const COSTUMES: Record<string, Costume> = {
  // A cape and mask.
  characters: {
    back: `
      <path d="M196 134C140 120 60 110 -40 150C-20 170 -20 190 -34 214C60 190 130 200 206 206Z" fill="var(--color-green)"/>
    `,
    mask: `
      <path d="M240 72Q262 48 278 66Q294 48 314 72Q306 98 278 86Q250 98 240 72Z" fill="var(--color-yellow)"/>
    `,
    joined: true,
  },
  // A crown and ruff.
  history: {
    neck: `
      <circle cx="212" cy="150" r="13" fill="var(--color-paper)"/>
      <circle cx="230" cy="158" r="13" fill="var(--color-paper)"/>
      <circle cx="250" cy="162" r="13" fill="var(--color-paper)"/>
      <circle cx="270" cy="160" r="13" fill="var(--color-paper)"/>
      <circle cx="286" cy="152" r="13" fill="var(--color-paper)"/>
    `,
    hat: `
      <g transform="translate(258 52) rotate(-6)">
        <path d="M-36 2L-42 -36L-20 -18L0 -46L20 -18L42 -36L36 2Z" fill="var(--color-yellow)"/>
        <circle cx="0" cy="-11" r="5.5" fill="var(--color-red)"/>
        <circle cx="-20" cy="-8" r="4" fill="var(--color-green)"/>
        <circle cx="20" cy="-8" r="4" fill="var(--color-green)"/>
      </g>
    `,
  },
  // A swirling cape and a wicked moustache.
  villains: {
    joined: true,
    back: `
      <path d="M200 134C140 120 50 108 -46 140C-28 176 -34 214 -54 246C50 214 130 210 210 212Z" fill="var(--color-ink)"/>
    `,
    body: `
      <path d="M206 134C150 124 110 124 72 130C96 150 100 176 92 206C130 204 170 206 214 212Z" fill="var(--color-ink)"/>
    `,
    neck: `
      <path d="M184 50L200 170L262 180L300 158L292 140Z" fill="var(--color-ink)"/>
      <path d="M194 74L208 160L256 168L284 150Z" fill="var(--color-red)"/>
    `,
    glasses: `
      <path d="M246 52L272 62M308 52L286 62" stroke="var(--color-ink)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `,
    hat: `
      <path d="M318 118Q300 104 286 116Q276 126 262 116Q270 138 292 130Q306 126 318 118Z" fill="var(--color-ink)"/>
    `,
  },
  // A sweatband and medal.
  sport: {
    neck: `
      <path d="M222 142L250 190L276 146" stroke="var(--color-yellow)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="250" cy="200" r="17" fill="var(--color-yellow)"/>
      <circle cx="250" cy="200" r="9" fill="var(--color-paper)"/>
    `,
    hat: `
      <g transform="translate(0 4)">
        <path d="M206 74Q256 28 304 64L302 50Q256 10 212 58Z" fill="var(--color-yellow)"/>
      </g>
    `,
  },
  // 3D glasses.
  screen: {
    glasses: `
      <rect x="240" y="58" width="72" height="34" rx="6" fill="var(--color-paper)"/>
      <rect x="246" y="64" width="26" height="22" rx="3" fill="var(--color-red)"/>
      <rect x="280" y="64" width="26" height="22" rx="3" fill="var(--color-green)"/>
      <path d="M240 68L214 62" stroke="var(--color-paper)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `,
  },
  // A bucket hat and gold chain.
  nineties: {
    neck: `
      <circle cx="216" cy="146" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="224" cy="160" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="236" cy="171" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="250" cy="176" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="264" cy="172" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="276" cy="162" r="7.5" fill="var(--color-yellow)"/>
      <circle cx="283" cy="148" r="7.5" fill="var(--color-yellow)"/>
    `,
    hat: `
      <g transform="translate(258 52) rotate(-6)">
        <path d="M-28 -4L-22 -36H22L28 -4Z" fill="var(--color-lilac)"/>
        <path d="M-30 -8H30L48 12H-48Z" fill="var(--color-lilac)"/>
        <rect x="-28" y="-15" width="56" height="8" rx="0" fill="var(--color-yellow)"/>
      </g>
    `,
  },
  // Headphones.
  songs: {
    hat: `
      <path d="M216 78A46 50 0 0 1 300 58" stroke="var(--color-ink)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <rect x="208" y="70" width="24" height="40" rx="12" fill="var(--color-lilac)"/>
    `,
  },
  // A top hat and bow tie.
  musicals: {
    neck: `
      <path d="M250 168L222 152V184ZM250 168L278 152V184Z" fill="var(--color-red)"/>
      <circle cx="250" cy="168" r="7" fill="var(--color-yellow)"/>
    `,
    hat: `
      <g transform="translate(258 50) rotate(-8)">
        <rect x="-28" y="-62" width="56" height="62" rx="4" fill="var(--color-ink)"/>
        <rect x="-28" y="-18" width="56" height="10" rx="0" fill="var(--color-lilac)"/>
        <rect x="-46.0" y="-5" width="92" height="11" rx="5.5" fill="var(--color-ink)"/>
      </g>
    `,
  },
  // A bowler hat, with a cup of tea to hand.
  british: {
    hat: `
      <g transform="translate(258 48) rotate(-6)">
        <path d="M-32 0V-18A32 32 0 0 1 32 -18V0Z" fill="var(--color-ink)"/>
        <rect x="-32" y="-12" width="64" height="8" rx="0" fill="var(--color-yellow)"/>
        <rect x="-50.0" y="-5" width="100" height="11" rx="5.5" fill="var(--color-ink)"/>
      </g>
    `,
    prop: `
      <g transform="translate(350 196)">
        <path d="M-20 -14H20Q18 16 0 16Q-18 16 -20 -14Z" fill="var(--color-paper)"/>
        <path d="M20 -8Q34 -8 30 2Q26 8 16 6" stroke="var(--color-paper)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <rect x="-28" y="17" width="56" height="6" rx="3" fill="var(--color-paper)"/>
        <path d="M-6 -26Q-12 -34 -6 -42M8 -26Q2 -34 8 -42" stroke="var(--color-paper)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    `,
  },
  // A lion's mane.
  animals: {
    behindHead: `
      <g transform="translate(256 96) rotate(-190)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-166)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-142)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-118)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-94)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-70)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-46)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(-22)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(2)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(26)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(50)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <g transform="translate(256 96) rotate(74)">
        <ellipse cx="0" cy="-60" rx="17" ry="26" fill="var(--color-yellow)"/>
      </g>
      <circle cx="256" cy="96" r="58" fill="var(--color-yellow)"/>
    `,
  },
  // A chef's hat and neckerchief.
  food: {
    neck: `
      <path d="M212 146Q250 178 286 150L282 164L262 172L268 198L248 180L232 194L234 170Z" fill="var(--color-red)"/>
    `,
    hat: `
      <g transform="translate(258 54) rotate(-6)">
        <path d="M-30 0V-26C-56 -30 -50 -66 -24 -60C-18 -82 18 -82 24 -60C50 -66 56 -30 30 -26V0Z" fill="var(--color-paper)"/>
        <path d="M-28 -9H28" stroke="var(--color-ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    `,
  },
  // A mime's beret and striped top.
  actions: {
    joined: true,
    bodyWrap: stripes,
    hat: `
      <g transform="translate(256 52) rotate(-6)">
        <ellipse cx="-6" cy="-10" rx="46" ry="17" fill="var(--color-ink)" transform="rotate(-8 -6 -10)"/>
        <path d="M-4 -24L0 -34" stroke="var(--color-ink)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </g>
    `,
  },
  // A headscarf and rubber boots.
  chores: {
    hat: `
      <path d="M208 92Q204 34 262 38Q300 42 300 56Q250 52 226 96L204 112Z" fill="var(--color-green)"/>
      <circle cx="224" cy="70" r="4" fill="var(--color-paper)"/>
      <circle cx="238" cy="54" r="4" fill="var(--color-paper)"/>
      <circle cx="258" cy="46" r="4" fill="var(--color-paper)"/>
      <circle cx="280" cy="49" r="4" fill="var(--color-paper)"/>
      <circle cx="218" cy="88" r="4" fill="var(--color-paper)"/>
      <path d="M208 100L186 96L194 118Z" fill="var(--color-green)"/>
    `,
    boots: true,
  },
  // A Santa hat and scarf.
  christmas: {
    neck: `
      <path d="M208 138Q250 166 288 142L286 164Q250 186 208 160Z" fill="var(--color-green)"/>
      <path d="M218 158L206 212H230L238 164Z" fill="var(--color-green)"/>
      <path d="M210 200H230" stroke="var(--color-paper)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    `,
    hat: `
      <g transform="translate(256 50) rotate(-10)">
        <path d="M-36 0Q-26 -62 38 -52L36 0Z" fill="var(--color-red)"/>
        <rect x="-42" y="-8" width="84" height="17" rx="8.5" fill="var(--color-paper)"/>
        <circle cx="42" cy="-50" r="11" fill="var(--color-paper)"/>
      </g>
    `,
  },
  // A bedsheet with eye holes.
  halloween: {
    joined: true,
    sheet: bedsheet,
    flatSheet: `
      <path d="M-2 238Q-10 122 66 122H196C236 122 246 140 286 146Q338 152 336 200Q336 226 322 240L300 226L276 240L248 226L218 240L186 226L154 240L122 226L92 240L60 226L28 240Z" fill="var(--color-paper)"/>
      <circle cx="286" cy="184" r="12" fill="var(--color-ink)"/>
      <circle cx="316" cy="187" r="12" fill="var(--color-ink)"/>
      <circle cx="289" cy="181" r="4" fill="var(--color-paper)"/>
      <circle cx="319" cy="184" r="4" fill="var(--color-paper)"/>
    `,
  },
  // Three hats at once.
  mixed: {
    headroom: 100,
    hat: `
      <g transform="translate(258 48) rotate(-6)">
        <path d="M-32 0V-18A32 32 0 0 1 32 -18V0Z" fill="var(--color-ink)"/>
        <rect x="-32" y="-12" width="64" height="8" rx="0" fill="var(--color-yellow)"/>
        <rect x="-50.0" y="-5" width="100" height="11" rx="5.5" fill="var(--color-ink)"/>
      </g>
      <g transform="translate(0 -52)">
        <g transform="translate(258 52) rotate(-6)">
          <path d="M-36 2L-42 -36L-20 -18L0 -46L20 -18L42 -36L36 2Z" fill="var(--color-yellow)"/>
          <circle cx="0" cy="-11" r="5.5" fill="var(--color-red)"/>
          <circle cx="-20" cy="-8" r="4" fill="var(--color-green)"/>
          <circle cx="20" cy="-8" r="4" fill="var(--color-green)"/>
        </g>
      </g>
      <g transform="translate(-2 -92)">
        <g transform="translate(256 50) rotate(-8)">
          <path d="M-24 0L4 -64L28 0Z" fill="var(--color-green)"/>
          <path d="M-14 -14L20 -8M-6 -34L14 -30" stroke="var(--color-yellow)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="4" cy="-66" r="9" fill="var(--color-yellow)"/>
        </g>
      </g>
    `,
  },
};

/** Goes over his costume for a great score. Swaps his hat, and any mane, for a crown. */
export const WINNER_COSTUME: Costume = {
  behindHead: undefined,
  headroom: 0,
  hat: `
    <g transform="translate(258 52) rotate(-6)">
      <path d="M-36 2L-42 -36L-20 -18L0 -46L20 -18L42 -36L36 2Z" fill="var(--color-yellow)"/>
      <circle cx="0" cy="-11" r="5.5" fill="var(--color-red)"/>
      <circle cx="-20" cy="-8" r="4" fill="var(--color-green)"/>
      <circle cx="20" cy="-8" r="4" fill="var(--color-green)"/>
    </g>
  `,
};
