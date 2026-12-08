# Shifty

A purple and warm off-white landing page for Shifty, connecting restaurants looking for staff with people looking for restaurant work. Published with GitHub Pages.

**Website:** https://viktorvanchov.github.io/shifty/

## Local development

Open this folder in PyCharm. The website uses plain HTML and CSS, so no dependencies or build step are required.

To preview it locally, run:

```sh
python -m http.server 8000
```

Then open http://localhost:8000.

## Editing

- `index.html` — page content and structure
- `styles.css` — responsive layout and styling
- `language.js` — Macedonian/English translations and language preference
- `navigation.js` — visible-section navigation state
- `assets/fonts/` — self-hosted Manrope WOFF2 subsets and SIL Open Font License
- `.nojekyll` — serves the files directly without Jekyll processing

## Languages

Use the MK / ENG switch in the header to change the full page between Macedonian and English. The selection is saved locally in the visitor's browser. On a first visit, a Macedonian browser uses MK; other browsers use ENG. If browser storage is unavailable, the switch still works for the current visit. English remains available when JavaScript is disabled.

Page copy uses `data-i18n` keys in `index.html`; Macedonian translations are in `language.js`. Accessibility labels, page title, and description also change with the selected language.

## Registration forms

Hero, audience-card, and registration-section buttons link directly to the matching Google Form in the same tab. The header Register button leads to the choice of forms. The forms are questionnaires in Macedonian; the page explains this in both languages.

- [Restaurant/company questionnaire](https://docs.google.com/forms/d/e/1FAIpQLSfoK0FfWm3SF69ETOq4QsDGu4lbcuCc0Rvu7ujj5DT_COLRrA/viewform)
- [Worker questionnaire](https://docs.google.com/forms/d/e/1FAIpQLSdgBvmyeItlzpUliH3jFv2BsTFVbWh77Y2zmos-AJJ7jHS9HA/viewform)

To replace a form, update all three matching `a[data-registration]` links in `index.html`.

## Brand

The implementation follows `shifty-developer-reference-v1.md`. Exact hex colors, semantic roles, spacing, radii, and control states are centralized in `styles.css`. The site uses a light theme, a deep-purple registration section, and a small decorative pink accent. Both audiences share the same card styling.

Manrope is self-hosted with `font-display: swap` and weights 400–700. Latin, Latin Extended, Cyrillic, and Cyrillic Extended subsets are included for English and Macedonian. The font is distributed under `assets/fonts/OFL.txt`; font files were obtained from Google Fonts, and the license from the Google Fonts Manrope repository. There are no third-party font requests at runtime.

Final logo artwork has not been selected. Header and footer use a plain site-name home link, not a proposed production wordmark. The previous blue SVG logo and favicon are retained in `assets/concepts/` as legacy references and are not loaded by the website. Add approved production logo variants and app/favicon exports once supplied; no new mark has been selected or invented. The two PNG concepts and PDF mentioned in the handoff are not present in this repository. The landing page uses no stock photography.

The reference's proposed typography and UI rules are implemented for review. Logo selection and production exports remain pending. This landing page continues to link to the existing questionnaires; it does not expose shift listings, payments, application management, or verification claims.

Before release, review both languages at 320px, 768px, 1024px, and 1440px, at 200% zoom, with keyboard navigation and reduced motion. Verify all six registration links, language persistence, and the FAQ disclosures.

## Deployment

GitHub Pages serves the root of the `main` branch. Commit and push changes to `main` to update the website automatically.

```sh
git add .
git commit -m "Update website"
git push
```
