# Trishota Bhramari Devi Shakti Peeth Trust

Next.js App Router website for the Trust in Bodaganj, Jalpaiguri. The site includes a responsive homepage and dedicated pages for the Peeth’s history, the Peeth, the Trust and its trustees. Homepage notices, events and announcements use local publication records. Darshan, worship, donations and pilgrimage pages use the same shared layout. The media and public information sections provide listings, detail pages, approved downloads, an archive and draft policy templates. The enquiry and volunteering pages prepare drafts for the visitor’s email app.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). The informational pages require no environment variables or database.

## Validation

```sh
npm run lint
npm run typecheck
npm run format:check
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

After installing Playwright's Chromium, use `npm run verify` to run the full set of checks. Browser tests start and verify the production build. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an installed Chrome browser.

## Project documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Six-phase implementation plan](docs/IMPLEMENTATION_PLAN.md)
- [Trust content and approval register](docs/CONTENT_REQUIREMENTS.md)
- [Asset guidelines](docs/ASSET_GUIDELINES.md)
- [Content sources](docs/CONTENT_SOURCES.md)
- [Contributor instructions](AGENTS.md)
