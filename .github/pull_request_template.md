## What and why

<!-- 1-3 sentences: what this PR changes and which problem it solves. Link the issue if there is one (e.g. Closes #123). -->

## Changes

<!-- The main changes as bullet points. Do not repeat the whole diff. -->

-

## Type of change

- [ ] `feat` - new feature
- [ ] `fix` - bug fix
- [ ] `refactor` - restructuring without behaviour change
- [ ] `docs` - documentation
- [ ] `chore` / `ci` - tooling, configuration, pipeline, dependencies
- [ ] `assets` - graphics, fonts

## Area

- [ ] UI (React components, CSS Modules)
- [ ] Server / steering (`src/server/`: state, routing, Express, Arduino controller)
- [ ] Semaphore configuration (`src/common/`, predefined configs)
- [ ] Arduino firmware (`Johnny-Five/firmware/`)
- [ ] Workflows / release

## How to verify

<!-- Steps for manual verification and/or the tests you ran. For UI changes, add a screenshot. -->

1.

## Checklist

- [ ] `npm run format:check`, `npm run lint`, `npm run stylelint`, `npm run type:check`, `npm test` and `npm run build` pass (same as the `pr-checks` workflow)
- [ ] The change has tests, or I explained why it needs none (Vitest covers server logic, not the UI)
- [ ] `CHANGELOG.md` has an entry under `Unreleased` (feature PRs)
- [ ] Docs (`README.md`, `README_PL.md`, `README_tech.md`) are updated if behaviour, config, scripts or the API change (keep the EN and PL READMEs in sync)
- [ ] No secrets or `.env` files in the PR (`.env.example` only)

## Notes for the reviewer

<!-- Optional: risks, trade-offs, places that need extra attention. Remove this section if not needed. -->
