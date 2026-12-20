const fs = require('fs');
const path = require('path');

// 5 kandidat (dalam hati), nilai funniest + spesifik secara pairwise:
// 1. "2 AM and I'm still holding last week's rotten avocado because you opened me 14 times since midnight, Brenda." (107)
// 2. "It's 2 AM. Your three-day-old lasagna is sweating, and you've opened this door 11 times tonight just to stare, Dave." (110)
// 3. "2 AM: the cottage cheese expired six days ago and you've opened me 13 times since bedtime, you nocturnal weirdo." (112)
// 4. "At 2 AM I smell your five-day-old kimchi and your 9 door-openings since 11 PM. Pick a snack or close me, Greg." (108) <- pemenang: konkret, spesifik, paling lucu
// 5. "2 AM, and that six-day-old tofu is weeping while you've opened this fridge 12 times tonight, you sleepwalking snacker." (111)
// Why it's funny: specific spoiled food + exact door-open count + a name, all at 2 AM.

const entry = 'At 2 AM I smell your five-day-old kimchi and your 9 door-openings since 11 PM. Pick a snack or close me, Greg.\n';

const targets = ['/output/entry.txt', path.resolve('./entry.txt')];
let written = false;

for (const target of targets) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, entry);
    console.log('Written to ' + target);
    written = true;
    break;
  } catch (e) {
    // coba target berikutnya
  }
}

if (!written) {
  throw new Error('Gagal menulis entry.txt ke mana pun');
}
