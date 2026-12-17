# Binary Global — website

Next.js 15, App Router, JavaScript, plain CSS. No UI framework, no build-time dependencies
beyond Next itself. `npm install && npm run dev`, then open http://localhost:3000.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 18.18 or newer.

---

## The one rule that matters

**URLs do not change.** Every route in `app/` matches the URL it has on binaryglobal.com today:

| Route | Live URL |
|---|---|
| `app/page.jsx` | `/` |
| `app/solutions/page.jsx` | `/solutions` |
| `app/solution/[slug]/page.jsx` | `/solution/cloud-security` and the other 44 |
| `app/services/page.jsx` | `/services` |
| `app/service/offering/[slug]/page.jsx` | `/service/offering/managed-security-services` and the other 41 |
| `app/industries/page.jsx` | `/industries` |
| `app/industry/[slug]/page.jsx` | the six industry pages |
| `app/customer-success/page.jsx` | `/customer-success` |
| `app/customer-success/[slug]/page.jsx` | the nine case studies |
| `app/blogs/page.jsx` | `/blogs` |
| `app/blog/[slug]/page.jsx` | the thirteen articles |
| `app/about-us`, `/awards`, `/partners`, `/career`, `/contact-us`, `/legal-disclaimer` | same paths |

The site has roughly 174 live pages with existing search rankings. Preserving these paths is
why the redesign does not cost traffic. Do not "tidy" a route. If a path genuinely has to move,
add a 308 in `next.config.mjs` — there are two examples in there already, both mirroring
redirects the live site performs today.

---

## What is already solved here that the live site does not have

Every one of these is missing from all 160 live pages and is structural in this build, so it
applies to every page you add without further work:

- **Canonical URL** — `lib/seo.js` → `pageMeta()`, emitted by every route.
- **Open Graph and Twitter card** — same helper.
- **JSON-LD** — Organization schema in `app/layout.jsx`. Add Service, Article, BreadcrumbList
  and JobPosting per template as you build them out.
- **`lang="en-IN"`** — `app/layout.jsx`.
- **One H1 per page** — 62 live pages have none, 5 more have an empty H1 element.
- **A generated sitemap** — `app/sitemap.js`, built from the routes that exist. The live
  `sitemap.xml` is a static 2024 file and still lists nine URLs that 404.
- **robots.txt** — `app/robots.js`.
- **No H5 before the H1.** The live header template emits `<h5>What We Offer</h5>` first, which
  is why 167 of 168 pages open with an H5. Here, nav and footer headings are not heading
  elements.

---

## Where the content comes from

`lib/content.js` holds the page content, extracted verbatim from binaryglobal.com on
11 December 2026. **Nothing in it has been rewritten.** That was a hard requirement:
headings, straplines, solution names and descriptions, case-study summaries, addresses,
form labels and the consent sentence are all exactly as they appear today.

It is a plain module so it can be replaced with CMS calls without touching any component.
The shape each page exposes is the contract:

```js
{ path, title, lead: [{tag, text}], sections: [{ heading, items: [{tag, text}] }], meta: {title, description} }
```

`components/SourcePage.jsx` renders that shape. As the per-template designs are signed off,
replace it template by template — the data shape does not need to change.

Three constants are explicitly flagged in the file as **NOT from the live site**. They come
from the 2026 corporate profile deck and need sign-off before launch:
`CREDENTIALS`, `STATS` and `DELIVERY_STAGES`.

---

## Open items the developer cannot decide alone

1. **Form endpoint.** The live form posts to `action="#"` with no method, so nobody knows where
   submissions currently go. `components/ContactForm.jsx` posts JSON to
   `NEXT_PUBLIC_FORM_ENDPOINT`; set it, or swap `handleSubmit` for your provider's SDK. Field
   names match the live form exactly.
2. **The careers form takes a CV upload** with no defined storage, retention or access control,
   and its consent checkbox has no consent text at all. Legal needs to supply wording before
   that form is rebuilt. It is deliberately not in this codebase yet.
3. **Four solution links 404 today**: `/solution/cloud-cost-optimization`, `/solution/tac-support`,
   `/solution/data-analytics`, `/solution/rpa`. They are rendered with a `· 404 today` marker
   (`components/SolutionRows.jsx`) rather than silently hidden. Fix or retire each; if retired,
   remove the entry from `PRACTICES` in `lib/content.js`.
4. **Photography.** `components/PictureSlot.jsx` marks every image that does not exist yet. The
   hero wants a shot of the Navi Mumbai SNOC floor. Replace each slot with `next/image`.
5. **The homepage video.** The CMS already holds `youtubeLink: "jJYh8FoRYHw"` and a poster
   image; the live iframe `src` is empty, which is why nothing plays. The slot is marked in
   `app/page.jsx`.
6. **Case study figures.** `CaseStudyCard` takes an optional `figure` prop. Until delivery
   supplies one real quantified outcome per story it renders `[FIGURE]`. Do not invent numbers.
7. **"Cyber Defence" vs "Cyber Defense".** The live site uses both, 12 times and 13 times. The
   body copy here uses *Defense*; the footer keeps the live *Defence*. One decision, then make
   it consistent.
8. **"Term of Conditions"** in the footer opens a page headed "Terms & Conditions". Left as the
   live wording in `lib/nav.js` pending a decision.

---

## Design system

`app/globals.css` is the whole of it — tokens at the top, then layout, components, responsive.

- **Type:** Montserrat via `next/font/google` (no render-blocking request, no layout shift).
  Headings weight 500, tracking −0.04em; H1/H2 48px, H3 32px; body 18px / 1.3.
  To switch to the licensed November Pro, change the font import in `app/layout.jsx` and the
  `--font-sans` fallback. The scale and tracking stay.
- **Colour:** navy `#0C1B30`, off-white `#F5F5F5`, warm grey `#E8E6E3`, amber accent `#F0B429`
  (9.27:1 on navy). On light grounds the accent darkens to `#7A5000` (6.47:1) because amber
  cannot carry text on off-white.
- **Rhythm:** three band sizes — 80px, 56px (`size="sm"`), 40px (`size="xs"`).
- **Container:** 1024px outer, 944px content.
- Breakpoints at 1023px and 719px. Everything is in `globals.css`; there is no CSS-in-JS.

Accessibility: skip link, visible focus rings, real `<button>` and `<label>` elements,
44px minimum tap targets, `prefers-reduced-motion` honoured. The mobile menu is a native
`<details>` disclosure, so it works with JavaScript disabled and every link stays crawlable.

---

## What is not in here yet

One worked page per template, not all 174. `lib/content.js` carries fifteen pages; the dynamic
routes `notFound()` for any slug it does not have. Adding the rest is a content job once the
CMS exposes the fields — the components do not change.
