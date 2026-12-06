# Project instructions

- Implement only the phase the user approved. Update the phase status and verification in [the implementation plan](docs/IMPLEMENTATION_PLAN.md) after each phase.
- Use the Next.js App Router, strict TypeScript, and server components by default. Use client components for browser interaction. Keep the informational site independent of a database or integration credentials.
- Use `src/config/site.ts` for official organization details, `src/config/navigation.ts` for route links and menu groups, and `src/config/assets.ts` for approved media. Use typed records in `src/content` for editorial content. Keep business logic out of presentation.
- Keep the registered Trust name verbatim. Describe the Trust's establishment separately from the Peeth's history. Attribute religious traditions and record their sources. Send missing or unverified information to the [content requirements register](docs/CONTENT_REQUIREMENTS.md).
- Keep original media and publication approvals. Use the shared image component and preserve logo proportions. Follow [asset guidelines](docs/ASSET_GUIDELINES.md).
- Use the shared components and semantic CSS tokens. Preserve keyboard access, Escape and focus behaviour, reduced motion, readable contrast and 320px layouts.
- Keep transactional services disabled until an approved, tested integration exists. Collect no personal or financial data through a placeholder. Put credentials on the server and exclude them from version control.
- Run lint, type checking, format checks, relevant unit and browser tests, and a production build before reporting completion. Check that every visible navigation link has an implemented destination.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
