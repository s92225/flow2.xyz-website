# Aurelle Ring Studio

Source for the Flow2 jewellery showcase at `/demo/aurelle/`. The storefront lives on the same origin as the portfolio but its styles, assets and WebGL runtime are isolated. The Flow2 homepage loads only a preview image, not the 3D viewer.

In this directory run `npm ci`, then `npm run build`. Vite writes the storefront entry and its JS/CSS bundles to `site/demo/aurelle/`, alongside the existing, versioned ring models, floor maps, editorial photographs and lighting. From the repository root run `node scripts/verify-release.cjs` and serve `site/` as a static root to test the complete portfolio. No external viewer or localhost URL is required by the published files.

The renderer and ring geometry build on [Mobicat's jewellery studio](https://github.com/shaarmander/mobicats-jewels). Keep the notices in `site/demo/aurelle/third-party/` with the distribution. Only the three settings, four cuts and studio softbox used by this storefront are shipped.

The Boska wordmark uses [Fontshare's Boska stylesheet](https://api.fontshare.com/v2/css?f%5B%5D=boska%40400&display=swap), with a Georgia fallback. Do not commit the Boska font binary to this public repository.

Enquiry fields stay in the browser. The final control opens an editable email draft with **no recipient**; it does not contact a fictional store or send data to Flow2. The portfolio identifies this as a demonstration, and the storefront itself is marked noindex.
