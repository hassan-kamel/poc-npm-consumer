# poc-npm-consumer

The consuming side of the GitHub Packages proof of concept: a public repository with no relation to
the publisher other than a token, installing and rendering the published design-system packages.

## What it proves

1. A repository resolves the `@hassan-kamel` scope from `https://npm.pkg.github.com` through a classic
   personal access token stored as the `PACKAGES_TOKEN` secret.
2. The dependency chain works outside the publishing workspace: `poc-components` pulls `poc-hooks`,
   which pulls `poc-tokens`, and the render uses values from the token package.
3. The published artifacts are real: `node index.mjs` server-renders a `Button` and fails unless the
   accent colour, the radius and the label all arrive from the installed packages.

## What it renders

`index.mjs` prints the resolved version of the three packages, renders the component, and checks that
the HTML contains `#C2410C`, `border-radius:12px` and the label. A version that is not `1.1.0`, a
missing token or a broken render fails the run.

## Authentication

The workflow uses `NODE_AUTH_TOKEN: ${{ secrets.PACKAGES_TOKEN || secrets.GITHUB_TOKEN }}`.

- `PACKAGES_TOKEN` is a classic PAT with `read:packages`. Fine-grained tokens do not work with the npm
  registry.
- `GITHUB_TOKEN` alone fails here with `403 ... permission_denied: read_package` until this repository
  is added under the package's **Manage Actions access** with a read role. That grant lives in the
  package settings page, not in this repository, and it has no API. The fallback is there so a later
  grant still works if the secret is removed.
- Public packages need the token too; GitHub Packages does not serve anonymous npm installs. Public
  visibility only removes the access-grant problem, not the authentication.

## Run

```bash
npm install
node index.mjs
```

The workflow is `.github/workflows/verify.yml`. The publishing side, with the full release and
authentication documentation, is the `poc-npm-publisher` repository.
