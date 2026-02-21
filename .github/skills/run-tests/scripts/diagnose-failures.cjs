#!/usr/bin/env node
/**
 * diagnose-failures.cjs
 *
 * Runs Vitest once and diagnoses common failure patterns:
 *   - Missing TooltipProvider wrapper
 *   - Icon-only button queried by text instead of aria-label
 *   - localStorage state bleed between tests
 *   - Hook action not found (bad card name lookup)
 *
 * Usage:
 *   node .github/skills/run-tests/scripts/diagnose-failures.cjs
 *
 * Returns exit code 0 if all tests pass, 1 if any fail.
 */

const { execSync } = require('child_process');

let output = '';
try {
    output = execSync('npm test -- --reporter=verbose 2>&1', {
        cwd: require('path').resolve(__dirname, '../../../../'),
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
    });
} catch (err) {
    output = err.stdout || '';
}

const lines = output.split('\n');

// Extract failing test names
const failLines = lines.filter(l => /[×✗x] /.test(l) || /FAIL /.test(l));
const summaryLine = lines.find(l => /Tests\s+\d+ failed/.test(l));

if (!summaryLine && !failLines.length) {
    console.log('✅ All tests passed.');
    process.exit(0);
}

console.log('❌ Test failures detected:\n');
failLines.forEach(l => console.log(' ', l.trim()));

// Pattern diagnosis
console.log('\n📋 Diagnosis hints:\n');

if (/TooltipProvider|Unable to find an accessible element.*tooltip/i.test(output)) {
    console.log('⚠️  TooltipProvider missing');
    console.log('   → Wrap components using <Tooltip> in withTooltip() helper:');
    console.log('     function withTooltip(ui) { return render(<TooltipProvider>{ui}</TooltipProvider>); }');
    console.log('');
}

if (/getByRole.*name.*[+\-]|Unable to find.*button.*name.*[+\-]/i.test(output)) {
    console.log('⚠️  Icon button queried by symbol text (+ or -)');
    console.log('   → Use aria-label query instead:');
    console.log('     screen.getByRole("button", { name: /increase tension/i })');
    console.log('     screen.getByRole("button", { name: /decrease coherence/i })');
    console.log('');
}

if (/localStorage|noir-narrative-game/i.test(output) && /failed|error/i.test(output)) {
    console.log('⚠️  Possible localStorage state bleed');
    console.log('   → Ensure src/test/setup.ts clears localStorage before each test');
    console.log('   → Check clearMocks: true is set in vite.config.ts test config');
    console.log('');
}

if (/Card.*not found in player|findCard.*undefined/i.test(output)) {
    console.log('⚠️  Card lookup by name failed in hook test');
    console.log('   → Use findCard() helper which looks by card.name in player\'s hand');
    console.log('   → Ensure the card exists in the genre pack being tested (default: noir)');
    console.log('');
}

if (/renderHook|act.*update|not wrapped in act/i.test(output)) {
    console.log('⚠️  State update outside act()');
    console.log('   → Wrap all hook action calls in act(): act(() => result.current.myAction(...))');
    console.log('');
}

if (summaryLine) {
    console.log('Summary:', summaryLine.trim());
}

process.exit(1);
