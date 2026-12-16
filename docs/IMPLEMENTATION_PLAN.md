# Implementation plan

Implement only the phase the Trust has authorized. Each phase ends with a verification report and an explicit approval boundary before the next phase.

| Phase                                       | Deliverables                                                                                                                                                    | Exit criteria                                                                                                                                                     | Status                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| 1. Foundation and design system             | Assess assets and reference. Document architecture and roadmap. Scaffold App Router, theme, shared layout, media registry, navigation, footer and basic routes. | Production build and focused checks pass. Desktop and mobile navigation, links and fallback visuals work. Record gaps for approval.                               | Complete                      |
| 2. Homepage and institutional content       | Build the specified homepage sections in order with published records and approved imagery. Deliver editorial history, Peeth, Trust and trustee pages.          | Historical claims are attributed, registration details are consistent and the site uses authentic approved imagery wherever photographs are shown.                | Complete with content pending |
| 3. Devotee and pilgrim services             | Implement timings, pujas, sevas, donation information, receipts guidance, travel, guidelines, accommodation, location, contact, enquiry and FAQs.               | Approved operational data is clearly presented. Missing details get contact guidance. The online donation and enquiry states reflect actual service availability. | Complete with content pending |
| 4. Events, media and public information     | Add event and news listings with details, gallery, audio and downloads, archives, volunteer information, draft policies and custom pages.                       | Publish only verified material, provide accessible media controls and keep drafts and unavailable archives transparent.                                           | Complete with content pending |
| Visitor information and navigation revision | Publish the supplied worship schedule, consolidate visitor and donation information, and retire the specified pages and menu entries.                           | Check retained and retired routes, published schedule, directions, mobile navigation and accessibility against the production build.                              | Complete with content pending |
| 5. Administration and transactions          | Add CMS, authentication and role checks, PostgreSQL and Prisma, secure enquiries, volunteer workflows, media storage, sandbox payments and verified receipts.   | Migrations are repeatable, audit and permissions tests pass, webhook replay is idempotent, and real integrations remain gated by approval.                        | Awaiting authorization        |
| 6. Launch readiness                         | Complete SEO and localization, audit WCAG 2.2 AA and performance, harden security, run full tests and prepare hosting, monitoring and backup documentation.     | Validate domain and indexing, test release workflows, and obtain approval for infrastructure, budget and publication.                                             | Awaiting authorization        |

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

## Phase 3 completion report

Implemented 17 worship, donation and pilgrim service pages using the existing site frame. Darshan supports an accessible daily timetable and dated exceptions. Puja and seva directories use approval-controlled records and enquiry links. The donation pages cover contribution purposes, online availability, payment guidance and receipt assistance. Visit pages cover worship preparation, etiquette, access, regional travel, location, Bhakt Niwas and official contact. The FAQ page groups answers into nine topics.

The enquiry page validates a draft in the browser. Worship, donation and accommodation links select the corresponding category. Visitors can review and send the draft in their email app or use the direct email address.

| Files                                                                                         | Phase 3 work                                                                                                  |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/components/services/`, `src/lib/enquiry-draft.ts`                                        | Created service content views, layouts, schedules, FAQ disclosures and the enquiry draft form.                |
| `src/app/[...segments]/`, `src/components/layout/contact-details.tsx`, `src/components/home/` | Integrated the service views and shared worship and contact data.                                             |
| `src/content/`, `src/config/site.ts`                                                          | Recorded approved-content slots, verified arrival points, official address-based directions and grouped FAQs. |
| `package.json`, `package-lock.json`, `README.md`, `docs/`, `tests/`                           | Added Zod validation, updated documentation and added verification for the service pages and draft handoff.   |

**Verification.** Lint, strict type checking, formatting and the production build passed. Vitest passed 14 tests and Playwright passed 24 Chromium tests. Coverage includes all 17 service routes at 320px, link destinations, optional transport origins, keyboard FAQ disclosure, the enquiry email fallback, validation and error focus, and checks for website submission or storage. A clean install from the lockfile passed. An isolated test build exercised the populated schedule, puja, seva, accommodation and donation-purpose views. Desktop visit and FAQ layouts and the mobile enquiry layout were visually reviewed.

**Publication and dependencies.** The schedule, offerings, temple rules, facilities, Bhakt Niwas details, donation purposes and payment methods await Trust confirmation. Directions open an address-based search or route. The site prepares drafts locally and accepts no payments, reservations or form submissions. The [approval register](CONTENT_REQUIREMENTS.md) lists outstanding details.

**Next phase.** Phase 4 awaits explicit authorization to extend events, media, archives and public information.

## Phase 4 completion report

Implemented the 11 media and public information pages and the event, news and custom information detail templates. The homepage and media pages use the same event and announcement records. Events distinguish upcoming, ongoing, completed, postponed and cancelled states. News supports a featured story, category and text filters, and pagination. The gallery uses approved, captioned images and keyboard-accessible enlargement. The audio and archive pages list available files and offer downloads where authorized.

The volunteer page provides information and a browser-only email draft. The privacy, terms and donation/refund templates are marked draft and request no indexing. Custom pages support rich text, approved images, tables, downloads, related links and page metadata. Reserved routes take precedence and unpublished detail records return 404.

| Files                                                                                                                           | Phase 4 work                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `src/app/events-news-media/`, `src/app/more-information/`, `src/components/editorial/`                                          | Added listing, detail, gallery, audio, archive, volunteering and policy views.                                          |
| `src/content/`, `src/config/navigation.ts`, `src/config/publication-files.ts`, `src/lib/publication-files.ts`                   | Added publication and filtering models, custom routes, draft policies and authorization and existence checks for files. |
| `src/components/home/`, `src/components/ui/email-draft-form.*`, `src/components/services/enquiry-form.tsx`, `src/lib/*draft.ts` | Shared media cards, event feeds and the email draft workflow and validation.                                            |
| `docs/`, `README.md`, `tests/`                                                                                                  | Recorded the publication and review process and verified routes, assets and user navigation.                            |

**Verification.** Lint, strict type checking, formatting, the production build, 22 unit tests and 30 Chromium tests passed. Browser coverage includes all configured routes, all 11 Phase 4 pages at 320px, links and assets, draft and missing detail states, volunteer validation, and automated accessibility checks. An isolated populated build verified the three detail templates, news filters and pagination, gallery keyboard controls and focus return, actual file responses and downloads, tender handling and reserved slugs. The mobile volunteer page and desktop media and populated news layouts were visually reviewed.

**Publication and dependencies.** The event, news, gallery, audio, download and archive collections await approved material. Volunteer roles and policy decisions await Trust confirmation. The site uses local files and browser-drafted email. It has no public form submission endpoint. See the [approval register](CONTENT_REQUIREMENTS.md) and [asset guidelines](ASSET_GUIDELINES.md).

**Next phase.** Phase 5 awaits explicit authorization for backend and admin work.

## Visitor information and navigation revision

The approved revision covers the public website delivered in phases 1–4. The regular temple hours and worship observances appear on the relevant visitor pages. Plan Your Visit contains the pilgrim guide, guidelines and Bhakt Niwas. How to Reach contains the temple location, road, rail and air directions and the sourced Jalpesh itinerary. Donations is one informational page. The footer provides the official email and address.

The History route remains in the primary navigation. The dedicated Sevas page, donation subpages, superseded visit pages, Contact Us, Enquiries, News, Audio & Downloads and the More section were retired. Events & Festivals and Photo Gallery remain available. The homepage shows media previews when published content is available.

**Verification.** Lint, strict TypeScript, formatting and the production build passed. Vitest passed 12 unit tests, and Playwright passed 28 Chrome tests. Browser coverage includes all 16 configured routes, 404 responses for retired pages, desktop and mobile menus, keyboard focus, the two visitor pages, worship timings, official footer contact, 320px layouts and automated accessibility checks. The How to Reach page at desktop width and Plan Your Visit at 320px were visually reviewed in the refreshed localhost preview.

**Content pending.** Exact festival and prasad timings, the verified temple pin, facilities and Bhakt Niwas details are tracked in the [content requirements register](CONTENT_REQUIREMENTS.md). Payments and booking remain disabled.

### Photos menu follow-up

**Status.** Complete. Photos opens the existing gallery directly from the desktop and mobile main menus. The Events & Media group and its Events & Festivals entry were removed from those menus.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 29 Chrome browser tests passed. Browser coverage includes keyboard access to Photos at desktop and 320px widths.

### Primary menu styling follow-up

**Status.** Complete. The desktop and mobile menus use rounded controls, a gold current-page and section highlight, hover feedback, and short press and disclosure animations. Reduced-motion mode shows the same states with instant changes.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 Chrome browser tests passed. Checks covered hover, press, selection, reduced motion, keyboard focus, and the expanded mobile menu. The refreshed localhost preview was visually reviewed at 1440px and 320px.

### One-page visit guide follow-up

**Status.** Complete. Plan Your Visit is a direct main-menu link for the pilgrim guide, temple location, road, rail and air travel, visitor guidelines, accessibility and Bhakt Niwas. The former How to Reach URL redirects to the travel section of the same page.

The map and driving directions use the public Bodaganj temple listing in Google Maps. The links open in a new tab. The page also shows the temple’s Plus Code. Regional road, rail and airport information is documented in the [content sources](CONTENT_SOURCES.md).

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 browser tests passed. Checks covered the old URL redirect, desktop and mobile navigation, 320px layouts, accessibility and new-tab behavior. In the refreshed localhost preview, Chrome opened both the live Google Maps temple listing and the Belakoba driving directions in new tabs.

### Navigation hover follow-up

**Status.** Complete. Pointer hover adds a gold outline, an expanding underline and a slight lift to primary menu labels. Submenu links highlight and slide their labels. Reduced motion keeps the highlight and removes the movement.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 browser tests passed. Chrome verified the top-level and submenu hover states on localhost, including the reduced-motion browser check.

### FAQ simplification follow-up

**Status.** Complete. The FAQ page shows one list of 13 questions. Each question expands to show its answer. The topic browser and topic headings were removed.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 browser tests passed. Browser checks confirmed the question count, collapsed initial state, mouse and keyboard interaction, and accessibility. The refreshed localhost page was visually reviewed at 1440px and 320px.

### Additional FAQ questions

**Status.** Complete. The FAQ now has 16 questions. Three new entries cover arranging puja or taking part in seva, visiting Jalpesh Shiva Temple on the same trip, and when the Trust was established and how it is registered.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 browser tests passed. The browser suite opened and checked each new answer. The updated FAQ was verified on localhost at 320px.

### Darshan menu follow-up

**Status.** Complete. The Darshan, Puja & Seva menu opens as a single disclosure on desktop and mobile. Darshan Timings and Pujas remain available through the dropdown. The former landing page was removed.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 30 browser tests passed. Checks covered dropdown interaction, keyboard and Escape behavior, mobile layouts and the retired landing page.

### Photos gallery follow-up

**Status.** Complete. Photos displays nine locally stored, credited images. Six show the Bodaganj shrine and temple grounds. Three show Jalpesh Shiva Temple and the Teesta Barrage at Gajoldoba. The gallery includes filters and an enlarged viewer. Original JPEGs and optimized WebP copies are stored in `public/images/gallery/`. Photographer credits, source links and licenses are recorded in the [content sources](CONTENT_SOURCES.md).

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. Checks covered all nine image loads, credits, category filters, keyboard controls, Escape, focus return and automated accessibility. The refreshed localhost grid was visually reviewed at desktop and 320px widths, including the viewer at 320px. All nine local JPEG originals matched the downloaded files.

### Photos gallery simplification and expansion

**Status.** The category filter was removed and all photographs appear in one grid. One Creative Commons-licensed archival photograph of the joined trees and shrine was added, bringing the gallery to ten images, seven from the Bodaganj temple itself. The remaining three to four requested temple photographs are pending. The [content requirements register](CONTENT_REQUIREMENTS.md) records the open-access study with three additional photographs and the publisher’s verification requirement.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The browser checks verified the full grid, image loading, photo credits and the keyboard-operated viewer. Old category URLs show the full collection. The new photograph was visually reviewed in the refreshed localhost preview at 1440px and 320px, and the local JPEG matched the downloaded original.

### Photo credit wording

**Status.** Complete. Photo credits end with the license link.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The refreshed localhost preview confirmed the updated credit on all ten gallery images and in the enlarged viewer.

### FAQ styling and animation

**Status.** Complete. The FAQ has a compact heading aligned with the question cards. Answers open one at a time with a short reveal animation and a rotating chevron. The accordion respects reduced-motion settings.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The refreshed localhost preview was reviewed at desktop and 320px widths. Checks covered opening and closing animations, keyboard controls, reduced motion, and single-answer disclosure with JavaScript disabled.

### FAQ header alignment

**Status.** Complete. The FAQ title and breadcrumb use the same left margin as the other page headers.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The refreshed localhost FAQ, Donations, and Plan Your Visit headers aligned at 320px, 1440px, and 1720px.

### Mobile footer layout

**Status.** Complete. Below 768px, the footer places the emblem beside the Trust name and the two navigation groups side by side. The contact section spans the full width.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. At 427px, the footer measured 509px tall, down from 865px. The preview also fit at 320px, and the measured layout at 768px and 1440px matched the previous version.

### Footer link underlines

**Status.** Complete. Footer navigation links are underlined at rest.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The refreshed localhost preview showed underlines on all five footer navigation links at 320px, 427px, and 1440px.

### Gallery captions and credits

**Status.** Complete. The photo cards and enlarged viewer display their captions. An expandable Photo credits section below each gallery or preview lists the photographers, sources and licenses.

**Verification.** Lint, strict TypeScript, formatting, the production build, 12 unit tests and 31 Chrome browser tests passed. The refreshed localhost preview verified the captions and expandable credits on all three pages with gallery photos at 320px.

### GitHub Pages static-export build

**Status.** Complete. Removed request-time rendering from pages that GitHub Pages must export at build time. Published event details now declare their static slugs; an unpublished placeholder keeps the export valid while the event list is empty. Replaced the unsupported Next.js configuration redirect with a static route-level redirect, and aligned the workflow with the project's Node.js 24 requirement.

**Verification.** The GitHub Pages configuration (`output: "export"` and unoptimized images) built successfully, as did the regular production build. Lint, strict TypeScript, 12 unit tests and 31 browser tests passed. Changed files pass Prettier. The repository-wide `npm run format:check` still reports pre-existing formatting issues in unrelated files.

### GitHub Pages image paths

**Status.** Complete. Public image URLs, gallery links and the site icon use the repository base path supplied by the Pages workflow, so images resolve from `/trust/images/` rather than the domain root.

**Verification.** The exported gallery HTML contains 22 base-path-prefixed image URLs and no root-relative image URLs. The deployed image URL returns HTTP 200; the incorrect domain-root URL returns 404. Lint, strict TypeScript, 13 unit tests, the production build and 31 browser tests passed.
