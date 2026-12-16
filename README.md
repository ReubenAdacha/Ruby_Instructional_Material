# Ruby Instructional materials

An interactive mathematics platform for Primary 1–6. Plain HTML, CSS and JavaScript. No database, no login, no backend, no external APIs.

## Run it
- **Quickest:** open `index.html` in a browser. Everything works except offline caching.
- **Recommended (and needed for offline use):** serve the folder over HTTP/HTTPS, for example `python3 -m http.server` inside this folder, then open `http://localhost:8000`.
- **Deploy:** upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, a school web server). Nothing needs building. Service workers need HTTPS (or localhost).

## What is inside
| Area | Pages |
|---|---|
| Learning modules | `multiplication`, `numeration`, `operations`, `fractions-decimals`, `prime-numbers`, `factors-hcf-lcm`, `geometry`, `measurement`, `money`, `time`, `data-handling`, `algebra`, `word-problems` (.html) |
| Games and assessment | `games.html` (15 games, 3 levels), `practice.html` (topic, level, length, format) |
| Teachers | `teachers.html`: notes for 16 topics, 11 classroom demonstrations, Classroom mode, number line, printable worksheets with answer keys, question generator |

Shared code lives in `js/`:
- `engine.js`: reusable fill-in, tap-or-drag matching and multiple-choice engines
- `*lib.js`: tested calculation helpers (operations, fractions, factors, numbers, money/time/measurement)
- `qbank.js`: the question generators used by assessments and worksheets
- `topics.js`: the topic catalogue and class levels for the homepage

## How content is stored
Lessons, explanations and question generators are JavaScript data modules (the brief allows JSON or JS modules). Questions are generated from verified calculation functions, so answer keys are computed, not typed in. The recommended `data/*.json` layout was **not** used.

## Offline
`service-worker.js` caches every page, script, style and the icon. Increase the `mlc-vN` cache name whenever you change a file so users get the update. Speech uses the browser's built-in voices; if none exist a text message appears.

## Privacy
No accounts, no personal data, no network requests. LocalStorage holds only: theme, last opened topic and best assessment scores per topic and level.

## Tests that were run
Automated, in a simulated browser (jsdom): every page and tab clicked through; 15 games × 3 levels; all 17 assessment topics × 3 levels × 4 formats; 6,120 true/false and comparison answers re-checked independently; 10,200 questions checked for valid options; link, asset and cache-list check; accessible-name scan of about 430 page states; colour-contrast calculation for both themes.
**Not tested:** real devices, real speech voices, real printing, real touch dragging, offline behaviour in a real browser. Please check these by hand before classroom use.

## Known limitations
- Class levels are suggested ranges per topic, not per question. Easy, Medium and Hard are used inside topics.
- No Primary 1–6 curriculum mapping per lesson, and no separate lesson text per class.
- Banknote and coin pictures are deliberately not included (designs change).
- Read-aloud is built into the multiplication tables only.
- Bookmarks are not implemented; the homepage offers "Continue where you left off".
