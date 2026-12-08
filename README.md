# Shifty

A bilingual pilot-waitlist website for Shifty, connecting hospitality venues and workers. Includes a transparent character illustration, light/dark themes, and explicit Google Forms destinations. Published with GitHub Pages.

**Website:** https://shifty.mk/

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
- `theme.js` — system/light/dark preference, applied before styles load
- `assets/fonts/` — self-hosted Manrope WOFF2 subsets and SIL Open Font License
- `assets/mascot/` — transparent PNG master, responsive WebP assets, and generation provenance
- `tests/test_site.py` — browser regression checks for preferences, navigation, and fallbacks
- `.nojekyll` — serves the files directly without Jekyll processing

When changing the theme, styles, or translation bundle, update their shared `?v=` revision in `index.html` so returning visitors receive matching assets after deployment.

## Languages

Use the MK / ENG switch in the header to change the full page between Macedonian and English. The selection is saved locally in the visitor's browser. On a first visit, a Macedonian browser uses MK; other browsers use ENG. If browser storage is unavailable, the switch still works for the current visit. English remains available when JavaScript is disabled.

Page copy uses `data-i18n` keys in `index.html`; Macedonian translations are in `language.js`. Accessibility labels, page title, and description also change with the selected language.

## Waitlist flow

The hero's “I need staff” and “I'm looking for work” links scroll to the matching role card and focus it for keyboard users. The header links go to each role or the FAQ; the closing waitlist link goes to the role choices. Only the two explicitly labeled “Join the … waitlist” actions leave the site, in the same tab.

The page goes directly from the centered hero to the waitlist cards and FAQs. The step-by-step explanation and launch eyebrow have been removed. Mobile uses a compact two-row header, a short centered hero, full-width 48px actions, and a smaller character. Reading text within role cards and FAQ answers stays left-aligned.

Both actions identify Google Forms and the Macedonian form language through visible notes associated with `aria-describedby`. The copy explains that joining expresses interest in the pilot; it does not create an account, book a shift, or provide a sign-in service. The current form descriptions say the team will contact respondents with pilot details. No forms are submitted by the website or its tests.

- [Restaurant pilot waitlist](https://docs.google.com/forms/d/e/1FAIpQLScEsGwiaidlW6ssQD9U8W-ZSjvSAWtsUe7pqnlDy83h7VGZtA/viewform)
- [Worker pilot waitlist](https://docs.google.com/forms/d/e/1FAIpQLSdQGiOCe9RKKtcC9vXxKK1IcR6lAVI4xkNzAB9gKSYt1vfeyg/viewform)

To replace a form, update its `a[data-registration]` link in `index.html`, the expected URL in `tests/test_site.py`, and this reference.

## Themes

The default follows the system color scheme. The theme selector offers System, Light, and Dark; explicit choices are saved as `shifty-theme`. System changes and changes made in another tab are reflected immediately. Storage failures do not prevent switching for the current visit. `theme.js` runs in the head before styles to apply a saved preference without flashing the opposite theme.

The selector and popup are fully styled HTML, with an accessible menu of radio options rather than a native select. It supports arrow keys, Home/End, Enter/Space, Escape, Tab, outside clicks, and touch. Closing after selection or Escape returns focus to the trigger; Tab moves through the page normally. The compact mobile trigger has a localized accessible name and tooltip. The selected label updates when the page language changes, and the popup stays within narrow viewports.

The CSS also honors system dark mode when JavaScript is unavailable. The theme selector stays hidden in that case, while English content, role links, form links, and native FAQ disclosures remain usable. Each theme has semantic colors for surfaces, text, focus, inputs, and button states; dark mode uses a lighter purple for contrast.

## Brand

The original light brand foundation is documented in `shifty-developer-reference-v1.md`. The subsequent owner request authorizes the character, waitlist overhaul, and a full dark theme. Exact light core colors, semantic roles, spacing, radii, and control states are centralized in `styles.css`. Both audiences share the same identity and card styling.

Manrope is self-hosted with `font-display: swap` and weights 400–700. Latin, Latin Extended, Cyrillic, and Cyrillic Extended subsets are included for English and Macedonian. The font is distributed under `assets/fonts/OFL.txt`; font files were obtained from Google Fonts, and the license from the Google Fonts Manrope repository. There are no third-party font requests at runtime.

The owner-supplied purple hospitality character is used in the hero. `assets/mascot/shifty-host.png` is a 1200 × 1310 RGBA PNG master with a transparent background, created using the built-in image generation tool to extract the character. The exact final prompt and provenance are in `assets/mascot/source.json`. WebP delivery encodings retain transparency at 600px (about 86 KB) and 1200px (about 270 KB); the PNG remains the fallback and downloadable master. The image has explicit dimensions and responsive source selection to avoid layout shifts and unnecessary transfer size. It is decorative; all actions and information remain live HTML text.

Final standalone logo artwork has not been selected. Header and footer use live site-name links. The character's shirt artwork is preserved as part of the supplied character; it is not extracted as a production logo. Legacy blue artwork remains under `assets/concepts/` and is not loaded. The landing page uses no stock photography.

Standalone logo selection and production logo/icon exports remain pending. The website does not expose shift listings, payments, account authentication, or application management.

## Browser checks

There are no runtime dependencies or build step. Optional regression tests use Python and Playwright:

```sh
python -m pip install playwright
python -m playwright install chromium
python -m unittest discover -s tests -v
```

The suite starts its own local HTTP server. If using an existing Chromium installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable. Tests cover role-to-form routing without submitting forms, both languages and themes at 320/360/390/430/768/1024/1440px, 200% reflow/text resizing, custom-menu keyboard behavior, portrait/landscape touch interaction, compact mobile layout, FAQ behavior, preference persistence, system theme changes, cross-tab synchronization, blocked storage, and JavaScript-disabled fallback.

For visual/accessibility review, inspect the same language/theme/viewport combinations, expanded FAQs, button hover/pressed states, keyboard focus, and reduced motion. Automated WCAG A/AA scans were also run on all 28 combinations, with the theme menu both open and closed; automated checks do not replace assistive-technology review.

## Deployment

GitHub Pages serves the root of the `main` branch. Commit and push changes to `main` to update the website automatically.

```sh
git add .
git commit -m "Update website"
git push
```
