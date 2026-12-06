# Implementation plan

Implement only the phase the Trust has authorized. Each phase ends with a verification report and an explicit approval boundary before the next phase.

| Phase                                   | Deliverables                                                                                                                                                    | Exit criteria                                                                                                                                                     | Status                        |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 1. Foundation and design system         | Assess assets and reference. Document architecture and roadmap. Scaffold App Router, theme, shared layout, media registry, navigation, footer and basic routes. | Production build and focused checks pass. Desktop and mobile navigation, links and fallback visuals work. Record gaps for approval.                               | Complete                      |
| 2. Homepage and institutional content   | Build the specified homepage sections in order with published records and approved imagery. Deliver editorial history, Peeth, Trust and trustee pages.          | Historical claims are attributed, registration details are consistent and the site uses authentic approved imagery wherever photographs are shown.                | Complete with content pending |
| 3. Devotee and pilgrim services         | Implement timings, pujas, sevas, donation information, receipts guidance, travel, guidelines, accommodation, location, contact, enquiry and FAQs.               | Approved operational data is clearly presented. Missing details get contact guidance. The online donation and enquiry states reflect actual service availability. | Awaiting authorization        |
| 4. Events, media and public information | Add event and news listings with details, gallery, audio and downloads, archives, volunteer information, draft policies and custom pages.                       | Publish only verified material, provide accessible media controls and keep drafts and unavailable archives transparent.                                           | Awaiting authorization        |
| 5. Administration and transactions      | Add CMS, authentication and role checks, PostgreSQL and Prisma, secure enquiries, volunteer workflows, media storage, sandbox payments and verified receipts.   | Migrations are repeatable, audit and permissions tests pass, webhook replay is idempotent, and real integrations remain gated by approval.                        | Awaiting authorization        |
| 6. Launch readiness                     | Complete SEO and localization, audit WCAG 2.2 AA and performance, harden security, run full tests and prepare hosting, monitoring and backup documentation.     | Validate domain and indexing, test release workflows, and obtain approval for infrastructure, budget and publication.                                             | Awaiting authorization        |

## Phase 1 work sequence

1. Record the repository and asset assessment, the Trust's approval needs and the reference.
2. Set up the toolchain, typed configuration and content contracts.
3. Build the design tokens, header, footer, reusable media and shared page layouts.
4. Register every named public navigation path and verify it against the production build.
5. Record the outcome, outstanding materials and next authorized decision.

## Phase 1 completion report

The site has 34 statically generated public routes across nine navigation groups. The shared header supports desktop dropdowns and expandable mobile navigation. The footer publishes the supplied registration and contact details. The starter homepage uses an original lotus-and-arch composition and gives visitors direct access to darshan, location and contact information.

| Newly created files                                                                                                                                | Purpose                                                                                                                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md`, `README.md`, `docs/*.md`                                                                                                              | Contributor rules, setup, six-phase roadmap, architecture, design system, and registers for sources, assets and Trust approvals               |
| `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`, `playwright.config.ts`, dotfiles | Reproducible Next.js toolchain with strict TypeScript                                                                                         |
| `src/app/`, `src/components/`, `src/styles/`                                                                                                       | Shared site shell, page banners, breadcrumbs, section layout, navigation disclosures, link styles, ornaments and the responsive `TempleImage` |
| `src/config/`, `src/content/`                                                                                                                      | Centralized identity, navigation, feature flags, SEO metadata, media registry and typed initial content                                       |
| `public/images/`, `scripts/verify.mjs`, `tests/`                                                                                                   | Branding directory, original decorative site icon, verification runner and focused tests                                                      |

The workspace started empty. All project files were created in this phase.

**Verification.** A clean install from the lockfile, lint, strict type checking, formatting and the production build passed. Vitest passed 5 unit tests. Playwright passed 12 tests using Chromium, including responses for all 34 public routes, unknown-path handling, keyboard and mobile navigation, focus restoration, donation status, the skip link, and checks at 320, 390, 768, 1024, 1200 and 1440 pixels. Automated axe checks passed on the homepage, expanded mobile menu and contact page. Desktop and mobile homepage screenshots were inspected.

**Publication and remaining work.** The official logo, registration banner, reference recording and approved photography were unavailable. The placeholder lotus is decorative. The location link opens a search for the supplied registered address. Operational details and policy text are pending in the [Trust approval register](CONTENT_REQUIREMENTS.md). Preview metadata asks crawlers to skip indexing. The current site has no transactional endpoints, forms, analytics embeds or required secrets.

**Next phase.** Subject to explicit authorization, Phase 2 adds the full homepage and institutional pages. Request authentic photographs and the approved institutional and historical material listed in the approval register.

## Phase 2 completion report

The homepage follows the specified section order, including all six visitor shortcuts. The photo carousel accepts approved slides and uses the original ornamental banner while the collection is empty. Notices appear when they are published and current in Bodaganj. Events, news and the gallery have data-driven previews and empty states. Darshan, puja and seva use Trust contact guidance while confirmed details are pending. The donations section links to donation information and states online availability. Visitor enquiries use email, and directions use the registered-address search.

The dedicated routes are `/history`, `/about`, `/about/peeth`, `/about/trust` and `/about/trustees`. History distinguishes the Shakti Peeth traditions from documented accounts and the date the Trust was established. The Trust information and trustee directory use the supplied registration details and explicit publication controls. About links to the canonical history route.

| Files                                                                     | Phase 2 work                                                                                                           |
| ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `src/app/about/**/page.tsx`, `src/app/history/page.tsx`                   | Created the five institutional pages                                                                                   |
| `src/app/page.tsx`, `src/components/home/`, `src/components/institution/` | Rebuilt the homepage and added the publication-aware carousel, editorial sections and institutional layout             |
| `src/config/`, `src/content/`, `src/app/[...segments]/page.tsx`           | Centralized media, publication calendars and institutional records. Removed the five routes from the shared directory. |
| `src/components/layout/contact-details.tsx`                               | Shared Trust registration facts across pages                                                                           |
| `README.md`, `docs/`, `tests/`                                            | Updated source and approval records, design and architecture guidance, and added regression coverage                   |

**Verification.** Lint, strict type checking, formatting and the production build passed. Vitest passed 9 tests, including priority, publication and notice expiry at midnight in Bodaganj. Playwright passed 17 tests in Chromium. Coverage includes all public routes, homepage section order and service links, small-screen layouts, navigation and focus, and automated accessibility checks on the main and institutional pages. A separate test-only build exercised the carousel controls, image approval, notice publication, populated previews and mobile accessibility. The desktop and mobile homepage and desktop history page were visually reviewed.

**Publication and dependencies.** The preview indexing policy stays in effect. The real slideshow and gallery await Trust-approved photographs. Logo, registration documents, mission and governance copy, trustee profiles, schedules, notices, event listings and announcements also await approval or supply. Directions use the registered address while an exact pin is pending. The site uses local content and email links. Payment and submission features are disabled. See the [approval register](CONTENT_REQUIREMENTS.md) and [source record](CONTENT_SOURCES.md).

**Next phase.** Phase 3 can follow explicit authorization and Trust review of darshan, puja, seva and visitor information.
