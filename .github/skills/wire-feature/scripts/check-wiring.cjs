#!/usr/bin/env node
/**
 * check-wiring.cjs
 *
 * Verifies a hook action is wired through all three layers:
 *   Layer 1 — useGameState.ts  (action defined + in return object)
 *   Layer 2 — Index.tsx        (destructured + passed as prop)
 *   Layer 3 — screen component (received as prop + used in JSX)
 *
 * Usage:
 *   node .github/skills/wire-feature/scripts/check-wiring.cjs <actionName>
 *
 * Example:
 *   node .github/skills/wire-feature/scripts/check-wiring.cjs addFact
 */

const fs = require('fs');
const path = require('path');

const actionName = process.argv[2];
if (!actionName) {
    console.error('Usage: node check-wiring.cjs <actionName>');
    process.exit(1);
}

const ROOT = path.resolve(__dirname, '../../../../src');

function readFile(rel) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) return null;
    return fs.readFileSync(abs, 'utf8');
}

function grep(text, pattern) {
    return pattern.test(text);
}

let allPassed = true;

function check(label, passed, hint) {
    const icon = passed ? '✅' : '❌';
    console.log(`${icon} ${label}`);
    if (!passed) {
        console.log(`   → ${hint}`);
        allPassed = false;
    }
}

// ─── Layer 1: useGameState.ts ────────────────────────────────────────────────
const hookSrc = readFile('hooks/useGameState.ts');
if (!hookSrc) {
    console.error('❌ Could not read src/hooks/useGameState.ts');
    process.exit(1);
}

const definedInHook = grep(hookSrc, new RegExp(`const ${actionName}\\s*=`));
check(
    `Layer 1a: '${actionName}' defined in useGameState.ts`,
    definedInHook,
    `Add: const ${actionName} = useCallback(...)`
);

const inReturnObj = grep(hookSrc, new RegExp(`\\b${actionName}\\b`)) &&
    (() => {
        // Find the return { ... } block and check the action appears in it
        const returnIdx = hookSrc.lastIndexOf('return {');
        if (returnIdx === -1) return false;
        const returnBlock = hookSrc.slice(returnIdx);
        return new RegExp(`\\b${actionName}\\b`).test(returnBlock);
    })();

check(
    `Layer 1b: '${actionName}' included in hook return object`,
    inReturnObj,
    `Add '${actionName}' to the return { ... } at the bottom of useGameState.ts`
);

// ─── Layer 2: Index.tsx ───────────────────────────────────────────────────────
const indexSrc = readFile('pages/Index.tsx');
if (!indexSrc) {
    console.error('❌ Could not read src/pages/Index.tsx');
    process.exit(1);
}

const destructuredInIndex = grep(indexSrc, new RegExp(`\\b${actionName}\\b`));
check(
    `Layer 2a: '${actionName}' destructured in Index.tsx`,
    destructuredInIndex,
    `Destructure from useGameState(): const { ..., ${actionName} } = useGameState();`
);

// Derive a likely prop name: addFact → onAddFact, retconFact → onRetcon etc.
const propName = `on${actionName.charAt(0).toUpperCase()}${actionName.slice(1)}`;
const passedAsProp = grep(indexSrc, new RegExp(`${propName}\\s*=\\s*\\{?${actionName}\\}?`));
check(
    `Layer 2b: passed as prop '${propName}' in Index.tsx`,
    passedAsProp,
    `Pass it: <ScreenComponent ... ${propName}={${actionName}} />`
);

// ─── Layer 3: any screen component ───────────────────────────────────────────
const screensDir = path.join(ROOT, 'components/screens');
const screenFiles = fs.existsSync(screensDir)
    ? fs.readdirSync(screensDir).filter(f => f.endsWith('.tsx'))
    : [];

let receivedInScreen = false;
let triggeredInUI = false;
let foundFile = '';

for (const file of screenFiles) {
    const src = readFile(`components/screens/${file}`);
    if (!src) continue;
    if (grep(src, new RegExp(`\\b${propName}\\b`))) {
        receivedInScreen = true;
        foundFile = file;
        // Check it's called somewhere (not just in the interface)
        if (grep(src, new RegExp(`${propName}\\s*\\(`))) {
            triggeredInUI = true;
        }
    }
}

check(
    `Layer 3a: '${propName}' prop received in a screen component${foundFile ? ` (${foundFile})` : ''}`,
    receivedInScreen,
    `Add '${propName}: () => void' to the screen's Props interface`
);

check(
    `Layer 3b: '${propName}' called in JSX (UI trigger exists)`,
    triggeredInUI,
    `Add a button: <Button onClick={${propName}}>...</Button>`
);

// ─── Layer 1c: Unit test ──────────────────────────────────────────────────────
const testSrc = readFile('hooks/useGameState.test.ts');
const hasSameTest = testSrc && grep(testSrc, new RegExp(`['"].*${actionName}.*['"]|describe.*${actionName}`));
check(
    `Test: '${actionName}' has a unit test in useGameState.test.ts`,
    !!hasSameTest,
    `Add a describe('${actionName}', ...) block in src/hooks/useGameState.test.ts`
);

// ─── Summary ─────────────────────────────────────────────────────────────────
console.log('');
if (allPassed) {
    console.log(`✅ All wiring checks passed for '${actionName}'.`);
} else {
    console.log(`⚠️  Some checks failed for '${actionName}'. See hints above.`);
    process.exit(1);
}
