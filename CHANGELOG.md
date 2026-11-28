# Decision Wheel: change log

Every commit gets a row here, with the people, topics and data it changed. Claude adds the entry with each change. The commit hash is filled in on the next update, once Luke has committed.

## Backups: where the data lives
- **Git history is the main backup.** Every commit stores a full copy of `index.html` and the `data/` files (topics, people, research, reading list, churches), including in `index.html` the `dw-saved` block (Luke's and survey users' answers, the admin check value and the research queue). Any earlier version can be restored in GitHub Desktop (History, then right-click the commit and choose "Revert changes in commit", or check out the file from that commit). GitHub (BlaqkFyre/decision-wheel) holds a second copy once pushed.
- **Not backed up until it reaches the repo:** answers or added people saved only in a browser (the phone, or a PC tab without "Link this file"). To back them up, use Export all on that device, then Import on the PC (or send the export to Claude), and commit.
- Old copies in Downloads (`decision_wheel*.html`) are out of date, so don't import from them.

## Commits

| Date (Sydney) | Commit | Title | People / topics / data changed |
|---|---|---|---|
| 2026-10-06 16:48 | `f7fc97e` | Add Decision Wheel App | First version in the repo (moved from Downloads), with the people and answers from before |
| 2026-10-06 17:19 | `f75aa6c` | Mobile Features and passphrase | Admin passphrase |
| 2026-10-06 17:30 | `0155468` | Update index.html | — |
| 2026-10-06 17:31 | `c16ddba` | Update index.html | — |
| 2026-10-06 17:36 | `ef712e5` | Update TODO.md | — |
| 2026-10-06 17:51 | `98867e7` | Dark Mode and View Bios | Bios tab |
| 2026-10-06 17:55 | `eb6b4dc` | Update index.html | — |
| 2026-10-06 18:02 | `3a8c4c4` | Add dark mode and topic pages | Topic pages |
| 2026-10-06 18:20 | `3973223` | Add Atonement topic, Phil Bray and hosted survey | Topic 18 Atonement; person added: Phil Bray; survey.html |
| 2026-10-07 10:32 | `538a09a` | Topic cards: gold-bordered positions, verses moved to the bottom | — |
| 2026-10-07 10:36 | `005599a` | Compare page: views first, people in a collapsible list | — |
| 2026-10-07 15:36 | `a076a62` | NET Bible verses with pop-ups, Read-all-in-STEP, gold-bordered pills | Verse links |
| 2026-10-07 16:04 | `1949119` | Tidy Comparative analysis page; grey/teal pill borders | — |
| 2026-10-07 16:24 | `0feebe6` | People-first compare page, pill pop-ups, 5-view atonement, George Athas | Atonement options: added Satisfaction and Governmental; Luke's Atonement answer; person added: George Athas |
| 2026-10-07 16:49 | `3c52120` | Add Oskar Skarsaune | Person added: Oskar Skarsaune |
| 2026-10-07 16:58 | `7116145` | Add a person: look up, confirm and queue for research | Research queue (`added`) |
| 2026-10-07 17:31 | `0d03bff` | Add a person: keep typed name, rename in queue, keep possible sources | — |
| 2026-10-07 17:33 | `d98d189` | Add Tokunboh Adeyemo | Person added: Tokunboh Adeyemo (from the research queue) |
| 2026-10-07 17:44 | `f1821f0` | Note idea: in-app auto-check of sources for added people | TODO only |
| 2026-10-08 14:46 | `8f7051d` | Add CLAUDE.md guide for continuing the project | Docs only |
| 2026-10-08 14:48 | `df39e20` | Add new-chat starter prompt to CLAUDE.md | Docs only |
| 2026-10-08 15:05 | `733a2e7` | Add a person: books become their author, no duplicate people | Queue: the "Africa Bible Commentary" entry folds into Tokunboh Adeyemo; duplicates merge |
| 2026-10-08 15:32 | `b2bb300` | Add Steve Gregg and seven voices from Why Hell?; add change log | People added: Steve Gregg, Augustine of Hippo, John Calvin, Irenaeus of Lyon, Origen, George MacDonald, Clark Pinnock, F.F. Bruce (43 people now). Reading list: Why Hell? added under Final judgment. New CHANGELOG.md. No answers or topics changed |
| 2026-10-08 16:50 | `8f8a1a8` | Churches tab, Labels rename, atonement checks (batch 1) | New Churches tab: 20 church families with branches, who here belongs (member / partial / left / multiple / background) and usual teaching. "Labels & churches" renamed "Labels". Atonement placed for 11 people (Darby, Hayford, Laurie, Chandler, Warren, Storms, Augustine, Gentry, DeYoung, Athas, Jeremiah). No answers changed |
| 2026-10-08 17:06 | `568c839` | Churches: clearer counts, more spacing, bio links to churches | Church cards: "Among people here" is grouped by topic, reads "Premil: 1 of 2" with an explanation, and its pop-ups list only that church's people. A bit more space in all cards. Bios get a "Churches & groups" row linking to church pages. No data changed |
| 2026-10-09 09:37 | `589664f` | Beliefs link to their topic page | Belief tags (bios, church cards, anywhere a view is shown) open that topic page and highlight the view: click on desktop, or tap and then "topic page →" on phones. No data changed |
| 2026-10-09 09:47 | `d4a87a1` | Flesh out thin profiles, round 1 | 16 new placements: David Jeremiah +7, Paul David Tripp +3, John Mark Comer +2, Oskar Skarsaune +4. No answers changed |
| 2026-10-09 18:43 | `b8e086a` | Reading list lean tags; topic view counts | Reading-list books tagged "⚖ Balanced", "Argues for: …" or "History / survey" (hover for the reason). Topic pages show "xx of 43 people have a recorded view". No data changed |
| 2026-10-09 19:05 | `c6e9d1f` | Centre pages, clearer book lines, Simple Topics view | Topics tab opens in a new Simple view (question, views with descriptions, a bar and count of how many hold each, ✓ for the selected person), with a switch to Full view; the choice is remembered per device, and links into a topic open Full view. Pages centred on wide screens. Reading list: book titles in bold, tags on their own line, simpler tags (For view / For: X / Balanced / Survey / Against view). "What About Those Who Have Never Heard?" tagged Balanced. No data changed |
| 2026-10-09 19:10 | `464fe44` | Add BookWorm and LampLight colour modes | Colour button now cycles Auto → Light → Dark → 📖 BookWorm (parchment, serif font) → 🕯 LampLight (dark leather and gold, modern font), remembered per device. The wheel is tinted to match. No data changed |
| 2026-10-12 17:59 | `402a043` | Move app data into separate data files | No data changed, only where it lives. index.html now holds the app code and the saved answers (`dw-saved`); the data moved, unchanged, into `data/topics.js` (TOPICS, TSHORT, AXES, TINFO, ORGS), `data/people.js` (PEOPLE, VER, LINKS, NEWV, BOOKS, INI, ERA_OF, BIO), `data/research.js` (ATONE, ATONE2, R4, ATHAS_SRC, GREGG_SRC, R3, RESEARCH), `data/reading.js` (READ, KOORONG, FREE, LEAN) and `data/churches.js` (CH_STATUS, CHURCHES). Offline support (sw.js) caches the data files and always fetches them fresh when online. index.html: 375 KB → 168 KB |
| 2026-10-12 18:06 | `0c27235` | Academic-source research, pairs 1–4 | New research layer `ACAD` in data/research.js (applied after RESEARCH). N.T. Wright: Reading Revelation → Preterist (new); Final judgment → Annihilation (new; his latest known words, earlier 2008 view noted). Darrell Bock: New creation → Renewal (new). J.I. Packer: Eternal security → Perseverance (new). Bruce, Pinnock, Athas, Skarsaune, Grudem: checked, nothing new placed. No answers changed |
| 2026-10-12 18:10 | `ddee2ec` | Plan: free live research from the site | TODO only: goal and steps for looking up authors live from the site with free sources (no paid AI) |
| 2026-10-16 13:09 | `54e834d` | Research queue: Tov, Finkelstein, Pfoh checked | Queue (`added` in index.html): Emanuel Tov, Israel Finkelstein and Emanuel Pfoh copied in from Luke's browser export, each with a note. None is known to be a Christian (Tov: Jewish background; Finkelstein: Israeli Jewish; Pfoh: no information). No views found on the 18 topics, so none placed on the wheel; kept as reference scholars. No answers or topics changed |
| 2026-10-16 13:33 | `bac8322` | Add Jerome and Thomas Aquinas; grouped person drop-downs | People added: Jerome (Millennium Amil, Antichrist Future individual, Final judgment Eternal, Baptism Infant) and Thomas Aquinas (Final judgment Eternal, New creation Renewal, Election Calvinist, Baptism Infant, Women Complementarian, Supper Real presence, Atonement Satisfaction), 45 people now. Augustine of Hippo: Antichrist → Future individual and New creation → Renewal (City of God 20). Churches: Jerome in Early church (Latin West, renamed from "Latin West (North Africa)") and Catholic; Aquinas in Catholic. Person drop-downs (Target person, wheel compare, wheel owner, grid editor, survey) now group people: Survey users (you first), Ancient (pre-1900), Modern history (1900–2005), Modern (2005+), Research queue; A–Z within each. No answers changed |
| 2026-10-16 17:36 | `74920c1` | Scholars & academics section | New data file `data/scholars.js` (SCHOLARS, SCHOLAR_AFF) for academics who don't take positions on the wheel's topics. Bios and Churches tabs get a switch: "People in the wheel" (default) / "Scholars & academics". Scholar bios: faith & affiliation, known for, speciality, key positions, changed over time, critics, works and sources (from the History Files 2 reading and the web). Emanuel Tov, Israel Finkelstein and Emanuel Pfoh moved from the research queue (marked removed in `added`) to Scholars: they no longer appear on the wheel, in comparisons, drop-downs or topic counts. A scholar later placed on 3+ topics can join PEOPLE with `scholar:true` (own drop-down group and "scholar" tag). sw.js caches the new file. No answers changed |
| 2026-10-16 17:41 | `c53fdb2` | Remove export file and preview screenshots | Removed `decision-wheel-answers 1610261.json` (its contents are already in index.html) and the `Claude outputs` preview screenshots from the repo. New `.gitignore` keeps both out in future. No data changed |
| 2026-10-16 17:52 | `cef736b` | Simple and Full views for Bios and Churches | Bios and Churches get the same Simple / Full switch as Topics (Simple is the default, remembered per device per tab). Simple Bios: a card per person with dates, eras, church, known for, a "beliefs recorded" bar and Full bio →. Simple Churches: a card per family with a one-line description, branches, who here belongs and Full page →. Scholars have Simple cards too (faith tag, known for). Links into a bio or church from elsewhere open the Full view. Also completes the removal of the export file and the Claude outputs screenshots if they weren't in the last commit. No data changed |
| 2026-10-16 18:06 | `b80984a` | Highlighted Target people picks, new picks, stacked era buttons | Target people buttons light up when everyone in that group is shown (several at once), show how many they add, list names on hover, and remove their people when a lit "+" button is clicked again. New picks: + 3 most different, + Same end-times family, + Same church family, + Survey users. Target era buttons show the era name on top with dates and count underneath, e.g. "Ancient / pre-1900 (8)". No data changed |
| 2026-11-28 20:00 | `c16c677` | Add Eitan Bar | People added: Eitan Bar (Messianic Jewish, b. 1984): Rapture Post-trib *(inf.)*, Revelation Preterist *(inf.)*, Israel Progressive *(inf.)*, Antichrist Historical *(inf.)*, Final judgment Universalism (restorative hell), Election Arminian *(inf.)*, Atonement Victory & restoration. Added to Messianic Jewish family (left). Data files ?v=20261128a. No answers or queue changed |
| 2026-11-28 | (next) | Fix Full bio view for Eitan Bar | Bios Full view stopped with an error because Eitan Bar's "Critics say" was plain text instead of a list. Data fixed, and the bio code now accepts either form. Data files ?v=20261128b. No answers changed |

## People and topic changes in detail (from 8 Oct 2026)

### 2026-11-28: Add Eitan Bar
- **Eitan Bar**: Rapture Post-trib *(inf.)*; Revelation Preterist *(inf.)*; Israel & the Church Progressive *(inf.)*; Antichrist Historical *(inf.)*; Final judgment Universalism (he calls hell purifying and restorative, not a self-label); Election Arminian *(inf.)*; Atonement Victory & restoration. Millennium not found. Church: Messianic Jewish, status left (ONE FOR ISRAEL co-founder, left 2022).

### 2026-10-08: Add Steve Gregg and seven voices from Why Hell?
Inferred placements are marked *(inf.)*. All sources are listed in RESEARCH_LOG.md.
- **Steve Gregg**: Millennium Amillennial; Rapture Post-trib *(inf.)*; Revelation Preterist; Daniel's 70th Fulfilled; Election Arminian *(inf.)*; Gifts Continuationist. Final judgment not placed: he says he is still deciding between conditionalism and restoration.
- **Augustine of Hippo**: Millennium Amillennial; Judgment Eternal; After death Conscious; Election Calvinist; Baptism Infant; Security Perseverance.
- **John Calvin**: Millennium Amillennial; Israel One people; Judgment Eternal; After death Conscious; Election Calvinist; Gifts Cessationist *(inf.)*; Baptism Infant; Security Perseverance; Supper Spiritual presence; Atonement Penal substitution.
- **Irenaeus of Lyon**: Millennium Premillennial; Revelation Futurist *(inf.)*; Daniel's 70th Still future; Antichrist Future individual; New creation Renewal; Baptism Infant *(inf.)*; Supper Real presence; Atonement Christus Victor & restoration.
- **Origen**: Revelation Idealist *(inf.)*; Judgment Universal reconciliation; Election Arminian *(inf.)*; Baptism Infant; Atonement Christus Victor & restoration.
- **George MacDonald**: Judgment Universal reconciliation; Baptism Infant *(inf.)*; Atonement Christus Victor & restoration.
- **Clark Pinnock**: Judgment Annihilationism; Election Arminian; Gifts Continuationist; Baptism Believer's *(inf.)*; Missions Inclusivism.
- **F.F. Bruce**: Baptism Believer's *(inf.)*; Women Egalitarian; Supper Memorial *(inf.)*. Final judgment not placed ("neither a traditionalist nor a conditionalist").

### 2026-10-08: Churches tab and atonement checks (batch 1)
- **Atonement placed** (*inf.* = inferred from their church's statement): J.N. Darby Penal substitution; Jack Hayford Penal substitution *(inf., Foursquare)*; Greg Laurie Penal substitution *(inf., Harvest)*; Matt Chandler Penal substitution; Rick Warren Penal substitution; Sam Storms Penal substitution; Augustine of Hippo Christus Victor & restoration; Kenneth Gentry Penal substitution *(inf., WCF)*; Kevin DeYoung Penal substitution *(inf., WCF)*; George Athas Penal substitution *(inf., Article 31 / Sydney)*; David Jeremiah Penal substitution *(inf., BF&M)*.
- **Checked, not placed yet (more research to do):** Chuck Smith, Amir Tsarfati, C.S. Lewis, John Lennox, Rebecca McLaughlin, Jonathan Cahn, John Mark Comer, Paul David Tripp, Dane Ortlund, Oskar Skarsaune, Tokunboh Adeyemo, Steve Gregg, Clark Pinnock, F.F. Bruce. RESEARCH_LOG.md has the reasons.
- **Church families added:** Roman Catholic, Eastern Orthodox, Early church, Lutheran, Anglican, Presbyterian & Reformed, Congregationalist, Baptist, Brethren, Methodist/Wesleyan/Holiness, Pentecostal, Charismatic & Third Wave, Calvary Chapel, Bible churches & dispensational, Messianic Jewish, Non-denominational, Anabaptist, Restorationist & Adventist, Mainline Protestant, Networks & ministries.
- **Status notes (sourced):** Laurie in more than one (Harvest joined the SBC in 2017; Calvary Chapel roots). Warren left (Saddleback disfellowshipped by the SBC, 2023). Packer left the Anglican Church of Canada (2008), then ACNA. Sproul in more than one (ordained PCA 1975–2017; St Andrew's Chapel joined the PCA only in 2023 and voted to leave in 2025). Gregg left Calvary Chapel. MacArthur in more than one (Bible church and non-denominational).

### 2026-10-09: Flesh out thin profiles, round 1
- **David Jeremiah**: Daniel's 70th Still future *(inf.)*; Antichrist Future individual; Judgment Eternal *(inf., BF&M)*; Baptism Believer's *(inf.)*; Security OSAS *(inf.)*; Women Complementarian *(inf.)*; Supper Memorial *(inf.)*.
- **Paul David Tripp**: Judgment Eternal; Security Perseverance; Atonement Penal substitution *(inf.)*.
- **John Mark Comer**: New creation Renewal; Atonement Christus Victor & restoration *(inf.)*.
- **Oskar Skarsaune** (all inferred from his Lutheran setting): Millennium Amillennial; Judgment Eternal; Security Conditional; Atonement Penal substitution.
- Searched, nothing placeable yet: Cahn, McLaughlin, Lennox, Begg, Ortlund, Bray, Adeyemo, Athas (see RESEARCH_LOG.md).
