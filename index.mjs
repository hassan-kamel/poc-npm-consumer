import { readFileSync } from 'node:fs';
import { scale, token, tokens } from '@hassan-kamel/poc-tokens';

const installed = JSON.parse(
  readFileSync(
    new URL('./node_modules/@hassan-kamel/poc-tokens/package.json', import.meta.url),
    'utf8',
  ),
);

console.log('resolved version:', installed.version);
console.log('registry:', installed.repository);
console.log('accent:', token('colorAccent'));
console.log('surface:', token('colorSurface'));
console.log('ink:', token('colorInk'));
console.log('radius:', token('radiusMd'));
console.log('spacing scale:', scale(tokens.spaceUnit, 4).join(', '));

if (token('colorAccent') !== '#C2410C' || installed.version !== '1.0.0') {
  console.error('FAILED: unexpected token value or version');
  process.exit(1);
}

console.log('OK: private package installed and imported from GitHub Packages');
