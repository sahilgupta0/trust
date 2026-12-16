# Asset guidelines

- Preserve unmodified originals under the appropriate `public/images/<category>/originals/` directory when approved for public distribution. Hold sensitive or unapproved originals outside `public/` until cleared for release, and keep the Trust's original source files separately.
- Place the approved logo at `public/images/branding/trust-logo.png` and banner at `public/images/branding/trust-registration-banner.png`, or register their actual approved filenames. Publish optimized WebP or AVIF variants alongside originals where useful.
- Use purpose-based paths for hero, background, icon, decoration, deity, temple, history, trustee, darshan, puja, seva, donation, facility, accommodation, and festival imagery. Use nested gallery folders for darshan, temple, events, community and historical images. Add folders when content is supplied.
- Use `public/audio/`, `public/videos/` and `public/documents/<reports|tenders|downloads|policies>/` for approved public files when needed.
- In `src/config/assets.ts`, record status, local path, dimensions, alternative text, caption, purpose, ownership and focal point. The shared `TempleImage` checks approval and accepts the responsive `sizes` appropriate for its placement.
- Preserve the official emblem's aspect ratio and keep it in identity areas. The current CSS lotus and arch ornament are site decoration. Use genuine, approved photographs to depict the temple, deity, ceremonies and activities.
- Record publication rights, credit, date and subject for all editorial media. Check people and documents for privacy concerns before publication.

For the homepage, add approved slide and gallery references to `src/content/home.ts` and `src/content/media.ts`. Use the asset category that matches the collection. Use `temple`, `deity` and `historicalTemple` in the registry for the Welcome, Peeth and history photographs. Asset review includes the right to publish on the Trust website, even when an image is also available in a public article or book.

## Files linked from event articles

Register approved event documents in `src/config/publication-files.ts` and reference their registry IDs in the event record. The registry also preserves approvals for archived files. Supported file types are MP3, M4A, OGG and WAV for audio, and PDF and TXT for documents. Use letters, numbers, hyphens and underscores in directory and base filenames. The site reads the size of the registered file. Set `downloadable` after the Trust confirms permission to distribute the file. Supply an approved transcript or equivalent text for audio where available. Public files should contain only material cleared for public viewing.
