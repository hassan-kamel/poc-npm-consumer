import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Button } from '@hassan-kamel/poc-components';
import { tokens } from '@hassan-kamel/poc-tokens';

const packages = [
  '@hassan-kamel/poc-tokens',
  '@hassan-kamel/poc-hooks',
  '@hassan-kamel/poc-components',
];

const versions = Object.fromEntries(
  packages.map((name) => [
    name,
    JSON.parse(
      readFileSync(new URL(`./node_modules/${name}/package.json`, import.meta.url), 'utf8'),
    ).version,
  ]),
);

console.log('resolved versions:', versions);

const html = renderToStaticMarkup(createElement(Button, { label: 'Redeem' }));
console.log('rendered:', html);

const failures = [];

for (const [name, version] of Object.entries(versions)) {
  if (version !== '1.1.0') {
    failures.push(`${name} resolved ${version}`);
  }
}

if (!html.includes(tokens.colorAccent)) {
  failures.push('accent token missing from the render');
}

if (!html.includes('border-radius:12px')) {
  failures.push('radius token missing from the render');
}

if (!html.includes('Redeem')) {
  failures.push('label missing from the render');
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error('FAILED:', failure);
  }
  process.exit(1);
}

console.log('OK: three private packages installed, imported and rendered from GitHub Packages');
