// Scans src for imports like "@/components/ui/<name>" and verifies the file exists.
// Usage: node .github/skills/ui-import-audit/scripts/check-ui-imports.cjs

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..', '..', '..', '..');
const srcRoot = path.join(repoRoot, 'src');
const uiRoot = path.join(srcRoot, 'components', 'ui');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue;
      walk(p, out);
    } else if (entry.isFile()) {
      if (/\.(ts|tsx)$/.test(entry.name)) out.push(p);
    }
  }
  return out;
}

const files = walk(srcRoot);
const importRe = /from\s+['\"]@\/components\/ui\/([^'\"]+)['\"]/g;

const needed = new Set();

for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = importRe.exec(text)) !== null) {
    const mod = m[1];
    // ignore deep imports (rare) like foo/bar
    const leaf = mod.split('/')[0];
    needed.add(leaf);
  }
}

const missing = [];
for (const name of [...needed].sort()) {
  const tsx = path.join(uiRoot, `${name}.tsx`);
  const ts = path.join(uiRoot, `${name}.ts`);
  if (!fs.existsSync(tsx) && !fs.existsSync(ts)) {
    missing.push(name);
  }
}

if (missing.length) {
  console.error('Missing ui modules:');
  for (const m of missing) console.error(` - ${m}`);
  process.exit(1);
}

console.log(`UI import audit OK (${needed.size} module(s)).`);
