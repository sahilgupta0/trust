# Architecture

## Initial assessment

The project directory was empty when inspected. No Git metadata, code, dependencies, local conventions or media files were present. The attachment contained the written specification. The linked reference homepage was available and reviewed for its utility navigation, banner-led layout and institutional footer. The referenced logo, registration banner and screen recording were absent.

## Decisions

| Area         | Decision                                                                                                                                                                                                                                                                                                                   |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | Next.js App Router with React and strict TypeScript. Node.js 24 LTS and npm with a lockfile provide a reproducible baseline.                                                                                                                                                                                               |
| Rendering    | Server components for layout, pages and editorial content. Client components handle navigation disclosures, the photo carousel, gallery lightbox and image load failures.                                                                                                                                                  |
| Routing      | The homepage is server-rendered per request so notice expiry and event selection reflect the current date in Bodaganj. The history and four About pages are dedicated static App Router routes. The shared static directory renders the service pages. Media listings and event details have dedicated App Router entries. |
| Styling      | CSS Modules for component styles and shared CSS for typography, reset and semantic design tokens.                                                                                                                                                                                                                          |
| Data         | Typed, local content in `src/content`, with common identity, navigation, assets, SEO defaults and feature switches in `src/config`.                                                                                                                                                                                        |
| Media        | Local assets only. Unavailable or unapproved media render a decorative fallback or are omitted according to context.                                                                                                                                                                                                       |
| Integrations | Public rendering needs no database, secrets or service calls. Email links open the visitor's mail app. Map and direction links open a new tab to the temple’s Google Maps listing.                                                                                                                                         |
| Publication  | Preview metadata requests no indexing. Phase 6 will introduce a production domain, canonical URLs, social sharing and indexing rules.                                                                                                                                                                                      |

## Repository map

- `src/app/` owns App Router entry points, metadata, layouts and 404 handling.
- `src/config/` owns institutional settings and route relationships.
- `src/content/` owns homepage copy, initial page states and typed domain content.
- `src/components/` contains layout, navigation, shared UI and image presentation. The homepage, institutional and service modules compose the shared components.
- `src/styles/` owns the design tokens and global typography.
- `public/images/` holds document-approved image variants and original assets.
- `tests/` holds content checks and browser journeys. `scripts/` holds development tooling.

## Homepage and institutional content

- `src/config/navigation.ts` marks the dedicated institutional routes so the shared directory generates each remaining path once. About links to the canonical `/history`.
- `src/content/home.ts` defines homepage copy, notices and approved-image slide references. `src/content/media.ts` defines event and gallery records. Use zero-padded ISO calendar dates and the Asia/Kolkata day for publication, visibility and event selection. Validity is inclusive through the recorded final day.
- `src/content/home-updates.ts` filters and orders the visitor-facing feeds. The notice strip appears when an applicable published notice exists. The event preview shows up to three entries. The homepage shows event and gallery previews when published content is available. Image collections check asset approval in addition to record publication.
- `src/content/institution.ts` holds reusable editorial copy, approved Trust profile fields and ordered trustee profiles. `src/content/history.ts` holds historical narrative and source references. Register real images in `src/config/assets.ts`.
- The photographic banner uses one full-width image when one approved slide is available. Multiple slides use a manual carousel with native buttons and a polite status announcement. The Phase 1 ornamental banner serves as the welcome header while the slide list is empty.
- The homepage uses the same event publication records, index selection and detail URLs as the media listings.

## Worship, pilgrim services and donations

- The shared route entry in `src/app/[...segments]/page.tsx` uses the service view registry in `src/components/services/views.ts`. The six service pages reuse the existing page banner, breadcrumbs, container, links and site frame. Each URL keeps its pre-rendered route and centralized navigation key.
- `src/content/worship.ts` is the shared source for the homepage, visitor guide, FAQs and timetable. Record approved daily hours and worship, recurring puja and seva, and dated festival changes there. Timings use Asia/Kolkata.
- `src/content/visit.ts` keeps general visitor suggestions distinct from approved rules and facility data. Plan Your Visit contains the pilgrim guide, temple location, regional travel directions, guidelines and Bhakt Niwas. The former How to Reach URL redirects to the travel section. `src/config/site.ts` owns the registered address, official contact and Google Maps Place ID.
- The single Donations page uses `src/content/donations.ts` for approved contribution purposes and payment method names. Online donations use an informational state until the Trust authorizes an integrated service.
- `src/content/faqs.ts` defines a single question-and-answer list. The browser handles the FAQ disclosures with native HTML.

## Contact and services

The site footer provides the official email link and address. Public pages are informational. Payment, booking and form integrations are disabled.

## Events and media

- `src/content/media.ts` contains approved publication records. The listing functions in `src/content/media-index.ts` use Asia/Kolkata for publish dates and event status. Date-only events stay ongoing through the last calendar day. When supplied, local start and end times determine the transition during that day. Explicit changes such as cancellation take priority.
- The event detail route resolves published records by slug and returns 404 for unknown, draft or future records. Gallery categories use GET links. Dated pages evaluate the local day per request.
- `src/content/blocks.ts` defines structured paragraphs, inline links and emphasis, lists, images, tables and approved document references for event articles. Shared renderers use React text nodes and the existing image and layout components.
- `src/config/publication-files.ts` records file approvals and download permissions. The server resolves only existing resources within their approved public directory and reads their size from the file. Copy `public/` with the deployment, including when using standalone output.

## Later phases

Add feature-specific modules when their behaviour warrants them. In Phase 5, expose database-backed content through a service boundary with a single active source of truth. Keep CMS sessions, payment webhooks, storage and private receipt access server-side. Establish data retention and access rules with the Trust before accepting submissions.
