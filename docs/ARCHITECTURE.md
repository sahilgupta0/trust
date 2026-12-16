# Architecture

## Initial assessment

The project directory was empty when inspected. No Git metadata, code, dependencies, local conventions or media files were present. The attachment contained the written specification. The linked reference homepage was available and reviewed for its utility navigation, banner-led layout and institutional footer. The referenced logo, registration banner and screen recording were absent.

## Decisions

| Area         | Decision                                                                                                                                                                                                                                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework    | Next.js App Router with React and strict TypeScript. Node.js 24 LTS and npm with a lockfile provide a reproducible baseline.                                                                                                                                                                                                          |
| Rendering    | Server components for layout, pages and editorial content. Client components handle navigation disclosures, the photo carousel, gallery lightbox, image load failures and email drafts.                                                                                                                                               |
| Routing      | The homepage is server-rendered per request so notice expiry and event selection reflect the current date in Bodaganj. The history and four About pages are dedicated static App Router routes. The shared static directory renders the service pages. Media, detail and public information routes have dedicated App Router entries. |
| Styling      | CSS Modules for component styles and shared CSS for typography, reset and semantic design tokens.                                                                                                                                                                                                                                     |
| Data         | Typed, local content in `src/content`, with common identity, navigation, assets, SEO defaults and feature switches in `src/config`.                                                                                                                                                                                                   |
| Media        | Local assets only. Unavailable or unapproved media render a decorative fallback or are omitted according to context.                                                                                                                                                                                                                  |
| Integrations | Public rendering needs no database, secrets or service calls. Email links open the visitor's mail app. Directions open a user-initiated address search.                                                                                                                                                                               |
| Publication  | Preview metadata requests no indexing. Phase 6 will introduce a production domain, canonical URLs, social sharing and indexing rules.                                                                                                                                                                                                 |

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
- `src/content/home.ts` defines homepage copy, notices and approved-image slide references. `src/content/media.ts` defines announcement, event and gallery records. Use zero-padded ISO calendar dates and the Asia/Kolkata day for publication, visibility and event selection. Validity is inclusive through the recorded final day.
- `src/content/home-updates.ts` filters and orders the visitor-facing feeds. The notice strip appears when an applicable published notice exists. Event and announcement lists each show up to three entries. Image collections check asset approval in addition to record publication.
- `src/content/institution.ts` holds reusable editorial copy, approved Trust profile fields and ordered trustee profiles. `src/content/history.ts` holds historical narrative and source references. Register real images in `src/config/assets.ts`.
- The photographic banner uses one full-width image when one approved slide is available. Multiple slides use a manual carousel with native buttons and a polite status announcement. The Phase 1 ornamental banner serves as the welcome header while the slide list is empty.
- The homepage uses the same event and news publication records, index selection and detail URLs as the media listings.

## Worship, pilgrim services and donations

- The shared route entry in `src/app/[...segments]/page.tsx` uses the service view registry in `src/components/services/views.ts`. The 17 service pages reuse the existing page banner, breadcrumbs, container, links and site frame. Each URL keeps its pre-rendered route and centralized navigation key.
- `src/content/worship.ts` is the shared source for the homepage and timetable. Enter approved daily observances, dated festival or temporary changes and the date those details were confirmed. Timings use Asia/Kolkata. Only Trust-approved puja and seva records belong in the directories.
- `src/content/visit.ts` keeps general visitor suggestions distinct from approved rules and facility data. Regional travel links use the fixed origins documented in the source record. `src/config/site.ts` owns the registered address, optional verified coordinates, official contact and Maps URL construction.
- `src/content/donations.ts` holds approved contribution purposes and payment method names. Online donations use an informational state until the Trust authorizes an integrated service.
- `src/content/faqs.ts` defines the grouped questions and related links. The browser handles the FAQ disclosures with native HTML.

## Enquiry draft and privacy

The enquiry page uses a client-side Zod schema to validate a draft. It builds a `mailto:` link with a fixed recipient and encoded subject and body. A query parameter can select an enquiry category from the known list. Entered details stay in the browser until the visitor opens the draft in an email app. The visitor reviews and sends it there. A direct email link also works without JavaScript.

The public site has no enquiry or volunteer submission endpoint, draft storage or booking and payment integrations. The shared browser-only email draft component has distinct schemas for enquiries and volunteering. Direct email is available with JavaScript disabled.

## Media and public information

- `src/content/media.ts` contains approved publication records. The listing functions in `src/content/media-index.ts` use Asia/Kolkata for publish dates and event status. Date-only events stay ongoing through the last calendar day. When supplied, local start and end times determine the transition during that day. Explicit changes such as cancellation take priority.
- Event and news detail routes resolve published records by slug and return 404 for unknown, draft or future records. News category, search and pagination are encoded in GET parameters. Gallery and document archive category filters work through GET links. Dated pages evaluate the local day per request.
- `src/content/blocks.ts` defines structured paragraphs, inline links and emphasis, lists, images, tables and document references. Shared renderers use React text nodes and the existing image and layout components. Custom information pages support related links and metadata. Slugs reserved by the route directory are rejected.
- `src/config/publication-files.ts` records file approvals and download permissions. The server resolves only existing resources within their approved public directory and reads their size from the file. Copy `public/` with the deployment, including when using standalone output.
- Policy templates are edited in `src/content/policies.ts`. Drafts are visibly marked and request no indexing. A published entry records both Trust and legal review dates. The site's preview indexing defaults still apply.
- Archives use publication dates and optional tender deadlines. The displayed deadline is inclusive in India Standard Time. An explicit closed or withdrawn state takes priority.

## Later phases

Add feature-specific modules when their behaviour warrants them. In Phase 5, expose database-backed content through a service boundary with a single active source of truth. Keep CMS sessions, payment webhooks, storage and private receipt access server-side. Establish data retention and access rules with the Trust before accepting submissions.
