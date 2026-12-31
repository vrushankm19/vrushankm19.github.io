# TenseGuru — Complete Multi-Page English Grammar & Fluency Hub

Zero-data-loss multi-page web application combining all original 12 Tenses data with every new grammar and fluency module, split cleanly into separate HTML, CSS, and JavaScript files.

## How to Run Locally
1. Extract the ZIP archive.
2. Double-click `index.html` to open in Chrome, Edge, or Firefox (no backend server required — works over `file://`).
3. Your progress saves automatically in `localStorage` under `tenseguru_complete_v3` (and automatically migrates existing progress from `tenseguru_hindi_v1` and `tenseguru_hub_v2` if used on the same browser origin).

## Folder Structure
- `index.html` — Dashboard (Daily Grammar Tip, 6 Stat Cards, Quick Access Modules, Group Progress Chart, All 12 Tenses cards)
- `css/style.css` — Shared custom CSS, dark mode variables, 3D flip-card styles, formula badges, print styles
- `js/`
  - `core.js` — Shared sidebar shell, top `HI | ગુજરાતી` language toggle, light/dark mode, speech synthesis, clipboard copy, `localStorage` persistence & migration
  - `lang-gu.js` — Zero-data-loss Hindi ↔ Gujarati content layer (1,396 Gujarati entries + 120 verb phonetic mappings; keeps all English UI & examples untouched)
  - `data-foundation.js` — Pronouns (+ Object/Possessive), 13 WH-Words, Spelling & Plural Rules, Since/For, 19 Helping Verbs, 32-step Roadmap
  - `data-tenses.js` — All 12 Tenses (5 formulas, 3 mistakes, comparison table, 7 examples with breakdowns each)
  - `data-modules.js` — 27 Modal Verbs (+ Active/Passive formula tables), Articles & Prepositions, 12-Tense Active/Passive Voice, 56 Linking Words, 47 Daily & Meeting Phrases + 10 Polite Upgrades
  - `data-verbs.js` — 120 unique verbs with Devanagari & English phonetics + examples
  - `data-practice.js` — 96 Tense MCQs, 83 E→H Translations, 83 H→E Translations, 48 Fill in the Blanks, 80 Sentence Corrections
  - `quiz-engine.js` — Reusable MCQ engine with Hindi explanations, Next/Prev/Restart & results screen
  - `translation.js` — E→H and H→E engines with filters, hints, answers, Enter submit & contraction expansion
  - `builder.js` — Formula Decoder & full 12-Tense Interactive Sentence Builder
  - `tense-page.js` — Shared chapter renderer powering all 12 dedicated tense pages
- `pages/` — 17 dedicated HTML pages (`roadmap`, `foundation`, `helping-verbs`, `modals`, `articles-prepositions`, `voice`, `tenses`, `linking-words`, `phrases`, `verbs`, `translation-eh`, `translation-he`, `fill-blanks`, `correction`, `identify`, `timed-test`, `report`)
- `tenses/` — 12 dedicated HTML chapter pages (`simple-present.html` through `future-perfect-continuous.html`)
