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
| 2026-11-28 20:08 | `a3f931c` | Fix Full bio view for Eitan Bar | Bios Full view stopped with an error because Eitan Bar's "Critics say" was plain text instead of a list. Data fixed, and the bio code now accepts either form. Data files ?v=20261128b. No answers changed |
| 2026-11-29 22:02 | `bd98f16` | Add David Guzik from the research queue | People added: David Guzik (Calvary Chapel; Enduring Word): Millennium Premil, Rapture Pre-trib, Revelation Futurist *(inf.)*, Israel Distinct, Daniel's 70th Still future, Antichrist Future individual, Gifts Continuationist, Baptism Believer's, Women Complementarian, Atonement Penal substitution. Added to Calvary Chapel family (member). Queue: David Guzik (added on Luke's phone) marked researched. Sarah's newer answers from the phone copy kept (Daniel's 70th Still future; also partly holds Penal substitution). Data files ?v=20261129a |
| 2026-12-26 17:35 | `8dc0644` | Add Ben's survey answers | Survey user added: Ben (Baptist / Christian Missionary Alliance), 17 of 18 topics answered (Rapture timing left blank), from an emailed survey code. Saved in `dw-saved` in index.html. No other answers, queue entries or data files changed |
| 2026-12-26 | `f724335` | Show visitors once on their own device | Once a visitor's emailed answers are published, their own device shows one editable entry (e.g. "Ben") instead of "Ben" and "Ben (you)". Matched by name plus the same answers or church, then remembered; a different person with the same name stays separate. Everyone else sees the published entry. No answers or data changed |
| 2026-12-26 | `97e336e` | Add push rule for Claude cloud sessions | CLAUDE.md only: Claude pushes or merges only when Luke says so, one approval per change. No data changed |
| 2026-12-26 | `6f530ad` | Add John Gill | Person added: John Gill (1697–1771, Particular Baptist, London), pre-1900 voice: 17 of 18 topics placed (Rapture and Lord's Supper *(inf.)*; Reading Revelation left open, as he was historicist). Added to Baptist family, Reformed Baptists (1689) branch (member). Free full-text links for his Exposition and Body of Divinity. Data files ?v=20261226a. No answers or queue changed |
| 2026-12-26 | `de3d805` | Add Historicist option to Reading Revelation | Fourth option added last, so every saved answer and survey code keeps its meaning. Added to the app and survey, with verses for and against, who holds it, a controversy note, a comparison-axis value and two free books. Wheel caption now says "two to five possible outcomes", and unchosen dots no longer sit on the chosen spoke when a topic has three of them. Placed: John Gill (was open) and John Calvin *(inf.)*; Calvin also placed on The Antichrist (Historical). Seventh-day Adventists tagged. Data files ?v=20261226b. No answers or queue changed |
| 2026-12-26 | `7f175dc` | Add Arnold Fruchtenbaum | Person added: Arnold Fruchtenbaum (b. 1943, founder of Ariel Ministries): 17 of 18 topics placed, mostly from his own books, studies and Ariel's doctrinal statement (Spiritual gifts *(inf.)*; Creation left open, as no option fits). Added to Messianic Jewish (partial) and Dallas Theological Seminary (background). Link to Ariel's free studies. Data files ?v=20261226c. No answers or queue changed |
| 2026-12-26 | `692d862` | Add Wm's survey answers | Survey user added: Wm (church given as "Christian"), 15 of 18 topics answered (Election, Baptism and Eternal security left blank), from a survey code. Saved in `dw-saved` in index.html. No other answers, queue entries or data files changed |
| 2026-12-27 | `dff99d4` | Add Chuck Missler | Person added: Chuck Missler (1934–2018, founder of Koinonia House): 13 of 18 topics placed, mostly from his own articles, notes and talks (After death and Baptism *(inf.)*). New creation, Election, Missions, Creation and Lord's Supper left open. Added to Calvary Chapel (partial). Data files ?v=20261227a. No answers or queue changed |
| 2026-12-27 | `d3d8194` | Survey: privacy notice and consent | No people, topics or answers changed. survey.html and the app's "Send my answers" panel now say answers may be made public and need a consent tick; the app warns Luke about responses without one |
| 2026-12-27 | `794b0b4` | Explain blank topics and source the unsourced placements | No one's option changed. Every blank for a researched person now says No single view (18), Not applicable (6) or Not found yet (429). Sources and quotes added to the 33 placements that had none: Chuck Smith, John MacArthur, John Walvoord, John Piper, Jack Hayford, N.T. Wright, R.C. Sproul, Tim Keller, Sam Storms, Matt Chandler. Data files ?v=20261227b. No answers or queue changed |
| 2026-12-27 | `9fea895` | Admin changelog in the app | Survey → Admin → Changelog lists every update, newest first, with details. Only shown in admin mode. It reads this file, so there is one copy to keep. No people, topics or answers changed |
| 2026-12-27 | `bd7cd28` | Fill blanks for authors with free writing | Stage 3 of the blanks plan: 30 new placements for 8 people, each with a quote and link (6 inferred): Storms (9), DeYoung (8), Guzik (5), Chuck Smith (3), Walvoord (2), MacArthur, Sproul and Grudem (1 each). 15 of their topics stay blank, each with a reason. Data files ?v=20261227c. No earlier placement changed |
| 2026-12-28 | `bf01a3c` | Add Charles Stanley and Chuck Swindoll | People added: Charles Stanley (1932–2023, First Baptist Atlanta, In Touch): 14 of 18 topics placed, 4 inferred. Chuck Swindoll (b. 1934, Insight for Living, Stonebriar): 15 of 18 placed, 4 inferred. Added to the Southern Baptist, Dallas Seminary and non-denominational church lists. Data files ?v=20261228a. No one else, no answers and no queue changed |
| 2026-12-28 | `6dbbac2` | Fill blanks for the historic voices | Stage 4 of the blanks plan: 35 new placements for 7 people, each with a quote and link (8 inferred): Origen (7), Irenaeus (6), Aquinas (6), Calvin (5), Jerome (5), Augustine (3), Darby (3). Their other topics stay blank, 13 of them with a new reason. Data files ?v=20261228b. No earlier placement changed |
| 2026-12-28 | `0273dcd` | Use period wording for writers before the Reformation | Election now reads "God's choice first" (was Calvinist) for Augustine and Aquinas, and "Free will" (was Arminian) for Irenaeus, Origen and Jerome. Same option underneath, so no placement, match, answer or survey code changed. Data files ?v=20261228c |
| 2026-12-28 | `34d0624` | Fill blanks for the thinnest profiles | Stage 5 of the blanks plan: 32 new placements for 7 people, each with a quote and link (7 inferred): Begg (11), Ortlund (6), McLaughlin (5), Cahn (4), Adeyemo (3), Lennox (2), Comer (1). Nothing clear was found for Phil Bray. Their other 92 blanks now say why. Data files ?v=20261228d. No earlier placement changed |
| 2026-12-28 | `b2aba0f` | Fill blanks for everyone else | Stage 6 of the blanks plan: 45 new placements for 13 people, each with a quote and link (20 inferred): Gregg (9), Stott (6), Jeremiah (4), MacDonald, Bruce, Pinnock, Tripp, Bar and Athas (3 each), Packer, Gentry, Chandler and Skarsaune (2 each). Nothing clear was found for Lewis, Warren, Tsarfati or Bock. The 137 topics still blank all have a reason. Data files ?v=20261228e. No earlier placement changed |
| 2026-12-28 | `7cb25d1` | Add a Gap / other option to Creation | New fourth Creation option in the app and survey, for six literal days after an earlier gap or world. Added last, so saved answers and old survey codes keep their meaning. Five people who had no fitting option are now placed: Darby, Fruchtenbaum, Missler, Chuck Smith *(inferred)* and Chandler *(inferred)*. Verses, who holds it, a debate note and a free book added. Data files ?v=20261228f. No earlier placement or saved answer changed |
| 2026-12-28 | `ed8f303` | Add a new layout and settings menu, off by default | New Settings panel (the slider button beside the colour button) with a New layout switch, colour modes and, on Luke's signed-in devices, the changelog and admin tools. The new layout has four sections (Wheel, Compare, Topics, People), a bottom bar on phones and one menu for everything else. It's off for everyone until switched on, and each device remembers its choice. Signed-in devices also ask the browser not to clear the sign-in. No people, topics or answers changed |
| 2026-12-28 | `bde0daa` | Add 14 colour themes based on Lexie and Unmuddle | New themes to pick in Settings, in either layout. Book styles from Lexie: Paper, Scroll, Green leather, Book cloth, Modern, High contrast. Colour styles from Unmuddle: Bubblegum, ArcticSpring, Sunflower Field, Olive Grove, Periscope, Midnight Gold, Club Room, Pine Terminal. The wheels and charts use the theme's colours too. The five existing modes are unchanged, except that initials on yellow, green and pink circles are now readable in the dark ones. No people, topics or answers changed |
| 2026-12-28 | `9ac790d` | Add a wheel you can read on a phone to the new layout | In the New layout only. Short topic names in readable text around the wheel; tap one to see its question, the view held and the other options in a card, with previous and next buttons. Thicker lines mean more sure and rings show views also partly held. Answers can be changed in the card by whoever could already change them. The original animated wheel is one tap away under Key and options, and is still what everyone sees by default. No people, topics or answers changed |
| 2026-12-28 | `8457bf5` | Make the lines on the new wheel thinner | The lines out to each chosen view are about half as thick, and the dots slightly smaller. More sure is still a little thicker, and the card gives the number. New layout only |
| 2026-12-28 | `94a0ad0` | Add a simpler Compare to the new layout | In the New layout, Compare now opens with two people side by side: how many topics they agree on, buttons for All, Agree, Differ and No view, and one line per topic. Tap a topic for each person's view, notes and number of sources. The wheel compare, heat map and other views are under More views. The classic layout is unchanged. No people, topics or answers changed |
| 2026-12-28 | `f9d50f1` | Add sorting to Topics and People, with a count ring | A Sort by list on both pages. Topics: most or fewest people recorded, A to Z, most agreed on, most divided. People: most or fewest topics recorded, A to Z, most like the chosen person, church family, end-times view, earliest born. The usual order stays until someone picks another, and each device remembers it. Collapsed rows and simple cards show a ring with the number or % inside. Both layouts. No people, topics or answers changed |
| 2026-12-28 | `46504ee` | Add a graph of how common each view is | Topics has a Graph button beside Simple and Full view. It shows all the views as bars, most common first, least common first or grouped by topic: the share of people with a recorded view on that topic who hold it, with the count. Tap or hover to see who. Both layouts. No people, topics or answers changed |
| 2026-12-28 | `de741a0` | Add a new logo and tab icon | A wheel of choices with one picked out in gold. It's the browser tab icon, the home screen icon and the logo in the New layout, where it follows the chosen colour theme |
| 2026-12-28 | `c936466` | Move Piper to Gap / other and add a note on Adeyemo | Piper moves from Old earth to Gap / other on Creation, marked inferred, from his own words. Adeyemo stays Exclusivist on Missions, with a note about his remark on those who never hear |
| 2026-12-28 | `caacf5c` | Make the new layout easier to use | New layout only. Search for people, topics, views and churches, using everyday words. A short welcome for first-time visitors. Menu items say what they do, and colour styles are tucked under More styles. Topics and People open with one compact tool bar and a Find a person box. Anyone's wheel can be shown, not only survey users'. A Compare button on each person. Bigger buttons. The Back button steps back through pages instead of leaving the app. No people, topics or answers changed |
| 2026-12-28 | `1898188` | Give each person and topic a page | New layout only. A page for every person: all 18 topics, each opening to the view, the evidence and its own source links. A page for every topic: how people divide, who holds each view by name, verses for and against, and debates. Each page has its own web address to share. These replace the long Full lists there; the original layout keeps them. No people, topics or answers changed |
| 2026-12-28 | `bf63ec8` | Better sources for four Rapture placements | Keller, Wright, Sproul and Packer now rest on their own books and sermons. Keller was blank and is now Post-tribulation (one return). Packer is no longer marked inferred. Wright and Sproul keep their placement with stronger quotes. Data files ?v=20261228h |
| 2026-12-28 | `f18a157` | Source links for the other Rapture placements | Twelve placements that showed only a source count now link to the source itself, each reopened and checked. Bock, Chuck Smith, Storms, Jeremiah and Gregg have better quotes. Gregg and Bar are no longer marked inferred. Nobody's placement changed. Data files ?v=20261228i |
| 2026-12-28 | `652bb51` | Source links for the Millennium placements | Sixteen placements that showed only a source count now link to the source itself, each reopened and checked, with better quotes. Every Millennium placement now has a link. Swindoll's Rapture view is now in his own published words. Nobody's placement changed. Data files ?v=20261228j |
| 2026-12-28 | `7376f39` | Source links for the Atonement placements | Twenty placements that showed only a source count now link to the source itself, each checked, with quotes in place of book titles. Every Atonement placement now has a link. Nobody's placement changed; MacDonald's is now marked inferred. Data files ?v=20261228k |
| 2026-12-28 | `46b6a27` | Clearer topic descriptions, checked against sources | Eleven option descriptions reworded in the app and the survey, each checked against a source, plus two dates on the topic pages (Calvin's Psychopannychia; Church of England women bishops). Nobody's placement or answer changed. Data files ?v=20261228l |
| 2026-12-28 | `b5328b5` | Stronger sources for the Molinist description | Research notes only. The Molinist wording was checked against CCEL (Molina's biography, Hodge, Berkhof) and stays as it is. Nothing in the app's data changed |
| 2026-12-28 | `685df35` | Add William Lane Craig and Kenneth Keathley | New people: William Lane Craig (12 topics) and Kenneth Keathley (3 topics), the first researched Molinists. Nobody else changed. Data files now `?v=20261228m` |
| 2026-12-28 | `6e08be4` | Source links for Baptism, and a heresy marker | All 42 researched Baptism placements now have their own links (20 added); no placements changed. "Linked to heresy" marker on William Lane Craig and Origen, with Craig's own reply added. Data files now `?v=20261228n` |
| 2026-12-29 | `607275a` | Source links for Women in ministry | All 32 researched placements on this topic now have their own links (16 added); no placements changed. Replaced a dead link for C.S. Lewis. Data files now `?v=20261229a` |
| 2026-12-29 | `d0137dc` | Leave McLaughlin blank on Women in ministry | Her article is about marriage, not church office. Data files now `?v=20261229b` |
| 2026-12-29 | `2cba135` | Source links for Election | All 39 researched placements on this topic now have their own links (14 added); no placements changed. Chuck Smith is now marked inferred. Data files now `?v=20261229c` |
| 2026-12-29 | `7727914` | Source links for Revelation | Links and rechecked notes for 14 people; no placements changed. Data version `20261229d`. |
| 2026-12-29 | `7c5fbcd` | Source links for Final judgment | Links and rechecked notes for 14 people; no placements changed. Data version `20261229e`. |
| 2026-12-29 | `609737e` | Source links for Israel | Links and rechecked notes for 13 people; no placements changed. Data version `20261229f`. |
| 2026-12-29 | `1a007fe` | Source links for Gifts | Links and rechecked notes for 11 people; no placements changed. Data version `20261229g`. |
| 2026-12-29 | `82b14df` | Source links for Daniel | Links and rechecked notes for 10 people; no placements changed. Data version `20261229h`. |
| 2026-12-29 | `4d52534` | Source links for Antichrist | Links and rechecked notes for 10 people; no placements changed. Data version `20261229i`. |
| 2026-12-29 | `989e263` | Source links for Security | Links and rechecked notes for 10 people; no placements changed. Data version `20261229j`. |
| 2026-12-29 | `cc05a70` | Source links for Lord's Supper | Links and rechecked notes for 9 people; no placements changed. Data version `20261229k`. |
| 2026-12-29 | `4ad70d3` | Source links for After death | Links and rechecked notes for 7 people; no placements changed. Data version `20261229l`. |
| 2026-12-29 | `873314e` | Source links for New creation | Links and rechecked notes for 6 people; no placements changed. Data version `20261229m`. |
| 2026-12-29 | `97ff134` | Source links for Missions | Links and rechecked notes for 6 people; no placements changed. Data version `20261229n`. |
| 2026-12-29 | `60ade5e` | Source links for Creation | Links and rechecked notes for 3 people; no placements changed. Data version `20261229o`. |
| 2026-12-29 | `de9a348` | Two people to No single view, four left blank | Chuck Smith on Election and Pinnock on Baptism now show "No single view". Four church-only guesses removed. "No single view" entries can now show source links. Data version `20261229p`. |
| 2026-12-29 | `a3c299d` | Topic page debates checked and linked | All 64 debate notes reworded where needed, checked and given source links. Church and group lists corrected. Data version `20261229q`. |
| 2026-12-29 | `616e5e9` | Seven church-only guesses left blank | Seven placements that rested only on church background are now "Not found yet". Data version `20261229r`. |
| 2026-12-29 | `483ed9b` | Keller on Baptism and the Supper left blank | Both rested only on his church (PCA). Data version `20261229s`. |
| 2026-12-29 | `5aa8238` | Topic verse lists checked against sources | 46 verse entries with no support for that view removed, 30 sourced ones added; topic intros checked, no change needed. Data version `20261229t`. |
| 2026-12-29 | `7410f2e` | New person form with an automatic quote check | New page (newperson.html) for adding someone with exact quotes and links; a free GitHub check opens each link, confirms the words are there, and builds the app's data. The app also reads people added this way. No one added yet |
| 2026-12-29 | `185ef60` | Eight more placements for historic people | Placed: Darby (Missions), Augustine and Origen (Women), Jerome (Gifts, Creation), Aquinas (Revelation, Israel), MacDonald (Supper). All but Darby's are inferred |
| 2026-12-29 | `3d429a2` | Add a person from just a name | Type a name, pick the right person from the matches, and dates, church, schools and books are filled in, in both Add a person and the New person form |
| 2026-12-29 | `26014f5` | Wikipedia is only a cross-check, and three sources strengthened | New people need a page of their own that the check opens, Wikipedia's facts are only suggestions, and Keathley, MacDonald and Chandler now rest on better sources |
| 2026-12-29 | `a0919a2` | Mark L. Strauss added with the form | First person added through the New person form: Women in ministry and Atonement, both in his own words |
| 2026-12-29 | `5d8315a` | Mark L. Strauss researched, and ideas for the form | Mark L. Strauss: After death and New creation added, Final judgment and Election marked "no single view", Atonement better sourced |
| 2026-12-29 | `06b440c` | New person form: where to look, shared sources and adding more views | No people or views changed |
| 2026-12-29 | `6b44537` | New person form: searched but not found, a second page and same-name warnings | Mark L. Strauss: notes on where the 12 blank topics were searched, and Bethel's staff page added |
| 2026-12-30 | `cd15c5a` | Five people added: Pawson, Carson, Bird, Keener and Beale | People added: David Pawson, D. A. Carson, Michael F. Bird, Craig S. Keener, G. K. Beale. TODO: ideas for the form from trying it on all five |
| 2026-12-30 | `01526ee` | Mark sources GitHub can't open as seen | Michael F. Bird, Craig S. Keener, G. K. Beale: 15 sources marked as seen. No views changed |
| 2026-12-30 | `3391ff7` | New person form: a better first look-up | The ten ideas from trying the form on five people. No views changed |
| 2026-12-30 | `17b754c` | Tidy the to-do list | TODO.md only: open items at the top, repeats joined, finished items under Done |
| 2026-12-30 | `a505376` | Fill gaps: Cahn, Lennox and Comer | Cahn: Final judgment, Election, Baptism, Missions. Lennox: Millennium, Reading Revelation, After death. Comer: Election. Better sources for four views |
| 2026-12-30 | `3d3787c` | Fill gaps: Bruce, Athas and Adeyemo | Seven views added from the people's own words or trusted sources. F.F. Bruce: Eternal security, Spiritual gifts, Baptism, Lord's Supper. George Athas: Lord's Supper, New creation. Tokunboh Adeyemo: Spiritual gifts. Nothing new could be placed for Oskar Skarsaune, but two of his views got a newer source. |
| 2026-12-30 | `40e43fc` | Fill gaps: Keener, Lewis and Keathley | Nine views added from the people's own words. Craig Keener: Creation, New creation, Atonement. C.S. Lewis: Eternal security, New creation, Spiritual gifts, Israel & the Church. Ken Keathley: After death, Atonement. Five more topics are now marked No single view, because the person says so. |
| 2026-12-30 | 52baf64 | Fill gaps: Bird, Ortlund, Tsarfati, Warren and Keller | Thirteen views added from the people's own words. Michael Bird: gifts, security, missions and after death. Dane Ortlund: millennium (inferred), gifts and Israel (inferred). Amir Tsarfati: Daniel's 70th week, after death and new creation. Rick Warren: security and the Lord's Supper (inferred). Tim Keller: the Lord's Supper. Data `?v=20261230f`. |
| 2026-12-30 | b5a746c | Fill gaps: Gregg, Hayford, Walvoord, Stanley and Carson | Ten new views from the people's own words. Steve Gregg: missions. Jack Hayford: rapture, Israel, Daniel's 70th week, the Antichrist and new creation. John Walvoord: missions and women. Charles Stanley: gifts. D.A. Carson: baptism. No single view: Gregg (atonement), Hayford (Revelation), Carson (Lord's Supper). Clearer premillennial description. Data files now use `?v=20261230g`. |
| 2026-12-30 | 1ca25da | Check every older quote and add missing links | No placements changed. 43 notes on topics with no option now link to their source, across 21 people. George Athas (creation) corrected: he recommends one book, not two. Data files now use `?v=20261230h`. |
| 2026-12-30 | b84b485 | Fill gaps: Keller, Wright, Keener, Packer and others | Seven new views. Missions: Tim Keller and Craig Keener. Spiritual gifts: N.T. Wright. Inferred: J.I. Packer and Kenneth Gentry (Lord's Supper), Chuck Missler (new creation), David Jeremiah (creation). No single view: Keller (gifts). F.F. Bruce's note on hell now has its source. Data files now use `?v=20261230i`. |
| 2026-12-30 | 9649316 | Fill gaps: Tripp, Comer, Craig and Swindoll | Four new views: Paul Tripp (women in ministry), John Mark Comer (hell, as described by an interviewer) and, inferred, William Lane Craig (new creation) and Chuck Swindoll (creation). Data files now use `?v=20261230j`. |
| 2026-12-30 | 45c6119 | Fill gaps: Eitan Bar and Keller | Eitan Bar on eternal security (Once saved, always saved) and baptism (No single view). Tim Keller on after death (inferred). Data files now use `?v=20261230k`. |
| 2026-12-30 | `7eb19db` | Better sources: Sproul on gifts, Wright on the unreached | R.C. Sproul's view on spiritual gifts now rests on his own answer, so it is no longer inferred. New view: N.T. Wright on those who never hear the gospel (Hopeful agnosticism). Data files now use `?v=20261230l`. |
| 2026-12-30 | (next) | Accuracy pass on the 47 views without a quote | All 47 checked: 41 now rest on a quote with a link, and 6 are left blank. Four extra church-only views also got better sources. Data version `20261230m`. |

## People and topic changes in detail (from 8 Oct 2026)

### 2026-12-30: Accuracy pass on the 47 views without a quote
Every placed view now has a quote and a link, and every new quote was checked against its page.
- **Left blank (6)**: these rested only on a church or college, and nothing in the person's own words was found. Lewis and Tripp on Baptism, Dane Ortlund on Women in ministry, and Skarsaune on the Millennium, Eternal security and Atonement.
- **Own words found (6 of the 12)**: DeYoung on After death and the Supper, Packer on Baptism, Tripp on Election, and Dane Ortlund on Election and Baptism. Tripp's and Ortlund's are still marked inferred.
- **Quotes added (the other 35)**: Darby (6), Grudem (4), Gentry (4), Laurie (4), Piper (2), Wright (2), Sproul (2), Jeremiah (2), Jerome (2), and Bock, Hayford, Stott, Chandler, Comer, Phil Bray and Aquinas (1 each). No placement changed.
- **Corrected**: Darby on the Antichrist. He doubted that the Antichrist would be head of a revived Roman empire, and suspected a religious power in Palestine.
- **Now marked inferred**: Hayford on the Millennium and Wright on Revelation. No plain label of their own was found.
- **No longer marked inferred**: Jeremiah and Laurie on Daniel's 70th week. Both teach it directly.
- **Also improved (4)**: Jeremiah on Final judgment and Eternal security, DeYoung on Atonement, and Laurie on Election now use their own teaching or ministry pages instead of a church statement or Wikipedia.
- Views still to find among the 58 researched people: 280, up from 274, because of the six left blank.

### 2026-12-30: Better sources: Sproul on gifts, Wright on the unreached
One stronger source and one new view. Each quote was checked against its linked page.
- **R.C. Sproul**: Spiritual gifts stays Cessationist but is no longer marked inferred. He says miracles in the narrow sense "stopped at the end of the Apostolic age".
- **N.T. Wright**: Missions: Hopeful agnosticism, from his podcast answer reported in April 2026.
- Views still to find among the 58 researched people: 274, down from 275.

### 2026-12-30: Fill gaps: Eitan Bar and Keller
Two new views and one more marked No single view. Each quote was checked against its linked page.
- **Eitan Bar**: Eternal security: Once saved, always saved, in his own words. Baptism: No single view.
- **Tim Keller**: After death: Conscious with Christ *(inferred)*, from his book On Death.
- Views still to find among the 58 researched people: 275, down from 278.

### 2026-12-30: Fill gaps: Tripp, Comer, Craig and Swindoll
Four new views. Each quote was checked against its linked page.
- **Paul David Tripp**: Women in ministry: Complementarian, in his own words (Crossway, 2023).
- **John Mark Comer**: Final judgment: Annihilationism. This is the Premier interviewer's description, not a quote from Comer, and the note says so.
- **William Lane Craig**: New creation: Renewal *(inferred)*. The note also gives the line that points the other way.
- **Chuck Swindoll**: Creation: Young-earth *(inferred)*, from his ministry's summary of a sermon on the six days.
- Views still to find among the 58 researched people: 278, down from 282.

### 2026-12-30: Fill gaps: Keller, Wright, Keener, Packer and others
Seven new views. Each quote was checked against its linked page.
- **Tim Keller**: Missions: Exclusivism, from his own 2011 correction of an earlier interview. Spiritual gifts is now No single view.
- **Craig S. Keener**: Missions: Exclusivism, from his article on Revelation 2.
- **N.T. Wright**: Spiritual gifts: Continuationist. He writes that he prays in tongues in private.
- **J.I. Packer** and **Kenneth Gentry**: Lord's Supper: Spiritual presence *(inferred)*.
- **Chuck Missler**: New creation: Annihilation & re-creation *(inferred)*.
- **David Jeremiah**: Creation: Young-earth *(inferred)*, from "in the space of six days". He gives no age there.
- **F.F. Bruce** (hell) and **Alistair Begg** (creation): clearer notes with links, no option chosen.
- Views still to find among the 58 researched people: 282, down from 290.

### 2026-12-30: Check every older quote and add missing links
A script compared every quoted phrase in the research notes with its linked page. No placement changed.
- **Links added**: 43 notes under "Topics with no option" quoted or described something without a link. They now link to it. People: Walvoord, Packer, Craig, Lewis, Guzik, Augustine, Irenaeus, Origen, Jerome, Aquinas, Tripp, Pinnock, Begg, DeYoung, Darby, McLaughlin, Stott, Warren, Tsarfati, Bar and Athas.
- **Corrected**: George Athas on creation. The page recommends one book (Mark Harris's *The Nature of Creation*), not two.
- **What couldn't be checked by script**: books on the Internet Archive and Faded Page (the link opens the book, not the page), F.F. Bruce's 1987 scans (garbled text), and sites that refuse automated visits.

### 2026-12-30: Fill gaps: Gregg, Hayford, Walvoord, Stanley and Carson
Ten new views. Each quote was checked against its linked page.
- **Jack Hayford**, from his own study guides (1991 to 2010): Rapture: Mid-trib / Pre-wrath (it was No single view); New creation: Annihilation & re-creation; The Antichrist: Future individual *(inferred)*; Israel & the Church: Distinct *(inferred)*. Daniel's 70th week: Fulfilled in Christ, from his ministry's summary of a 1982 message. Reading Revelation is now No single view.
- **John Walvoord**: Missions: Exclusivism; Women in ministry: Complementarian *(inferred)*.
- **Steve Gregg**, from his 2026 radio programmes: Missions: Inclusivism. Atonement is now No single view: he accepts penal substitution but won't choose one view. His note on hell now uses his exact words, with links.
- **Charles Stanley**: Spiritual gifts: Open but cautious *(inferred)*.
- **D.A. Carson**: Baptism: Believer's. The Lord's Supper is No single view. Millennium has a second kind of source: his own answer on why he is premillennial.
- **George MacDonald**: Atonement stays at Victory & restoration *(inferred)*, with a second quote.
- **Millennium topic**: the premillennial description no longer says the 1,000 years must be literal. Douglas Moo and David Chapman, both premillennial, say the number may be symbolic. The survey has the same wording.
- Views still to find among the 58 researched people: 290, down from 302.

### 2026-12-30: Fill gaps: Bird, Ortlund, Tsarfati, Warren and Keller
Thirteen new views. Each quote was checked against its linked page.
- **Michael F. Bird**, from his old blog: Spiritual gifts: Open but cautious; Eternal security: Perseverance; Missions: Exclusivism; After death: Conscious with Christ. Final judgment and Creation are now No single view.
- **Dane Ortlund**, from his old blog: Spiritual gifts: Continuationist; Millennium: Amillennial *(inferred)*; Israel & the Church: One people *(inferred)*. These are from 2007 to 2012, and nothing newer was found.
- **Amir Tsarfati**, from his ministry's transcripts: Daniel's 70th week: Still future; After death: Conscious with Christ; New creation: Annihilation & re-creation. Election is now No single view.
- **Rick Warren**: Eternal security: Once saved, always saved; Lord's Supper: Memorial *(inferred)*.
- **Tim Keller**: Lord's Supper: Spiritual presence, from his own paper.
- **George MacDonald**, **Clark Pinnock**, **Paul Tripp** and **G. K. Beale**: no new views.
- Views still to find among the 58 researched people: 302, down from 318.

### 2026-12-30: Fill gaps: Keener, Lewis and Keathley
Nine new views. Each quote was checked against its linked page or book.
- **Craig S. Keener**, from transcripts of his Acts and Romans lectures: Creation: Old-earth creation (it was No single view); New creation: Renewal; Atonement: Penal substitution. Israel & the Church, Election and Final judgment are now No single view. Spiritual gifts has a second source.
- **C.S. Lewis**, from his books: Eternal security: Conditional; New creation: Renewal; Spiritual gifts: Open but cautious *(inferred)*; Israel & the Church: One people *(inferred)*. The Lord's Supper is No single view.
- **Ken Keathley**: After death: Conscious with Christ; Atonement: Penal substitution *(inferred)*. Millennium is No single view: he weighs all three and picks none.
- **Mark L. Strauss** and **Phil Bray**: no new views. Three of Strauss's blanks now say what he does say.
- Views still to find among the 58 researched people: 318, down from 331.

### 2026-12-30: Fill gaps: Bruce, Athas and Adeyemo
- **F.F. Bruce**: Perseverance of the saints (1987). Open but cautious on spiritual gifts, believer's baptism and spiritual presence in the Supper are inferred from his own words. Women in ministry has a second source.
- **George Athas**: spiritual presence in the Supper (2019), and renewal of creation (inferred).
- **Tokunboh Adeyemo**: gifts continue (inferred).
- **Oskar Skarsaune**: no new views. Rapture and Israel & the Church now also link to his 2023 article.
- Eight blanks now say what was found and why it isn't enough.
- Views still to find among the 58 researched people: 331, down from 338.

### 2026-12-30: Fill gaps: Cahn, Lennox and Comer
Eight new views. Each quote was checked against its linked page.
- **Jonathan Cahn**, from the published beliefs of Beth Israel, the congregation he leads: Final judgment: Eternal conscious punishment; Baptism: Believer's baptism; Election: Arminian *(inferred)*; Missions & the unreached: Exclusivism *(inferred)*. Israel & the Church keeps its view, with a stronger source.
- **John Lennox**, from a December 2025 interview: Millennium: Premillennial; Reading Revelation: Futurist; After death: Conscious with Christ. The Antichrist now quotes him directly.
- **John Mark Comer**: Election: Arminian *(inferred)*, from reports of a sermon. Spiritual gifts now uses his own words, and Atonement has a clearer source, so it's no longer marked inferred.
- **Rebecca McLaughlin**: nothing new found that states her own view.
- Clearer notes on why other topics are still blank.

### 2026-12-30: New person form: a better first look-up
- **Faster:** matches show as soon as Wikipedia and Wikidata answer. The library gets a few seconds, then the form carries on without it. Books arriving late don't disturb what you're typing.
- **Fewer wrong matches:** the same author listed twice is joined up, and people who only share a surname are left out.
- **Better suggestions:** their own website, their role and tradition from the first line of the Wikipedia article, each school once, and English books that are mainly theirs. All still need confirming from their own page.
- **Search their site:** on WordPress sites, matching pages are listed inside each topic, with a button to use one as a source. Substack opens its own search. Other sites use Google as before.
- **Where to look:** added sermon transcripts and their own blog, plus reminders about newest views, shared blogs and part-hidden posts.
- **Sites that block GitHub** (Substack, Blogspot, Christian Post, Things Above): the form says so and asks for the "I saw these words" tick before you save.
- **Fixed:** "Author of <book>" was offered as someone's church or role, and labelled as Wikipedia's.

### 2026-12-30: Mark sources GitHub can't open as seen
- Substack, Christian Post, Blogspot and Things Above block GitHub's checker, so its check of the five new people failed even though the words are there. Claude opened all 15 on 30 Dec and found the quotes, so they're now marked as seen. No views or quotes changed.

### 2026-12-30: Five people added: Pawson, Carson, Bird, Keener and Beale
Each view has a quote and link, and the checker confirmed the words are on the page. Anything not found says where it was looked for.
- **David Pawson** (11 views): Millennium: Premillennial; Rapture timing: Post-tribulation; Reading Revelation: Futurist; The Antichrist: Future individual; Final judgment: Eternal conscious punishment; After death: Conscious with Christ; New creation: Annihilation & re-creation; Spiritual gifts: Continuationist; Baptism: Believer's baptism; Eternal security: Conditional security; Women in ministry: Complementarian. No single view: Israel & the Church. Not found: Daniel's 70th week, Election, Missions & the unreached, Creation, Lord's Supper, Atonement.
- **D. A. Carson** (12 views): Millennium: Premillennial; Rapture timing: Post-tribulation; Israel & the Church: One people (Covenant); The Antichrist: Future individual; Final judgment: Eternal conscious punishment; New creation: Renewal: new heavens & earth; Election: Calvinist; Spiritual gifts: Continuationist; Missions & the unreached: Exclusivism; Eternal security: Perseverance of the saints; Women in ministry: Complementarian; Atonement: Penal substitution. No single view: Reading Revelation, Creation. Not found: Daniel's 70th week, After death, Baptism, Lord's Supper.
- **Michael F. Bird** (8 views): Millennium: Premillennial; Rapture timing: Post-tribulation; Israel & the Church: One people (Covenant); New creation: Renewal: new heavens & earth; Election: Calvinist; Women in ministry: Egalitarian; Lord's Supper: Spiritual presence; Atonement: Penal substitution. No single view: Baptism. Not found: Reading Revelation, Daniel's 70th week, The Antichrist, Final judgment, After death, Spiritual gifts, Missions & the unreached, Eternal security, Creation.
- **Craig S. Keener** (6 views): Millennium: Premillennial; Rapture timing: Post-tribulation; Spiritual gifts: Continuationist; Eternal security: Conditional security; Women in ministry: Egalitarian; Lord's Supper: Spiritual presence. No single view: Reading Revelation, Creation. Not found: Israel & the Church, Daniel's 70th week, The Antichrist, Final judgment, After death, New creation, Election, Baptism, Missions & the unreached, Atonement.
- **G. K. Beale** (8 views): Millennium: Amillennial; Rapture timing: Post-tribulation; Reading Revelation: Idealist; Israel & the Church: One people (Covenant); The Antichrist: Future individual; After death: Conscious with Christ; New creation: Annihilation & re-creation; Election: Calvinist. Not found: Daniel's 70th week, Final judgment, Spiritual gifts, Baptism, Missions & the unreached, Eternal security, Creation, Women in ministry, Lord's Supper, Atonement.
- **Form tried first** on all five. What it found, and nine ideas to make the first look-up better, are in RESEARCH_LOG.md and TODO.md.

### 2026-12-29: New person form: searched but not found, a second page and same-name warnings
- **Searched, not found**: a new answer for a topic, with a note on where you looked. The app shows "Not found yet" with that note.
- **A second page** about someone (their school, church or CV). The check uses both pages to confirm dates, schools and roles, and either one is enough if the other won't open.
- **Same names**: the form lists other people found with the same name, and warns if someone with a similar name is already in the app.
- **Mark L. Strauss**: 12 blank topics now say where he was searched for. No views added: his 36 talks on Revelation and other teaching are audio only.

### 2026-12-29: New person form: where to look, shared sources and adding more views
- **Where to look**: one-tap Google searches for their interviews, sermons, CV, video lessons, commentaries and faith statement. Each topic also has its own search, across the web or just their site. Interviews come first, with a reminder to check it's their own view.
- **One source, several topics**: type a source once, tap the topics it covers, then add their words in each. A new source can also reuse one already added.
- **Add more views**: someone added with the form can be opened again, from the form or (for the admin) from their page in the new layout. Their name stays fixed, and saving opens their existing file on GitHub.

### 2026-12-29: Mark L. Strauss researched, and ideas for the form
- **After death**: Conscious with Christ. **New creation**: Renewal. Both in his own words, from a 2023 podcast transcript and a video lesson script.
- **Final judgment** and **Election**: no single view. Asked directly, he says each side has support in the Bible and leaves it as a mystery.
- **Atonement**: still Penal substitution, now from a clearer quote where he says Christ "paid the penalty for our sins". He holds it with Christus Victor.
- His role now says emeritus, as on Bethel's staff page.
- 12 topics are still blank. TODO.md lists what would help the New person form find more from the start.

### 2026-12-29: Mark L. Strauss added with the form
- Author of Four Portraits, One Jesus. **Women in ministry**: Soft complementarian. **Atonement**: Penal substitution (closest fit).
- His file is in `people/`. GitHub's check opens the links, then builds `data/newpeople.js`. He appears once it passes.
- The other 16 topics are blank: nothing of his own found yet.

### 2026-12-29: Wikipedia is only a cross-check, and three sources strengthened
- **New person form**: Wikipedia's facts are listed to check, each with a Use button, and never filled in. Books still come from the Open Library catalogue.
- **Their own page** (new, required): their website, church or school. The check opens it, looks for their name, and lists any date, school or role it doesn't mention. Wikipedia isn't accepted there or as a source for a view.
- **Add a person**: Wikipedia's facts are marked "Not confirmed yet". If Wikipedia can't be reached, it now says so.
- **Kenneth Keathley, Security**: stays Perseverance, now in his own words instead of a reviewer's.
- **George MacDonald, Atonement**: stays Christus Victor & restoration (inferred), now with a quote that says it: Christ "foil[ed] and sl[ew] evil".
- **Matt Chandler, Security**: stays Perseverance (inferred), now from his church's statement. It was the only placement resting on Wikipedia alone.

### 2026-12-29: Add a person from just a name
- **data/lookup.js** (new): searches Wikipedia, Wikidata and Open Library, lists up to six people, then gathers base facts for the one picked. Free, no AI, no account.
- **Add a person**: one list of matches with dates and a description. Picking one saves a fuller profile to the research queue. Older entries get a "Fill in profile" button.
- **New person form**: a Find them button does the same and fills only empty boxes. New optional boxes: Studied at, Their books. Someone picked in the queue arrives with their facts filled in.
- Base facts only say who someone is. Views still need a quote and a link.

### 2026-12-29: Eight more placements for historic people
- **Placed from their own words**: Darby, Missions: Exclusivism.
- **Placed, inferred from their own words**: Augustine and Origen, Women: Complementarian. Jerome, Gifts: Continuationist, and Creation: Young-earth. Aquinas, Revelation: Idealist, and Israel: One people. MacDonald, Supper: Memorial.
- **Still not found**: Jerome (Revelation, Israel, New creation, Missions, Atonement), Irenaeus (Missions, Women), Origen (Missions), Aquinas (Daniel's 70th week), and most of MacDonald's topics. Clearer notes on Jerome and Aquinas.

### 2026-12-29: New person form with an automatic quote check
- **newperson.html**: who they are, then for each topic the view, whose words, the exact quote, title and link. Draft kept on the device. Opens from the Admin menu (New person form) and from "Add views" in the Add a person queue.
- **people/rules.js**: the rules, shared by the form and the checker. Every view needs a quote of 5 to 70 words and a source. Search pages and AI chats aren't accepted. A statement of faith is marked *(inferred)*.
- **tools/check-people.mjs** and **.github/workflows/check-people.yml**: open each link (web page or PDF, or a saved copy on archive.org) and look for the words. If all are found, build data/newpeople.js.
- **sw.js**: the survey and the new form now keep their own offline copies. Before, opening the survey could replace the app's saved offline page.
- No placements changed.

### 2026-12-29: Topic verse lists checked against sources
- Every entry in "Verses used to support it" and "Verses critics raise" (534) was compared with published pages on that topic. 26 lists changed: 46 entries removed and 30 added. The full list, with the source for each change, is in RESEARCH_LOG.md.
- The 18 topic intros were compared with the same pages; no wording needed to change.
- No one's recorded view changed.

### 2026-12-29: Keller on Baptism and the Supper left blank
- **Tim Keller**: Baptism (was Infant) and the Lord's Supper (was Spiritual presence) now say "Not found yet". Both rested only on his church, the PCA.

### 2026-12-29: Seven church-only guesses left blank
Each was marked "inferred" and rested only on the person's church or college. Each now says "Not found yet", with the reason.
- **Baptism**: Adeyemo, Bruce (were Believer's); Athas, MacDonald, Skarsaune (were Infant).
- **Women in ministry**: Athas (was Complementarian).
- **Eternal security**: Tim Keller (was Perseverance).

### 2026-12-29: Topic page debates checked and linked
- **Debate notes**: all 64 now have source links, on all 18 topics.
- **Corrected**: Steve Chalke wrote that the cross *isn't* 'a form of cosmic child abuse' (the old note said he called penal substitution that). The hymnal committee objected mainly to the word 'satisfied'. The Danvers Statement was drafted in 1987 and published in 1988. Christian Zionism is older than dispensationalism. Most modern scholars link 666 to Nero.
- **Removed, no source found**: creation care depending on the view held, naming modern leaders as Antichrist, faith-healing scandals, Bethlehem Baptist's 2005 debate, critics of the gap theory's Hebrew, the date of 'Men, Women, and Biblical Equality'.
- **Church lists, removed**: Evangelical Free Church (Israel, Gifts, Women), Lausanne Covenant (Judgment, Missions), Church of England (Creation), Church of the Nazarene (governmental atonement), Pentecostal preachers (Christus Victor), mainline churches (moral influence), creation care groups (New creation).
- **Church lists, added**: Newfrontiers (soft complementarian), Lutheran Church–Missouri Synod (papacy as Antichrist).
- **Calvary Chapel**: Election now 'no single view' and Gifts now 'Open but cautious', to match its own wording and Chuck Smith.

### 2026-12-29: Two people to No single view, four left blank
All chosen by Luke.
- **Chuck Smith**: Election changed from Arminian (inferred) to No single view.
- **Clark Pinnock**: Baptism changed from Believer's baptism (inferred) to No single view.
- **Tokunboh Adeyemo**: Spiritual gifts changed from Continuationist (inferred) to Not found yet.
- **George Athas, Oskar Skarsaune, F.F. Bruce**: Lord's Supper changed from an inferred view to Not found yet. Their placements rested on church background alone.

### 2026-12-29: Source links for Creation
- Links and rechecked notes for C.S. Lewis, John Gill, John MacArthur.
- **John Gill**: the old quote "almost six thousand years" wasn't his wording. He says the world "has not, as yet, run out six thousand years".
- **C.S. Lewis** is now quoted exactly, from The Problem of Pain.

### 2026-12-29: Source links for Missions
- Links and rechecked notes for Arnold Fruchtenbaum, Clark Pinnock, J.I. Packer, John Gill, John Piper, Rick Warren.
- **J.I. Packer** is now quoted from his own 1986 article. "Pessimistic agnosticism" was other writers' label, so it was removed.
- **John Piper** is now quoted in his own words.

### 2026-12-29: Source links for New creation
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Swindoll, Irenaeus of Lyon, John Gill, John MacArthur.
- **John MacArthur** is now quoted in full: the universe "will be uncreated, it will go out of existence".
- **Arnold Fruchtenbaum**: the main quote is from his book, which has no page we can link, so a study of his is linked beside it.

### 2026-12-29: Source links for After death
- Links and rechecked notes for Arnold Fruchtenbaum, Augustine of Hippo, Charles Stanley, Chuck Missler, Chuck Swindoll, John Calvin, John Gill.
- **Augustine and John Calvin** are now quoted in their own words.

### 2026-12-29: Source links for Lord's Supper
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Swindoll, F.F. Bruce, George Athas, Irenaeus of Lyon, John Calvin, John Gill, Oskar Skarsaune.
- **George Athas, Oskar Skarsaune and F.F. Bruce** rest on their church setting alone, and the notes now say so.
- **John Gill**: the note now says the memorial view is close too, because he calls the bread "a symbol".

### 2026-12-29: Source links for Security
- Links and rechecked notes for Arnold Fruchtenbaum, Augustine of Hippo, Charles Stanley, Chuck Missler, Chuck Smith, Chuck Swindoll, Jack Hayford, John Calvin, John Gill, John MacArthur.
- **Jack Hayford** is now quoted in his own words: salvation "is not an irreversible arrangement".
- **John MacArthur** now rests on his church's statement.
- **Charles Stanley**: a quote from his 1990 book was removed, because it couldn't be checked. A sermon transcript is quoted instead.

### 2026-12-29: Source links for Antichrist
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Missler, Chuck Swindoll, Darrell Bock, David Guzik, Eitan Bar, Irenaeus of Lyon, John Calvin, John Gill.
- **Chuck Missler**: a claim dated 2000 about a seven-year covenant was removed, because no linked page has it.
- **Irenaeus**: his words are now quoted exactly ("an apostate and a robber").

### 2026-12-29: Source links for Daniel
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Missler, Chuck Swindoll, David Guzik, George Athas, Irenaeus of Lyon, John Gill, R.C. Sproul, Steve Gregg.
- **R.C. Sproul** is now marked inferred: his AD 70 reading is of the Olivet Discourse, and no statement of his on the 70 weeks themselves was found.
- **David Guzik and Chuck Missler** are now quoted from their pages on Daniel 9.

### 2026-12-29: Source links for Gifts
- Links and rechecked notes for Arnold Fruchtenbaum, Chuck Missler, Chuck Smith, Clark Pinnock, David Guzik, John Calvin, John Gill, Matt Chandler, Sam Storms, Steve Gregg, Tokunboh Adeyemo.
- **Sam Storms, Chuck Smith and Steve Gregg** are now quoted in their own words, and Matt Chandler's church statement is linked.
- **Tokunboh Adeyemo** rests on his church alone, and the note says so.

### 2026-12-29: Source links for Israel
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Missler, Chuck Swindoll, Darrell Bock, David Guzik, David Jeremiah, Eitan Bar, John Calvin, John Gill, Kevin DeYoung, Sam Storms, Wayne Grudem.
- **David Jeremiah** is now marked inferred: no direct statement on Israel and the church as separate peoples was found.
- **Sam Storms**: the old quote couldn't be found, so he is quoted from his 2017 article ("I believe in inclusion theology").
- **John Calvin, Wayne Grudem and Darrell Bock** are now quoted in their own words.
- **John Gill**: the claim that he expected the Jewish people to return to their land was removed. The linked page doesn't clearly say it.

### 2026-12-29: Source links for Final judgment
- Links and rechecked notes for Arnold Fruchtenbaum, Augustine of Hippo, Charles Stanley, Chuck Missler, Chuck Smith, Chuck Swindoll, Clark Pinnock, Eitan Bar, George MacDonald, John Calvin, John Gill, Origen, Rick Warren, Tim Keller.
- **Chuck Smith and Tim Keller** are now quoted from pages people can open. Chuck Smith teaches that hell (Hades) is emptied, but the lost then go to Gehenna.
- **Origen**: the note now says he offered restoration as something to discuss, not settled doctrine.

### 2026-12-29: Source links for Revelation
- Links and rechecked notes for Arnold Fruchtenbaum, Charles Stanley, Chuck Missler, Chuck Swindoll, Darrell Bock, David Guzik, David Jeremiah, Eitan Bar, Irenaeus of Lyon, John Calvin, John Gill, Origen, Steve Gregg, Wayne Grudem.
- **David Guzik** is no longer marked inferred: he says "we can't deny the place of the futurist view".
- **Wayne Grudem** is now marked inferred: his own class outlines support it, but no label of his own was found.
- **Chuck Missler**: a quote calling preterism 'heretical' was removed, because no linked page has it.
- **Irenaeus and Origen**: the notes now say they lived long before the modern labels.

### 2026-12-29: Source links for Election
- Links and rechecked notes for Arnold Fruchtenbaum, Chuck Smith, Chuck Swindoll, Clark Pinnock, Eitan Bar, John Calvin, John Gill, Kevin DeYoung, Matt Chandler, Origen, Rick Warren, Sam Storms, Steve Gregg, Tim Keller.
- **Chuck Smith** is now marked inferred: he says "We're neither Five Point Calvinists, nor are we Arminians". Arminian is only the closest fit, because he bases God's choice on foreknowledge.
- **Matt Chandler**: the old note quoted "free and unconditional" as if it were his. Wikipedia takes that from Sovereign Grace Ministries, so the note now quotes his church's statement of faith.
- **Rick Warren, Tim Keller, Kevin DeYoung and Sam Storms** are now quoted in their own words.

### 2026-12-29: Leave McLaughlin blank on Women in ministry
- **Rebecca McLaughlin**: Women in ministry changed from Complementarian (inferred) to Not found yet, as Luke chose. The topic now has 31 researched placements.

### 2026-12-29: Source links for Women in ministry
- Links and rechecked notes for Arnold Fruchtenbaum, C.S. Lewis, Charles Stanley, Chuck Missler, Chuck Swindoll, David Guzik, F.F. Bruce, George Athas, John Gill, John MacArthur, Kevin DeYoung, Matt Chandler, Rebecca McLaughlin, Rick Warren, Sam Storms, Tim Keller.
- **Rebecca McLaughlin** is now marked inferred: her "Reluctant Complementarian" article is about marriage, not church office.
- **C.S. Lewis**: the old link to his essay no longer worked, so it now points to a copy on the Vatican laity office's site.
- **Chuck Swindoll**: the note now says which source is a summary of his sermon and which is by another writer.

### 2026-12-28: Source links for Baptism, and a heresy marker
- **Baptism**: links and rechecked notes for Arnold Fruchtenbaum, Augustine of Hippo, Charles Stanley, Chuck Missler, Chuck Smith, Chuck Swindoll, Clark Pinnock, David Guzik, F.F. Bruce, George Athas, George MacDonald, Irenaeus of Lyon, John Calvin, John Gill, Kevin DeYoung, Origen, Oskar Skarsaune, Rick Warren, Sam Storms, Tokunboh Adeyemo.
- **Rick Warren** is now marked inferred: nothing of his own on infants was found. **Clark Pinnock**'s note now says he weighs both sides, so Believer's is only the closest fit.
- **Heresy marker**: shows on the people cards, the profile and beside the controversy, in both layouts. Used only where someone is tied by name to a teaching a church council condemned: William Lane Craig (neo-Apollinarian) and Origen.
- **Craig's note corrected**: it now gives his own reply, that the Word is the soul of Christ and that this fits Chalcedon.

### 2026-12-28: Add William Lane Craig and Kenneth Keathley
- **William Lane Craig**: Post-trib, Future individual, Eternal, Conscious, Molinist, Open but cautious, Believer's baptism, Inclusivist, Conditional security, Old earth, Memorial, Penal substitution. All from his own class transcripts and articles. Six topics stay blank, including the Millennium ("I don't have any final verdict") and Women in ministry.
- **Kenneth Keathley**: Molinist, Perseverance (inferred, from a review of his book), Old earth. The other 15 topics stay blank.
- Craig's profile notes three controversies: Genesis 1-11 as "mytho-history", his neo-Apollinarian view of Christ, and his defence of the command to destroy the Canaanites.
- Churches tab: Craig under Reasonable Faith and (partial) Methodist; Keathley under the Southern Baptist Convention (partial).

### 2026-12-28: Clearer topic descriptions
- **Rapture, Post-trib**: "The Church isn't taken away before the tribulation; rapture and return are one event."
- **Israel, One people**: "Jews and Gentiles who trust Christ are one people of God and share the promises made to Israel."
- **Daniel's 70th week, Fulfilled**: "Already fulfilled, usually in Christ's ministry and death and the first century; not a future tribulation."
- **Antichrist, Historical**: "A figure or institution already seen in history (e.g. Nero, the papacy)."
- **Final judgment, Eternal**: "Unending, conscious punishment, shut out from God's presence."
- **Election, Calvinist**: "God chooses who will be saved, not because of any faith or good works he foresaw in them."
- **Election, Molinist**: "God knows what each person would freely choose in any situation ('middle knowledge') and plans with that in view."
- **Baptism, Infant**: "Infants are baptised too: as children of the covenant (Reformed), or to wash away original sin (Catholic, Augustine)."
- **Security, Once saved always saved**: "A true believer can never lose salvation; some say not even by ceasing to believe."
- **Security, Perseverance**: "God keeps true believers in faith to the end; those who finally fall away were never truly born again."
- **Lord's Supper, Real presence**: "Christ's body and blood are truly present, not just symbolised. Catholics, Orthodox and Lutherans explain how in different ways."

### 2026-12-28: Source links for the Atonement placements
- **MacArthur, Grudem, Piper, Wright, Stott, Sproul, Keller, Packer, Irenaeus, Origen**: Atonement unchanged; book titles and summaries replaced by their own words.
- **Bray, Bar, Guzik, Fruchtenbaum, Stanley, Swindoll, Missler, Calvin, Gill**: Atonement unchanged; links added and quotes checked.
- **George MacDonald**: Atonement still Victory & restoration, now marked inferred, because he refused to offer a theory of his own.

### 2026-12-28: Source links for the Millennium placements
- **Bock, Piper, Storms, Jeremiah, Chuck Smith**: Millennium unchanged; short summaries replaced by their own words.
- **DeYoung, Gregg, Guzik, Fruchtenbaum, Stanley, Swindoll, Missler, Augustine, Calvin, Gill, Irenaeus**: Millennium unchanged; links added and quotes checked.
- **Swindoll**: Rapture unchanged; now quotes his study guide on 2 Thessalonians, not only his ministry's summaries.

### 2026-12-28: Source links for the other Rapture placements
- **Bock**: Rapture unchanged; the old quote was him describing dispensationalism, now replaced by his own statement (1998).
- **Gregg**: Rapture unchanged, no longer *(inferred)*; the old quote was the website's summary, now replaced by his own words.
- **Bar**: Rapture unchanged, no longer *(inferred)*.
- **Chuck Smith, Storms, Jeremiah**: Rapture unchanged; now quoted in their own words.
- **Guzik, Fruchtenbaum, Stanley, Swindoll, Missler, Gill**: Rapture unchanged; links added.

### 2026-12-28: Better sources for four Rapture placements
- **Keller**: Rapture Post-tribulation (was Not found yet), from sermons in 2004 and 2016.
- **Packer**: Rapture Post-tribulation, no longer *(inferred)*: the full sentence says a separate rapture "lacks scriptural support".
- **Wright**: Rapture unchanged; now quotes Surprised by Hope instead of a critic's blog.
- **Sproul**: Rapture unchanged; now quotes Essential Truths of the Christian Faith and his 2011 lectures.

### 2026-12-28: Add a Gap / other option to Creation
- **New option**: Creation → Gap / other ("Six literal days, but after a gap of unknown length or an earlier world, so the earth's age is left open").
- **Darby**: Creation Gap / other (was No single view).
- **Fruchtenbaum**: Creation Gap / other (was No single view).
- **Missler**: Creation Gap / other (was No single view).
- **Chuck Smith**: Creation Gap / other *(inferred)* (was No single view).
- **Chandler**: Creation Gap / other *(inferred)* (was No single view).

### 2026-12-28: Fill blanks for everyone else
- **Gregg**: Israel One people, Antichrist Historical *(inferred)*, After death Conscious, New creation Renewal, Baptism Believer's, Security Conditional, Creation Young Earth *(inferred)*, Women Complementarian, Supper Memorial *(inferred)*.
- **Stott**: Millennium Amil, Antichrist Future individual *(inferred)*, New creation Renewal *(inferred)*, Election Calvinist *(inferred)*, Security Perseverance, Supper Spiritual presence.
- **Jeremiah**: After death Conscious, New creation Renewal *(inferred)*, Election Calvinist *(inferred)*, Gifts Cessationist *(inferred)*.
- **MacDonald** *(all inferred)*: After death Conscious, New creation Renewal, Creation Evolutionary.
- **Bruce**: Israel One people, After death Conscious *(inferred)*, New creation Renewal.
- **Pinnock**: Security Conditional, Creation Evolutionary *(inferred)*, Atonement Victory and restoration.
- **Tripp**: Israel One people, After death Conscious, New creation Re-creation. No single view: Rapture, Reading Revelation.
- **Bar**: After death Soul sleep *(inferred)*, New creation Renewal, Missions Inclusivist *(inferred)*. No single view: Gifts, Creation.
- **Athas**: Reading Revelation Preterist, Antichrist Historical *(inferred)*, Election Calvinist. No single view: Israel.
- **Packer**: Rapture Post-trib *(inferred)*, After death Conscious. No single view: Antichrist.
- **Gentry**: After death Conscious, New creation Renewal.
- **Chandler**: Final judgment Eternal, After death Conscious *(inferred)*. No single view: Creation.
- **Skarsaune**: Rapture Post-trib *(inferred)*, Israel One people.
- **Lewis**: no placement. No single view: Election.
- **Warren, Tsarfati, Bock**: no placement; two rounds of searching found nothing clear.

### 2026-12-28: Fill blanks for the thinnest profiles
- **Begg**: Israel One people, 70th week Still future *(inferred)*, Antichrist Future individual, After death Conscious, New creation Renewal, Election Calvinist, Gifts Cessationist *(inferred)*, Baptism Believer's, Missions Exclusivist, Security Perseverance, Supper Spiritual presence. No single view: Millennium, Reading Revelation.
- **Ortlund**: Final judgment Eternal, After death Conscious, New creation Renewal, Missions Exclusivist *(inferred)*, Security Perseverance *(inferred)*, Atonement Penal substitution.
- **McLaughlin**: Final judgment Eternal *(inferred)*, New creation Renewal, Election Calvinist *(inferred)*, Missions Exclusivist, Atonement Penal substitution. No single view: Creation.
- **Cahn**: Millennium Premil, Reading Revelation Futurist, 70th week Still future, Antichrist Future individual. No single view: Rapture.
- **Adeyemo**: Final judgment Eternal, Election Arminian *(inferred)*, Atonement Penal substitution.
- **Lennox**: 70th week Still future, Antichrist Future individual.
- **Comer**: After death Conscious.
- **Bray**: no change; two rounds of searching found nothing clear.

### 2026-12-28: Use period wording for writers before the Reformation
- New wording shows in the heat map, bios, wheel and popups. Where a list or option covers people from every era, the usual name stays, with a line explaining the earlier wording.
- **Augustine** and **Aquinas**: quotes added on grace that achieves what God intends, later called irresistible grace.
- Labels tab: "Likely traditions" no longer guesses modern denominations (such as Reformed or Methodist) for these five; it shows their own church instead.
- Bios of these five say that the other describing terms, such as Amillennialist, are modern names.

### 2026-12-28: Fill blanks for the historic voices
- **Origen**: Millennium Amil *(inferred)*, Israel One people *(inferred)*, Antichrist Future individual, After death Conscious, New creation Renewal, Gifts Continuationist, Security Conditional *(inferred)*. No single view: 70th week, Creation, Supper.
- **Irenaeus**: Israel One people, After death Conscious, Election Arminian *(inferred)*, Gifts Continuationist, Security Conditional, Creation Young earth *(inferred)*.
- **Aquinas**: Millennium Amil, Antichrist Future individual, After death Conscious, Gifts Continuationist *(inferred)*, Missions Exclusivist, Security Conditional. No single view: Creation.
- **Calvin**: 70th week Fulfilled, New creation Renewal, Missions Exclusivist, Creation Young earth, Women Complementarian. Only Rapture is left, and it's Not applicable.
- **Jerome**: After death Conscious, Election Arminian *(inferred)*, Security Conditional, Women Complementarian, Supper Real presence. No single view: 70th week.
- **Augustine**: Israel One people, 70th week Fulfilled *(inferred)*, Missions Exclusivist. No single view: Gifts.
- **Darby**: After death Conscious, Security Perseverance (closest option), Women Complementarian. No single view: New creation, Creation.

### 2026-12-28: Add Charles Stanley and Chuck Swindoll
- **Stanley**: Premil, Pre-trib, Futurist *(inferred)*, Israel Distinct *(inferred)*, 70th week Still future *(inferred)*, Antichrist Future individual, Final judgment Eternal, After death Conscious, New creation Renewal *(inferred)*, Baptism Believer's, Security OSAS, Women Soft complementarian, Supper Memorial, Atonement Penal substitution.
- **Stanley, blank**: Election (No single view), Gifts, Missions and Creation (Not found yet).
- **Swindoll**: Premil, Pre-trib, Futurist, Israel Distinct *(inferred)*, 70th week Still future *(inferred)*, Antichrist Future individual, Final judgment Eternal, After death Conscious, New creation Re-creation, Election Calvinist *(inferred)*, Baptism Believer's *(inferred)*, Security OSAS, Women Complementarian, Supper Memorial, Atonement Penal substitution.
- **Swindoll, blank**: Gifts, Missions and Creation (Not found yet).
- Initials on the wheel are ST and SW, so they don't clash with Chuck Smith (CS).

### 2026-12-27: Fill blanks for authors with free writing
- **Storms**: Revelation Idealist *(inferred)*, 70th week Fulfilled *(inferred)*, Antichrist Future individual, Final judgment Eternal, After death Conscious, New creation Renewal, Missions Exclusivist, Creation Old earth (he says "tentatively"), Supper Spiritual presence.
- **DeYoung**: Rapture Post-trib, Revelation Idealist, Antichrist Spirit / system *(inferred)*, Final judgment Eternal, New creation Renewal, Missions Exclusivist, Security Perseverance, Creation Young earth *(inferred)*.
- **Guzik**: Final judgment Eternal, After death Conscious, New creation Re-creation, Missions Inclusivist, Creation Young earth.
- **Chuck Smith**: New creation Re-creation, Missions Exclusivist *(inferred)*, Atonement Penal substitution.
- **Walvoord**: New creation Re-creation, Election Calvinist *(inferred)*. **MacArthur**: Supper Memorial. **Sproul** and **Grudem**: Missions Exclusivist.
- **Now "No single view"**: Chuck Smith on Creation (gap theory), Walvoord and Guzik on the Supper. Sproul on Millennium, and Guzik on Election and Security, stay as they were.
- **Still not found**: Walvoord on Baptism, Missions, Creation and Women; DeYoung on 70th week and Spiritual gifts; Grudem and Piper on 70th week; Laurie on Women.

### 2026-12-27: Admin changelog in the app
- New Changelog button in the admin tools on the Survey page. Needs internet. The button is hidden from visitors, but this file itself is public in the repo and on the site, so don't put anything private in it.

### 2026-12-27: Explain blank topics and source the unsourced placements
- **Blanks**: shown in the heat map (words, legend and hover), the grid count (hover) and a new "Topics with no option" list in Full view bios. Findings already in RESEARCH_LOG.md now show as notes, e.g. Lewis on Atonement, Bruce and Gregg on Final judgment, Augustine on Revelation, Creation and Supper, Guzik on Election and Security.
- **Not applicable**: Rapture timing for Augustine, Calvin, Irenaeus, Origen, Jerome and Aquinas.
- **Sourced from their own words or ministry**: Smith (5), MacArthur (11), Walvoord (7), Hayford (After death), Storms (Security).
- **Now marked inferred**: Piper Futurist; Wright Amillennial and 70th week Fulfilled; Sproul One people and Cessationist; Keller Infant baptism, Perseverance and Spiritual presence; Chandler Perseverance.

### 2026-12-27: Survey privacy notice and consent
- `survey.html`: notice at the top saying answers may be made public, what is shown, that a nickname is fine, how to have them removed and how to stay private. A consent tick is needed before the answer code appears; it isn't remembered in the saved draft.
- In-app survey: the "Send my answers to Luke" panel explains the same and hides the email button and code until the box is ticked.
- The answer code carries the consent and its date, and the email says it in words. Pasting or importing a response without it asks Luke to confirm first. Consent isn't stored in `dw-saved`, so keep the emails.

### 2026-12-27: Add Chuck Missler
- New person, requested by Luke. Premillennial, Pre-trib, Futurist, Israel distinct, 70th week future, Antichrist a future individual, Eternal judgment, Conscious after death *(inf.)*, Continuationist, Believer's baptism *(inf.)*, Once saved always saved, Complementarian, Penal substitution. Not placed: New creation, Election (holds both sides), Missions, Creation (no option fits), Lord's Supper.

### 2026-12-26: Add Wm's survey answers
Conviction is 3 out of 5 on every answered topic; no "also partly holds" choices.
- **Wm**: Millennium Premillennial; Rapture Pre-trib; Revelation Futurist; Israel & the Church Distinct; Daniel's 70th Still future; Antichrist Future individual; Final judgment Eternal conscious punishment; After death Conscious with Christ; New creation Annihilation & re-creation; Election not answered; Gifts Cessationist; Baptism not answered; Missions Exclusivism; Eternal security not answered; Creation Young-earth; Women in ministry Complementarian; Lord's Supper Memorial; Atonement Penal substitution.

### 2026-12-26: Add Arnold Fruchtenbaum
- New person, requested by Luke. Premillennial, Pre-trib, Futurist, Israel distinct, 70th week future, Antichrist a future individual, Eternal judgment, Conscious after death, Re-creation, Calvinist (moderate: Christ died for all), Cessationist *(inf.)*, Believer's baptism, Exclusivist, Once saved always saved, Creation open, Complementarian, Memorial, Penal substitution.

### 2026-12-26: Historicist option (Reading Revelation)
- New option 4, Historicist: "A map of church history, unfolding from the apostles to Christ's return." John Gill: open → Historicist. John Calvin: open → Historicist *(inf.)*, and The Antichrist open → Historical (the papacy). No one else in the app was found to hold it (see RESEARCH_LOG.md).
- Not changed: Luke's, Sarah's and Ben's answers. Match percentages involving Gill or Calvin shift slightly because they now have one or two more placed topics.

### 2026-12-26: Add John Gill
- **John Gill**: Millennium Premillennial; Rapture Post-trib *(inf.)*; Israel & the Church One people (also expected the Jews' conversion and return to their land); Daniel's 70th Fulfilled; Antichrist Historical (the papacy); Final judgment Eternal; After death Conscious; New creation Renewal; Election Calvinist; Gifts Cessationist; Baptism Believer's; Missions Exclusivism; Eternal security Perseverance; Creation Young-earth; Women in ministry Complementarian; Lord's Supper Spiritual presence *(inf.)*; Atonement Penal substitution. Not placed: Reading Revelation (historicist; the app has no such option).

### 2026-12-26: Add Ben's survey answers
Conviction out of 5 in brackets; "also" = also partly holds.
- **Ben**: Millennium Postmillennial (4), also Amillennial; Rapture timing not answered; Revelation Preterist (5); Israel & the Church One people (5); Daniel's 70th Fulfilled in Christ (4); Antichrist Historical figure (5), also Recurring spirit; Final judgment Eternal conscious punishment (5); After death Conscious with Christ (3); New creation Annihilation & re-creation (4); Election Calvinist (5); Gifts Cessationist (5), also Open but cautious; Baptism Believer's (5); Missions Exclusivism (2), also Hopeful agnosticism; Eternal security Perseverance (5); Creation Young-earth (4); Women in ministry Complementarian (5); Lord's Supper Spiritual presence (3), also Memorial; Atonement Penal substitution (5), also Christus Victor & restoration.

### 2026-11-29: Add David Guzik (research queue)
- **David Guzik**: Millennium Premillennial; Rapture Pre-trib; Revelation Futurist *(inf.)*; Israel & the Church Distinct; Daniel's 70th Still future; Antichrist Future individual; Gifts Continuationist; Baptism Believer's; Women in ministry Complementarian; Atonement Penal substitution. Not placed: Election (holds sovereignty and responsibility together, no label), Eternal security (Hebrews 6: "a question with two answers"), Final judgment, After death, New creation, Missions, Creation, Lord's Supper. Church: Calvary Chapel, member.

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
