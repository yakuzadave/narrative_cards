// Validates Choose: <opt> OR <opt> effect strings in src/data/gameContent.ts
// Usage: node .github/skills/choice-effects/scripts/check-choose-effects.cjs

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..', '..', '..');
const contentPath = path.join(repoRoot, 'src', 'data', 'gameContent.ts');

const text = fs.readFileSync(contentPath, 'utf8');

const lines = text.split(/\r?\n/);
const chooseLines = [];

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('Choose:')) {
    chooseLines.push({ line: i + 1, text: lines[i].trim() });
  }
}

if (chooseLines.length === 0) {
  console.log('No Choose: effects found.');
  process.exit(0);
}

const parseableTokens = [
  '+2 Tension',
  '+1 Tension',
  '-1 Tension',
  '+2 Coherence',
  '+1 Coherence',
  '-1 Coherence',
];

let ok = true;

for (const c of chooseLines) {
  // try to extract the effect string portion
  // we assume the line includes: effect: '...'
  const m = c.text.match(/effect:\s*'([^']+)'/);
  if (!m) {
    console.warn(`Line ${c.line}: found Choose: but couldn't parse effect string: ${c.text}`);
    ok = false;
    continue;
  }

  const effect = m[1];
  const idx = effect.indexOf('Choose:');
  const after = effect.slice(idx + 'Choose:'.length).trim();
  const untilPeriod = after.split('.').shift() || after;
  const options = untilPeriod.split(' OR ').map((s) => s.trim()).filter(Boolean);

  if (options.length < 2) {
    console.warn(`Line ${c.line}: Choose: must contain at least 2 options separated by " OR ": ${effect}`);
    ok = false;
    continue;
  }

  for (const opt of options) {
    const matches = parseableTokens.some((t) => opt.includes(t));
    if (!matches) {
      console.warn(`Line ${c.line}: option not parseable by engine tokens: "${opt}" (effect: ${effect})`);
      ok = false;
    }
  }
}

if (!ok) {
  console.error('\nChoose effect validation FAILED. Fix the effect strings to match expected tokens.');
  process.exit(1);
}

console.log(`Choose effect validation OK (${chooseLines.length} effect(s)).`);
process.exit(0);
