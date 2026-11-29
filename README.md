# poc-npm-consumer

Proof of concept: a separate private repository that installs and imports
`@hassan-kamel/poc-tokens` from GitHub Packages.

## What it proves

1. A second private repo resolves the scope from `https://npm.pkg.github.com`.
2. The install authenticates with `GITHUB_TOKEN` (`permissions: packages: read`), no stored secret,
   after this repository is granted read access to the package under **Manage Actions access**.
3. The built artifact from the publisher works: `node index.mjs` reads tokens and asserts values.

## Run

```bash
npm install
node index.mjs
```

Local installs need a personal access token (classic) with `read:packages`.
The workflow is `.github/workflows/verify.yml`.
