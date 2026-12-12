# Violinist Portfolio — preview

Independent static musician portfolio inspired by https://www.david-garrett.com/en/. No hosting configured. Not a pixel-perfect or production-ready release.

## Run locally (Windows / VS Code)
Clone the repository or extract the ZIP, open the project folder in VS Code, then run:
```bash
python -m http.server 8000
```
Open http://localhost:8000. Stop the server with Ctrl+C. Python 3 is required for this server. The website itself uses HTML, CSS and JavaScript without a build step.

## Architecture
- index.html: homepage, five campaign slides, news, concerts, video and artist introduction.
- pages/: news, about, live, music, repertoire, media, shop, contact, legal, privacy.
- css/: shared styles, media and catalogue styles.
- js/: navigation, carousel, motion, media viewer and catalogue interactions.
- data/: album and concert JSON files.
- assets/: original demo illustrations and video placement instructions.
- tests/: Playwright browser tests.
- docs/: visual review and maintenance instructions.

## Content updates
Replace demo illustrations with authorized artist photos; update image paths and alt text. Place an authorized MP4 at assets/videos/performance.mp4. Edit data/albums.json and data/concerts.json, preserving their schema. Dates use YYYY-MM-DD. All current catalogue entries are demonstrations. Update demo labels and rendering logic only after verifying real data. No ticketing, checkout, newsletter or contact backend is configured.

## Tests
Install Node.js and Python 3, then run npm install, npx playwright install chromium, npm test. View the report with npm run test:report. First GitHub Actions run: 16 tests passed in 7.2 seconds on Chromium, including 110 page/viewport combinations. See https://github.com/coktatyana55-svg/Violinist-Portfolio/actions/runs/49008793596. Firefox, WebKit, real video and visual comparison remain pending.

## Delivery limitations
Reference-inspired structure, not verified visual equivalence. Artist biography, actual media, release and concert information, legal review, language switching, article details and external integrations remain pending. Do not publish as a finished site. See docs/visual-review.md.

## History
0.1: seven-page skeleton. 0.2: homepage. 0.3: gallery and video preview. 0.4: catalogues. Later changes: expanded navigation, motion, QA scaffold and structural visual review.

QA notes: optional performance.mp4 is absent (expected HEAD 404); action runtime deprecation warnings remain. Passing tests do not establish visual equivalence.

Video configuration: after adding an authorized MP4, set data-src="assets/videos/performance.mp4" in index.html and data-src="../assets/videos/performance.mp4" in pages/media.html. Empty data-src disables network probing and retains local preview.
