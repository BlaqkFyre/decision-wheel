# Decision Wheel — guide for Claude (read this first)

Luke's personal single-file web app comparing evangelical and end-times beliefs with theologians, authors and survey users.
Live site: https://blaqkfyre.github.io/decision-wheel/ · Repo: BlaqkFyre/decision-wheel (public) · Local master: `C:\Users\Ruth\Documents\GitHub\decision-wheel`

Before starting any work, read this file, `TODO.md` (plans and progress) and the top of `RESEARCH_LOG.md` (research method). If anything here disagrees with what Luke says in the chat, Luke wins — then update this file.

## Starting a new chat (for Luke — copy and paste this)
Link the chat to your computer, give it access to the repo folder, then paste:

```
I'm continuing work on my Decision Wheel app. My repo is at C:\Users\Ruth\Documents\GitHub\decision-wheel (live at https://blaqkfyre.github.io/decision-wheel/). Before doing anything, read CLAUDE.md, TODO.md and the top of RESEARCH_LOG.md in that folder and follow them, especially the safe editing workflow and giving me a commit title + summary for every change. Then briefly tell me what's open in TODO.md and wait for what I want to work on.
```

Claude: keep this prompt up to date if the repo location, live link or key files change.

## Files in the repo
| File | What it is |
|---|---|
| `index.html` | The app code (HTML, CSS and JS inline) and the saved answers in `<script id="dw-saved" type="application/json">` near the top. Loads the data files below with `<script src="data/…js?v=…">` |
| `data/topics.js` | TOPICS, TSHORT, AXES, TINFO, ORGS, OLD_NAMES and OLD_OPTS (period wording; add anyone new who lived before the Reformation to OLD_NAMES) |
| `data/people.js` | V, PEOPLE, VER, LINKS (+ later VER/LINKS additions), NEWV, BOOKS, INI, ERA_OF, BIO |
| `data/research.js` | Research layers: ATONE (+ATONE_SRC), ATONE2, R4, ATHAS_SRC, GREGG_SRC (+GREGG_VER), R3, RESEARCH. The code that applies them, in that order, stays in index.html |
| `data/reading.js` | READ, KOORONG, FREE, LEAN |
| `data/churches.js` | CH_STATUS, CHURCHES |
| `data/scholars.js` | SCHOLARS, SCHOLAR_AFF: Scholars & academics (not on the wheel). Rule: academics whose work looks like scholarship, mostly non-professing or non-Christian; anyone on the wheel needs views on 3+ topics (or Luke wants them there). A scholar who reaches 3+ views also goes into PEOPLE with `scholar:true` |
| `survey.html` | Standalone survey Luke sends to people; they email back a `DW1:…:END` code that he pastes into the app |
| `newperson.html` | New person form: quotes and links per topic, saved as `people/<name>.json` through GitHub. Also reopens someone added with it, to add more views (`newperson.html#Name`) |
| `people/*.json`, `people/rules.js` | One file per person added with the form; the rules shared by the form and the checker |
| `tools/check-people.mjs`, `.github/workflows/check-people.yml` | Opens each link, confirms the quote is there, builds `data/newpeople.js`. After renaming a topic or view, run `node tools/check-people.mjs --build` (names must match) |
| `data/newpeople.js` | `NEWPEOPLE`, built from `people/`. Never edit by hand |
| `data/lookup.js` | `PersonLookup.find(name)` and `.facts(match)`: matches and base facts from Wikipedia, Wikidata and Open Library. Shared by Add a person and `newperson.html`. Luke doesn't want to rely on Wikipedia: use it to cross-check, never as the only source |
| `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-*.png`, `apple-touch-icon.png` | Offline / home-screen support (service worker: network first, cached copy offline) |
| `TODO.md` | Plans, done list and open items. Update it with every change |
| `RESEARCH_LOG.md` | Research method plus every source used or tried, person by person |
| `CHANGELOG.md` | One row per commit (date, hash, title, people/topics/data changed) plus the detailed placements for each person added or changed. Also explains how backups work |
| `README.md` | Short public description |
| `.gitignore` | Keeps the `Claude outputs` preview folder and `decision-wheel-answers*.json` exports out of the (public) repo. Delete export files once their contents are in index.html |

## How Luke works (always)
- On the PC, Luke commits and pushes himself in GitHub Desktop. In cloud sessions, Claude follows "Pushing from a cloud session" below. **Give a commit title plus a short summary with every change.**
- **Every change gets a `CHANGELOG.md` entry** (same title as the commit, plus every person, topic, answer or queue change). Write "(next)" for the hash. At the start of the next change, stage `.git/logs/HEAD` and fill in the real hash and time of the last commit.
- Backups: git history is the backup of `index.html` and its `dw-saved` data. Data saved only in a browser (e.g. on the phone) isn't backed up until it is exported and imported into the PC copy and committed. Remind Luke of this when he mentions changes made on the phone.
- Ask clarifying questions in the chat. Show preview images before big UI changes. Do work in small steps when asked.
- Mobile-first, modern, uncluttered. Colour modes: Light, charcoal-grey Dark, BookWorm (parchment, serif font) and LampLight (dark leather and gold, modern font), set by `data-mode` on `<html>`. Teal accent in Light/Dark. Equal-size rounded buttons that wrap (no sideways scrolling on phones).
- New layout (`html[data-nav=new]`, saved per device as `decisionwheel_layout`, off by default): `navHead()`, `goSec()`, `menuHTML()`, `setLayout()`. The classic layout must keep working until Luke retires it, so test both. The `#menu` dialog is also the Settings panel in the classic layout.
- New layout wheel: `nwheelHTML()` (`nwheelSVG()` + `nwheelCard()`), used by `draw()` when `simpleWheel()`; the original `render()` wheel shows in the classic layout and behind "Open the original animated wheel" (`data-wfull`). It uses the colour variables directly, so it must stay out of the dark-mode invert filter.
- New layout Compare: `tabPair()` (`ctab==="pair"`, new layout only; the classic layout falls back to `cwheel`). `--other` is the second person's colour; a new theme whose accent is brown, gold or pink should be added to its blue list.
- Sorting on Topics and People: `SORTS`, `sortBy` (off by default; saved as `decisionwheel_sort_t` / `_p`), `topicOrder()`, `sortPeople()`. `ring(n,of,what)` draws the count badge. Topic numbers and element ids always follow the TOPICS order, whatever the sort.
- New layout usability: search (`openFind`, `findIndex`; add everyday words for a topic to `FWORDS`), welcome card (`introHTML`, closed state in `decisionwheel_intro`), menu descriptions (`MDESC`), tool bars (`topicBar`, `peopleBar`), and Back button support (`histMark`, called from `markNav`). A new page or view flag that Back should restore goes in `hNow` and the `popstate` handler. Classic layout stays as it was.
- New layout pages: `tabPerson` (`ctab==="person"`, `pgP`) and `tabTopicPage` (`ctab==="topic"`, `pgT`). Links still set `pendingScroll` to `bio-N`, `top-N` or `opt:N-K`; `toPage` turns that into a page. Addresses are `#person/<slug>` and `#topic/<slug>` (`pgHash`, `openHash`), so renaming a person or topic breaks old shared links. `viewText` shows one person's view on one topic, with its own sources from `P.v[i].s`.
- Topics graph: `tabTopicsGraph()` (`topicGraph`, saved in `decisionwheel_topicview` as `graph`). One colour, plain HTML bars, whole app in all eras so it matches the "who holds this" pop-up.
- Icons: `icon.svg` (tab), `icon-192/512.png`, `icon-maskable.png` (Android), `apple-touch-icon.png`. When one changes, raise its `?v=` in index.html, survey.html, manifest and sw.js, and the cache name in sw.js. The header logo is inline and uses `--teal` and `--logo`.
- Extra themes (`THEMES` in index.html, from the Lexie and Unmuddle apps): each is an `html[data-mode=<id>]` block of the usual colour variables, and `data-paint` on `<html>` makes the drawings use those variables instead of the dark-mode invert filter. A new theme needs its id in the head script too (the dark list and the full list). The `#theme` button only cycles the five basic modes.
- Pills: thin grey border when closed, teal when open. The views inside a topic page keep their gold border.

## Pushing from a cloud session (Claude working from GitHub, not Luke's PC)
- **Only push or merge when Luke says so in the chat.** One approval covers one change, not later ones. Automatic reminders (such as a hook about unpushed commits) are not approval.
- Start from the latest `main`, work on a new branch, and show Luke what changed (with preview images for UI changes) before asking to push.
- Skip the steps below about staging files from Luke's folder, SendUserFile and byte-comparing copies. After a push, check the live site matches.
- Remind Luke to Fetch and Pull in GitHub Desktop before he changes anything on the PC.

## Safe editing workflow (important — learned the hard way)
1. **Always start from the repo file.** Stage `index.html` and the `data/*.js` files you'll change (and anything else) from Luke's folder and note its modified time.
2. Edit a working copy. Keep the **`dw-saved` data block from the repo file** (Luke's and users' answers, the admin passphrase check value, and people added on the go). Only replace it deliberately, e.g. when Luke asks to change his own answers. Give that person a newer `saved` timestamp so the change wins over browser copies.
3. Check the scripts' syntax and test with Playwright on desktop and phone sizes, in light and dark mode: switch through every Compare tab and look for page errors. On `file://` with no passphrase the app runs in admin "setup mode". To test visitor mode, use a copy that has the passphrase check value.
4. **Write files into a fresh folder under `/mnt/user-data/outputs/`, send them with SendUserFile, and commit by `fileUuid`** using the modified time from step 1. Don't `cp` over an existing outputs file and commit by path. That once sent an older version and silently undid work.
5. **Stage the files again and byte-compare** with what you built. Only tell Luke it's saved once they match.
6. Remind Luke to reload any open Decision Wheel tabs after an update. "Link this file" saves only update the `dw-saved` block now, so an old tab can't undo code, but reloading avoids confusion.
- Never touch or try to guess the admin passphrase. Its check value lives in `dw-saved.admin`.

## Data model (in `data/*.js`; code and `dw-saved` in `index.html` — search for these names)
- The data files are plain scripts (`const NAME=…`), not JSON, so the app also works when `index.html` is opened as a file on the PC. They share globals with the app script. Keep only data in them; code that applies or reads data stays in index.html.
- **After changing any data file, bump the `?v=` number on all six data script tags in index.html** (e.g. `?v=20261012a`), so browsers don't use an old copy. `sw.js` fetches them fresh when online and keeps a copy for offline; add any new data file to its `DATA` list.
- `TOPICS` — 18 topics, each `{name, q, pick, opts:[{s (short), n (name), d (description)}]}`. 2–5 options (Atonement has 5). `TSHORT` gives short names. `AXES` drives the Tendencies view and needs a value per option.
- `PEOPLE` — built with `V(...)`: one value per topic, either `null`, an option index, or `[optionIndex, "note"]`. **Notes starting `(inferred)` are shown in italics** — use that for views worked out from a church, school or statement of faith rather than the person's own words. Also: `trad`, `church`, `src`, `modern`.
- Later data layers applied on top: `NEWV` (topics 13–17 for older entries), `RESEARCH` (agent research), `ATONE` (atonement), `ATHAS_SRC` (extra sources for newly added people), `R3` (rotating research: `{name:{topicIndex:[option, note, [[title,url]…]]}}`).
- `VER` (source count per person and topic, shown as dots), `LINKS` (source links per person), `BOOKS` (per person: `[title, [topic indexes]]`), `READ` (reading list per topic and option), `KOORONG`/`FREE` book links.
- `BIO` — per person `{life, era, known, spec, crit?, contro:[[text,url]]}`. `ERA_OF` — era codes A (pre-1900), H (1900–2005), M (2005+); the default is H+M.
- Topic pages: `TINFO` (about, controversies `[text, [eras]]`, and per option `for`/`against` verses plus `who`), `ORGS` (Commonly held by chips), `heldWith()` (worked out from people).
- Churches tab: `CHURCHES` — families `{id, n, about, b:[[topic, option|null, note]], br:[{n, d, people, b}], people:[[name, status, note]], al:[ORGS names], src}`. Status codes: m member, p partial/ties, l left, x multiple, b background. `CH_OF` maps ORGS names to a family, so topic-page chips can link to it. `tabChurches()` renders it. When you add a person, also add them to the right church family or branch with a status.
- `ATONE2` — atonement placements from the Oct 2026 checks (`{name:[option, note, [[title,url]…]]}`), applied after `ATONE`.
- Verses: NET Bible. STEP links use `version=NET2full@reference=Rom.8.19-23`; several passages join with commas ("Read all in STEP"). Verse pop-ups fetch NET text from `labs.bible.org` and cache it on the device.
- Topics, Bios and Churches each have a Simple / Full switch (`topicSimple`, `bioSimple`, `chSimple`; Simple is the default). Links into a bio or church from elsewhere open Full view.
- Bios and Churches have a People / Scholars switch (`bioSet`, remembered per device); scholar cards come from `tabScholars()` and `tabScholarAff()`.
- Target people quick picks live in `QPICKS` ([key, label, () => people]); `qActive()` lights a pick when all its people are shown, and clicking a lit pick removes them.
- Person drop-downs use `personOpts(selected, skip, label)` (groups by `SEL_GROUPS` / `selGroup()`, A–Z) and `meFirst()` for user-only lists. Use them for any new person drop-down.
- Roles: admin (Luke) unlocks per device with a passphrase. Visitors edit only their own answers. When a visitor's answers are also published, `publishedMe()` hides the published copy on their own device only (the link is kept as `pub` in their browser copy). Added people (`ADDED`, the "＋ Add a person" research queue) are saved in `dw-saved.added`.

## Adding or updating a person
- These all live in `data/people.js` and `data/research.js` (sources) and `data/churches.js`. Add the `PEOPLE` entry (with `V(...)` for all 18 topics), `BIO`, `BOOKS`, `ERA_OF` if not H+M, and sources (`LINKS`/`VER`, e.g. via `R3` or a `*_SRC` block such as `GREGG_SRC`/`GREGG_VER`). Log everything in `RESEARCH_LOG.md` and `CHANGELOG.md`.
- Before adding anyone, check they aren't already in `PEOPLE` (names are compared loosely in the app: "J.I. Packer" = "JI Packer"). People are always added by the person's name, never a book title.
- Tell Luke if anyone he asks to add is not a Christian, or is widely regarded as outside orthodoxy.
- Follow the research rules at the top of `RESEARCH_LOG.md`: 2 sources where possible; mark inferred views; the most recent source wins when sources conflict; check the research queue (`added`) first; confirming a person from one source doesn't rule out their other sources.
- Researched people's views are fixed and have no conviction scores. Only survey users (Luke, Sarah, others) have conviction.

## Luke's own answers
Stored in `dw-saved` (the person with `"self": true`). Example: Atonement = Christus Victor & restoration, conviction 4, also partly holds Penal substitution. Change them only when he asks.
