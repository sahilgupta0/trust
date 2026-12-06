# Architecture

## Initial assessment

The project directory was empty when inspected. No Git metadata, code, dependencies, local conventions or media files were present. The attachment contained the written specification. The linked reference homepage was available and reviewed for its utility navigation, banner-led layout and institutional footer. The referenced logo, registration banner and screen recording were absent.

## Decisions

| Area         | Decision                                                                                                                                                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | Next.js App Router with React and strict TypeScript. Node.js 24 LTS and npm with a lockfile provide a reproducible baseline.                                                                                                                                |
| Rendering    | Server components for layout, pages and editorial content. Client components handle navigation disclosures and image load failures.                                                                                                                         |
| Routing      | The homepage is server-rendered per request so notice expiry and event selection reflect the current date in Bodaganj. The history and four About pages are dedicated static App Router routes. The shared static directory handles the other destinations. |
| Styling      | CSS Modules for component styles and shared CSS for typography, reset and semantic design tokens.                                                                                                                                                           |
| Data         | Typed, local content in `src/content`, with common identity, navigation, assets, SEO defaults and feature switches in `src/config`.                                                                                                                         |
| Media        | Local assets only. Unavailable or unapproved media render a decorative fallback or are omitted according to context.                                                                                                                                        |
| Integrations | Public rendering needs no database, secrets or service calls. Email links open the visitor's mail app. Directions open a user-initiated address search.                                                                                                     |
| Publication  | Preview metadata requests no indexing. Phase 6 will introduce a production domain, canonical URLs, social sharing and indexing rules.                                                                                                                       |

## Repository map

- `src/app/` owns App Router entry points, metadata, layouts and 404 handling.
- `src/config/` owns institutional settings and route relationships.
- `src/content/` owns homepage copy, initial page states and typed domain content.
- `src/components/` contains layout, navigation, shared UI and image presentation. The homepage and institutional modules compose the shared components.
- `src/styles/` owns the design tokens and global typography.
- `public/images/` holds document-approved image variants and original assets.
- `tests/` holds content checks and browser journeys. `scripts/` holds development tooling.

## Homepage and institutional content

- `src/config/navigation.ts` marks the dedicated institutional routes so the shared directory generates each remaining path once. About links to the canonical `/history`.
- `src/content/home.ts` defines homepage copy, notices and approved-image slide references. `src/content/media.ts` defines announcement, event and gallery records. Use zero-padded ISO calendar dates and the Asia/Kolkata day for publication, visibility and event selection. Validity is inclusive through the recorded final day.
- `src/content/home-updates.ts` filters and orders the visitor-facing feeds. The notice strip appears when an applicable published notice exists. Event and announcement lists each show up to three entries. Image collections check asset approval in addition to record publication.
- `src/content/institution.ts` holds reusable editorial copy, approved Trust profile fields and ordered trustee profiles. `src/content/history.ts` holds historical narrative and source references. Register real images in `src/config/assets.ts`.
- The photographic banner uses one full-width image when one approved slide is available. Multiple slides use a manual carousel with native buttons and a polite status announcement. The Phase 1 ornamental banner serves as the welcome header while the slide list is empty.
- Use existing route keys for internal homepage links. A published event or announcement can link to a verified external detail or an available public route. Dedicated event and article detail routes belong to the media phase.

## Later phases

Add feature-specific modules when their behaviour warrants them. In Phase 5, expose database-backed content through a service boundary with a single active source of truth. Keep CMS sessions, payment webhooks, storage and private receipt access server-side. Establish data retention and access rules with the Trust before accepting submissions.
