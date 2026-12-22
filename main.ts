// Pear in a Gold Slip Dress
// A short DIY perfume recipe inspired by the public notes of J'adore:
// a bright pear-citrus opening, a luminous white-floral heart, and a soft
// musky-vanilla drydown. An original inspired-by blend, not the proprietary
// formula. Every note is weighed in grams for one 15 ml bottle, with the
// heart dominant, the top bright, and the base anchoring the drydown.

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const entry = `Pear in a Gold Slip Dress (15 ml inspired-by eau de parfum; original blend, not J'adore's formula). Use cosmetic fragrance oils/diluted absolutes; weigh on a 0.01 g scale.
Base: musk .20g, vanilla .15g, cedar .05g, blackberry .05g. Heart: jasmine .25g, lily-of-the-valley .20g, tuberose .15g, freesia .10g, rose .10g, orchid .05g, plum .05g, violet .05g. Top: pear .15g, melon .10g, magnolia .10g, peach .10g, mandarin .05g, bergamot .05g. Carrier: 13.05g perfumer's alcohol.
Stir base into alcohol, add heart, then top; funnel into a clean dark 15 ml spray bottle. Macerate 14 days cool and dark, shaking daily in week one. Bright pear-citrus opens into luminous white flowers over soft musky vanilla. Patch-test inner elbow 24 hours; stop if irritated, avoid eyes and broken skin.`;

// The bounty caps the entry at 900 characters; fail loudly rather than
// submit a truncated recipe if the text is ever edited past the limit.
// Sanity: 0.45 g base + 0.95 g heart + 0.55 g top = 1.95 g oils, plus
// 13.05 g alcohol = 15.00 g total, about 13% eau de parfum strength.
if (entry.length > 900) {
  throw new Error(`entry is ${entry.length} characters, over the 900 limit`);
}
console.error(`entry: ${entry.length} characters`);

async function writeEntry(path: string): Promise<void> {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, entry + '\n', 'utf8');
}

try {
  await writeEntry('/output/entry.txt');
} catch {
  await writeEntry('./output/entry.txt');
}
