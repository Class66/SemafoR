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
- [ ] `chore` / `ci` - tooling, configuration, pipeline
- [ ] `assets` - graphics, fonts

## How to verify

<!-- Steps for manual verification and/or the tests you ran. For UI changes, add a screenshot. -->

1.

## Checklist

- [ ] `npm run format:check`, `npm run lint`, `npm run typecheck` and `npm test` pass
- [ ] The change has tests, or I explained why it needs none
- [ ] Docs (`.claude/reference/`, README) are updated if behaviour or a file format changes
- [ ] The change keeps the turnout queue invariants (1-based numbers, Q=0, debounce, no exit mid-pulse)
- [ ] No secrets or `.env` files in the PR

## Notes for the reviewer

<!-- Optional: risks, trade-offs, places that need extra attention. Remove this section if not needed. -->
