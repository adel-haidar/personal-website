# Personal Website

This project is a simple React + TypeScript website built with Vite. It contains a main landing page and a articles about language learning and tech.

## Available Scripts

- `npm run dev` &mdash; start the development server.
- `npm run build` &mdash; build the application for production.
- `npm run preview` &mdash; preview the production build locally.
- `npm run lint` &mdash; run ESLint using the configuration in `eslint.config.js`.

## Development

Install dependencies with `npm install` and then run `npm run dev` to start a local server. The application will be available at `http://localhost:5173` by default.

## Project Structure

- `src/` &mdash; React components and pages.
- `public/` &mdash; static assets served at the root.
- `tsconfig.*.json` &mdash; TypeScript configuration files.

## Working with the Claude agent

1. Open an issue with the **User story** template.
2. Add the `claude` label. Claude implements the story and opens a pull request.
3. Review it. To ask for changes, comment on the pull request with `@claude`.
4. Merge it yourself. Claude never merges, and merging does not deploy the site.

Only the repository owner can start the agent. It needs the Claude GitHub App and the `CLAUDE_CODE_OAUTH_TOKEN` repository secret (from `claude setup-token`).

## Versioning and releases

The site follows [Semantic Versioning](https://semver.org/). The version lives in `package.json` and is exposed to the app at build time as `__APP_VERSION__`. Changes are recorded in `CHANGELOG.md`.

- `npm run release:patch` &mdash; bug fixes and small tweaks (1.0.0 → 1.0.1).
- `npm run release:minor` &mdash; new backwards-compatible features or content (1.0.0 → 1.1.0).
- `npm run release:major` &mdash; breaking or site-wide redesign changes (1.0.0 → 2.0.0).

Each command bumps the version, commits, and creates a `vX.Y.Z` git tag. Update `CHANGELOG.md` first, then push with `git push --follow-tags`.

Pushing a `v*` tag runs the **Deploy to production** workflow, which builds the site and uploads it to Hostinger. It can also be started by hand from the Actions tab. It uses the `production` environment with the secrets `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`, `SSH_HOST`, `SSH_PORT` and `SSH_USER`.

## Notes

The project uses path aliases configured in `tsconfig.json`. If TypeScript reports errors about referenced projects, ensure that the `composite` option is enabled in `tsconfig.app.json` and `tsconfig.node.json` (already included).
