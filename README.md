# Flow2 Website

Static website for Flow2. The deployed pages remain plain HTML, CSS, and JavaScript.

## Preview the restaurant assistant

From the project root:

```powershell
npm ci
npm run build:dining
py -m http.server 48276 --bind 127.0.0.1 --directory site
```

Open `http://127.0.0.1:48276/demos.html?demo=dining` and select
「與餐廳助手對話」. The preview requires no API key or account. Assistant UI and
React are bundled into one static file and loaded only when the chat is opened.
Queries still go through `site/assets/dining-knowledge.js` in the browser.
The conversation uses the existing local storage; this static preview does not call a model or Assistant Cloud.
The separately packaged private NAS preview opts into retrieval-augmented generation.
Its server keeps the DeepSeek credential outside the repository and injects the RAG flag only in the private build.
That preview runs a self-hosted Mastra workflow: `understand-question` turns conversational questions into a validated search plan, `retrieve-evidence` queries the indexed FEHD snapshot, and `answer-from-evidence` returns an exact result or checks DeepSeek citations before showing a reply. Simple counts and supported direct lookups skip the model. The in-memory SQLite index is rebuilt from the packaged snapshot on startup. No Mastra Platform or Assistant Cloud services are required. The RAG endpoint receives only the current question, the previous search filters, and up to four previous public citation IDs. For interpretation, DeepSeek may see the current question, previous filters and public citation names (not the full conversation). Generation receives the current question and up to five retrieved public records. Each stage has its own 24-call cap per preview process every 24 hours.

To refresh the private catalogue, run `py -3.11 -X utf8 -B scripts/import-dining-hk.py --inputs <source-folder> --output <staging-folder>`. The importer preserves the matched OSM tags. Where no reliable OSM association is available, it adds labels from explicit cues in the licensed trading name, such as “壽司” or “Thai Kitchen.” Each label carries its origin; the record source drawer exposes the name and exact cue. These labels are not official FEHD cuisine categories or verified menus. Records without a cue or with conflicting classification stay unknown.

Run `node --test scripts/dining-rag.test.cjs scripts/dining-mastra.test.cjs` on Node 24 for retrieval, workflow, and citation checks. The private build sets `FLOW2_RAG_ENGINE=mastra`; nothing in the browser requires Mastra or a credential.

The public Vercel build has its own same-origin API routes and uses the reviewed compressed snapshot in `data/dining-hk`. The build writes its generated metadata and attribution downloads into the static output. Public model calls require a server-only `FLOW2_DINING_DEEPSEEK_KEY`, a `RATE_LIMIT_SECRET`, and a positive admission from the project's `flow2-dining-ai` firewall rule. Missing or unavailable admission fails closed; exact counts and local searches remain available. The rule uses a shared budget key at one request per assisted turn (up to two provider calls); do not remove the rule while enabling the provider. The private NAS deployment stays independent and is not exposed by Vercel.

## Hermes OAuth information pages

The owner-operated personal-use Google integration has a separate public overview,
privacy policy, and terms. These pages do not implement OAuth or collect Google data:

- `https://flow2.xyz/hermes/`
- `https://flow2.xyz/hermes/privacy`
- `https://flow2.xyz/hermes/terms`

Source is in `hermes/`; Vercel's existing `cleanUrls` setting serves the legal pages
without `.html`. They use their own stylesheet and no external scripts or fonts.
Keep the operator's actual AI providers, data handling, and retention configuration
consistent with the privacy disclosure. These pages are not a runtime security audit
or a representation that Google has verified the integration.

The Google Auth Platform branding links use these three URLs and the authorized
domain `flow2.xyz`. Changing the Audience publishing status is separate from changing
the website or from completing Google's brand/scope verification. Reauthorize the
existing Hermes client after switching out of Testing; do not replace the OAuth client
or publish credentials in this repository.

## Shared chrome

Navigation and footer are generated at build time from:

- `partials/nav.html`
- `partials/footer.html`
- `scripts/build-partials.js`

Run this after changing shared nav/footer content:

```bash
npm run build:partials
```

The script updates these rendered HTML files in place:

- `index-hero-scroll-prototype.html`
- `index.html`
- `pricing.html`
- `automation-blueprints.html`

Page-specific layouts and interactions stay inside each HTML file. Shared tokens, nav, footer, reveal behavior, and mobile menu behavior live in:

- `assets/site.css`
- `assets/site.js`
