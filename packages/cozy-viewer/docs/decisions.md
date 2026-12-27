# Decisions

Decisions taken on cozy-viewer, oldest first. Append only: a decision that changes gets a new entry that replaces the old one and cites it. Entry format: the `twake-decisions` skill of [linagora/twake-guidelines](https://github.com/linagora/twake-guidelines/blob/main/skills/twake-decisions/SKILL.md).

Categories: UX, UI, Product, Architecture, Infra, Tech.

## 2026-12-11, \[Tech] Tests run on jsdom 31

- Decision: the Jest tests of cozy-viewer run on jsdom 31, through the environment `jest-environment-jsdom.js` at the repo root, which replaces `jest-environment-jsdom` (it bundles jsdom 26).
- Decided by: Crash-- (CTO), Paseo session, 2026-12-11.
- Why: jsdom 31 is faster than jsdom 26 and closer to what browsers do.
- Scope: cozy-viewer, all its specs; the environment is shared by the packages that run DOM tests in the monorepo.

## 2026-12-27, \[UX] The mobile sheet follows the panel props

- Decision: the mobile bottom sheet builds its blocks from `componentsProps.panel`, like the desktop panel, so a block the host disables is hidden on both.
- Decided by: agent session for the orchestrator 8b82ba9, to be confirmed by Crash-- (CTO), 2026-12-27.
- Why: a host that disables sharing for a file must not have it offered on phones.
- Scope: cozy-viewer, `componentsProps.panel`.

## 2026-12-27, \[UX] Disabling sharing also hides the toolbar share button

- Decision: `componentsProps.panel.sharing.disabled` hides the desktop toolbar share button and the exported `SharingButton`, as well as the sharing block.
- Decided by: agent session for the orchestrator 8b82ba9, to be confirmed by Crash-- (CTO), 2026-12-27.
- Why: the host's sharing restriction holds everywhere in the viewer.
- Scope: cozy-viewer, `componentsProps.panel.sharing`.
