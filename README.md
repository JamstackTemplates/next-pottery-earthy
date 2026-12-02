# Kiln & Clay Collective: pottery studio website

A static Next.js website for a community pottery studio: beginner wheel-throwing workshops, six-week
courses, open-studio memberships and a class enquiry form. The business is fictitious sample content
for the Jamstacks gallery; replace it with your own studio's details. Nothing here depends on the
starter checkout or the portal repository.

Local development requires Node 24 or later and npm. Run `npm ci`, then `npm run dev`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, three ways in, next course starts, the beginner workshop, open studio, teachers, find us |
| `/workshops/` | One-off workshops on the ware board, what happens to your pots, practical FAQ |
| `/courses/` | Six-week course runs with a level/day filter, week-by-week plan, what's included, teachers |
| `/membership/` | Open-studio tiers on the ware rack, how the studio runs, studio hours |
| `/contact/` | Hosted enquiry form when configured, email fallback, contact details, hours, map |
| `/404.html` | "Cracked in the kiln" error page |

## Make it yours

| File | Owns |
| --- | --- |
| `site.config.json` | Studio name (shown in the header, footer, titles, wordmark and art overlays), description, domain and time zone |
| `content/business.ts` | Email, phone, address and studio hours, each stored once. A blank phone or street hides those rows; an empty hours list hides the hours and open-now badge |
| `content/workshops.ts` | Workshops: price, length, sessions, minimum age, take-home line, glaze tile, availability |
| `content/courses.ts` | Six-week course runs: start date, weekday and times, price, `placesLeft`, `availability`, teacher and glaze |
| `content/memberships.ts` | Open-studio tiers: price, access, shelf space, clay, firings, guest passes, availability |
| `content/teachers.ts` | Teachers and the tool drawn on their plaque |
| `content/glazes.ts` | House glazes that colour the test tiles |
| `content/labels.ts` | Short labels shown with the collections (availability words, "Enquire", filter labels) |
| `app/page.tsx`, `app/<route>/page.tsx` | Each page's headings, paragraphs, calls to action and FAQ, in page order |
| `components/site-header.tsx`, `components/site-footer.tsx` | Navigation labels, footer line and footer note |
| `app/tailwind.input.css` | Palette (light and dark), textures, tape, peg rail, firing-log paper |
| `public/hero/hero-light.webp`, `hero-dark.webp` | The painted hero scene, one per theme with an identical composition; swap both together |
| `components/art/`, `components/decor.tsx`, `components/edges.tsx` | SVG artwork (test tile, pots, kiln, ware rack, tools, 404 art), faint background motifs, and the pottery-shaped section edges (coil rim, throwing ridges, glaze drip, torn paper) |
| `lib/structured-data.ts` | `LocalBusiness`, `Course` and `CourseInstance` JSON-LD derived from content |

Common edits:

- **A course fills up:** in `content/courses.ts`, set that run's `placesLeft: 0` and `availability: 'full'`.
  The Home tile, the Courses row (greyed, with a waitlist enquiry button) and the filter update together.
- **New term:** add runs with new IDs and `startDate`s; each date must fall on the run's `weekday`
  (0 = Sunday). Remove finished runs.
- **Pause a workshop:** set its `availability` to `'paused'` (the enquiry button disappears).
- **Change the headline:** edit the single string inside `<Hero.Heading>` in `app/page.tsx`. The last
  word is accented automatically.
- **Location wording:** the landmark is named only in the `FindUs.Note` sentence in `app/page.tsx` and
  the marked sentence beside the address in `app/contact/page.tsx`. Reword or delete them when you move.

`npm test` validates every collection (unique IDs, whole-dollar prices, same-day times, start dates on
their weekday, places and availability agreeing, glaze and teacher references) and names the item to fix.
The pages run the same checks at build time.

## Appearance

Fraunces (variable, with its SOFT and WONK axes) for display type and Karla for body text, both
self-hosted from the `@fontsource-variable/fraunces` and `@fontsource/karla` npm packages under the
SIL Open Font License. Colours are tokens in `app/tailwind.input.css` with light, automatic-dark and
explicit-dark values; the terracotta primary carries white button text in both modes. The jamstacks
ThemeProvider, ThemeScript and DarkModeToggle handle the theme. All artwork is inline SVG and contains no
business-specific text: the name on the hero's tape label and the kiln's plate is live HTML from
`site.config.json`. The hero painting has a light and a dark version; the page shows whichever matches
the active theme. Its left side is left empty for the headline, so keep that when replacing it.

Studio hours use the `timeZone` in `site.config.json` (`America/Denver` for the sample). The open-now
badge and today's highlighted row are computed in the browser and refresh every minute; static output
shows only the hours table. Hours are same-day intervals only; overnight hours fail validation.

## Public configuration

```json
{
  "name": "Business name",
  "description": "Public description",
  "domain": "next-business-minimal.jamstacks.net",
  "timeZone": "America/New_York",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

The starter itself leaves domain/timeZone unset. Gallery templates use their folder name plus
`.jamstacks.net`; customers replace the demo domain with their own. Do not invent canonical URLs when
the deployed address is unknown.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover config/provisioner compatibility, embed state, content rules, optional opening hours,
and structured-data escaping. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. To publish a gallery template, create [its manifest](jamstacks/README.md) and capture
genuine screenshots before running its separate publishing test:

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template /path/to/next-type-style --modes light,dark --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Before publication: replace neutral content and shell; validate industry data/schema and all links;
choose licensed fonts; verify both themes/base-path/embed states; create a neutral 1200×630 public/og.png
from the finished design and wire metadata; replace the icon; generate gallery captures and validate;
confirm domain/Pages settings and HTTPS; remove `plan/` and `.claude/skills/` after review. The website must not import or
link the planning folder. No stock screenshot or OG image is supplied as if it were final.
