# Design system

## Foundations

- Warm ivory and off-white provide reading surfaces. Deep maroon anchors navigation, the devotional masthead and footer. Antique gold supports ornaments and has a dark foreground when used on light buttons.
- `src/styles/tokens.css` owns colors, spacing, typography, borders, focus rings, dimensions and layering. `src/styles/typography.css` defines the reading hierarchy and language-specific font stacks. Components use semantic aliases.
- Cormorant Garamond serves as the English heading face. Noto Sans serves as the reading and interface face. Hindi uses Noto Sans Devanagari. A Bengali fallback stack is reserved for translated content.
- Use original lotus and arch linework as a decorative treatment. Keep borders, corner rounding and shadows restrained. Leave long-form content at a comfortable measure.
- The responsive thresholds are 30rem for compact presentation, 48rem for split layouts and 75rem for desktop navigation. CSS custom properties cannot control media queries, so keep each rule in its owning style sheet and synchronize changes with the token reference.

## Shared components

| Component                                                                 | Use                                                                                                       |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `SiteHeader`, `UtilityBar`, `MainNavigation`                              | Shared organization identity, visitor links and primary navigation                                        |
| `DesktopDropdown`, `MobileNavigation`                                     | Click and keyboard disclosures using links and buttons, `aria-expanded`, Escape and focus return          |
| `SiteFooter`, `ContactDetails`, `LocationMap`                             | Registered details, grouped navigation and explicit location search                                       |
| `PageContainer`, `PageBanner`, `Breadcrumbs`, `Section`, `SectionHeading` | Shared page width, heading structure and route context                                                    |
| `DecorativeDivider`, `Lotus`, `OrnamentedBanner`                          | Decorative visual elements hidden from assistive technology                                               |
| `ButtonLink`, `TextLink`                                                  | Styled links for calls to action and editorial navigation                                                 |
| `TempleImage`                                                             | Approval-aware Next.js imaging with fixed aspect ratio, optional caption, responsive sizes and a fallback |

Give controls visible keyboard focus and a comfortable touch target. Use text labels alongside icons when an action is unfamiliar. Mark Hindi text with `lang="hi"`. Respect reduced motion and allow navigation labels and contact information to wrap.

The primary navigation uses a gold fill for the current page or section. Pointer hover adds a warm outline, an expanding underline and a slight lift to the link label. Submenu links use a warm fill and a short label slide. Menus use a brief entrance and controls compress slightly when pressed. Reduced motion keeps the same visual states with instant changes.

## Editorial layouts

- Keep the existing header and footer framing the homepage and institutional pages. Homepage shortcuts use compact icon-and-text links. Use paired editorial columns for related visitor information and a full-width maroon band for contributions.
- The welcome header uses the established lotus-and-arch composition when the active photo list is empty. Approved photographs use `TempleImage`. When multiple approved slides exist, the full-width carousel has manual controls, readable captions and a text status update.
- Use the history contents rail and reading measure for longer articles. Keep references with the article and Trust registration in a labelled facts panel. Use short availability messages where an empty list affects a visitor’s decision.

## Service pages

- Use the existing page banner and breadcrumbs for service routes. Use headings and text links for directories, plain callouts for unavailable details, and captioned tables with row and column headers for approved schedules and room information.
- Show official contact and directions as links visitors choose to open. Keep suggestions separate from confirmed rules and procedures.
- Show FAQs as a single list of native disclosures with visible keyboard focus. Use the footer for the Trust’s official contact.

## Media and public information

- Use readable dated lists for events. Keep the event state textual and group upcoming, past and changed schedules.
- Use captioned images at consistent thumbnail ratios. Gallery links open the registered photo with JavaScript disabled and enhance to a native modal dialog with previous, next, Escape and focus return.
- Show each downloadable file's format and size. Use a labelled viewing link and offer downloading when authorized. Mark policy drafts with a callout before the policy text.
