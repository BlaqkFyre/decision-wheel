# Decision Wheel — To do

Master file: `Documents\GitHub\decision-wheel\index.html` (git repo; Claude always starts from this file, keeps the answers saved in it, and writes back to the same place; Luke commits & pushes in GitHub Desktop; Claude gives a commit title + short summary each time)
This list: `Documents\GitHub\decision-wheel\TODO.md` (Claude reads and updates it as work happens)
Old copies in Downloads (`decision_wheel.html`, `decision_wheel_TODO.md`) are no longer used

## Next up — offline on PC and mobile (git repo)
- [x] Repo cloned with GitHub Desktop to `Documents\GitHub\decision-wheel`; Claude writes files there, Luke commits & pushes
- [x] Repo is public (BlaqkFyre/decision-wheel). Everyone's answers built into index.html are visible to anyone — ask respondents first
- [x] Hosting: GitHub Pages (main / root) — live at https://blaqkfyre.github.io/decision-wheel/
- [x] Move the master copy into the repo (`index.html`)
- [x] In the app, linked to `index.html` (Survey → Link this file)
- [x] Add offline support: `manifest.webmanifest` + `sw.js` + icons (works offline once opened from the website; PC file copy already works offline)
- [x] Turn on hosting
- [ ] Open the site on the phone once, sign in as admin, Add to Home Screen
- [x] Test on desktop (Chrome/Edge) and on mobile, online and offline (Luke, 16 Oct: all good)

## Adding new people without paid AI
- [x] New person form (newperson.html) with an automatic quote check on GitHub
- [x] Find someone from just a name, pick from matches, and fill in base facts (Wikipedia, Wikidata, Open Library)
- [x] Wikipedia is only a cross-check: its facts are suggestions, and the person's own page must back them up
- [ ] Mark L. Strauss: 12 topics still blank. His audio teaching is the best lead (Dropbox folders linked from https://marklstrauss.com/audio-messages-podcasts): Revelation (36 talks), 1 Corinthians (gifts, Lord's Supper), Romans (Israel, election), Hebrews (falling away), Genesis (creation) and a theology series. Someone needs to listen: note the time in the recording and add it as Video or audio
- New person form, ideas from researching Strauss (best first):
  - [x] "Where to look" step: one-tap searches for their name with each topic, their CV, podcast transcripts, video lesson scripts and commentaries
  - [x] One source, several topics: paste a link once, then add a quote for each topic it covers
  - [x] Ask "Where do you stand on...?" sources first: for Strauss one podcast interview gave 4 topics, and book reviews gave none
  - [x] Let a person already in the app be reopened to add more views
  - [x] Add "Searched, not found", with where you looked, so nobody repeats the search
  - [x] Allow a second page about them (school or CV), so roles and dates can be confirmed
  - [x] Warn about other people with the same name
  - [x] Remind: is this their own view, or are they explaining someone else's?
- New person form, ideas from trying it on five people, 30 Dec 2026 (best first):
  - [x] Fix: "Author of <book>" from Open Library is offered as their church or role, and labelled "Wikipedia says" (seen with Craig Keener)
  - [x] Show matches as soon as they arrive, and give up on books after a few seconds. Open Library was slow or down, and D. A. Carson got nothing filled in
  - [x] Suggest their own website from Wikidata as "Their own page" (davidpawson.org, craigkeener.com and gkbeale.com were the best sources)
  - [x] "Search their own site" links for each topic. WordPress and Substack sites can be searched this way, and it found most of Bird's and Keener's views
  - [x] Add to "Where to look": statement of faith, sermon transcripts (The Gospel Coalition, SermonIndex) and their own blog
  - [x] Tidy the matches: merge the same person listed twice, and hide people who only share a surname (Johnny Carson, Brad Bird)
  - [x] Tidy the suggestions: list each school once, leave out foreign-language editions and other people's books ("Iskandar" was offered for Bird)
  - [x] Use the first line of the Wikipedia article for role and church hints, still to be confirmed (it said Bird is an Anglican priest, but the form offered only "Theologian")
  - [x] When a site blocks GitHub's checker (Substack, Blogspot), say so in the form when the link is added, and ask for the "I saw these words" tick then
  - [x] Extra reminders: check who wrote a post on a shared blog, use the newest statement if they changed their mind, and don't use subscriber-only posts you can't read in full
- [ ] Re-try the new look-up on the five people on a phone. Wikipedia and Wikidata were turning away Claude's cloud session, so those parts were only tested with sample answers
- [ ] Try it once for real on GitHub: save a person from the form, read the check's comment, merge

## Goal: live research from the site (free sources only, no paid AI)
Use case: in a shop, scan or type a book or author, get a quick report, saved for Luke to verify. Stated views (an author's own words) still come from research sessions with Claude; the site does identity, books, papers and inferred views.
- [ ] Look up by book barcode (ISBN) or title: phone camera scan (Android Chrome has a built-in barcode reader; iPhone needs a small library), then Open Library / Google Books to get the exact author
- [x] Identity and background from Wikidata: church, college or seminary, denomination, religion (flag anyone not known to be a Christian), plus the Wikipedia summary
- [ ] Inferred views from the Churches data: person → church / school → that body's usual teaching → suggested view, shown in italics and marked "to verify"
- [ ] Books (Open Library, Google Books) and academic papers (OpenAlex, Crossref, ORCID) listed on the person's entry, with links
- [ ] Quick report: who, Christian?, tradition and church, books (marking ones already on the reading list), all 18 topics as stated / inferred / not found, related people already in the app
- [ ] Save across devices: admin enters a GitHub token once per device; the site writes results into the repo (a data file, never index.html code). Also solves syncing answers and added people from the phone (Option 2 above)
- [ ] Admin review: everything found automatically stays "to verify" until Luke approves it; research rules from RESEARCH_LOG.md apply (2 sources, latest words win, inferred marked, "not found" rather than a guess)
- Note: no server needed, since these sources allow requests from the browser. Paid AI lookups are out for now (Luke, Oct 2026)

## Syncing answers between devices
- [x] Option 1 — move them by hand with export / "Paste a response" (already works)
- [ ] Option 3 — Claude builds the latest answers into the file and pushes it to the repo
- [ ] Option 2 (later) — "Save to GitHub" button: the app writes answers to the repo using a GitHub token entered once per device, and reads them on load
- Note: the "auto-save into the file" link works on desktop Chrome/Edge only, not on phones

## Survey responses
- [x] Added Ben's emailed survey answers (26 Dec 2026)
- [x] Added Wm's survey answers (26 Dec 2026)
- [x] Privacy notice and consent tick in survey.html and the in-app "Send my answers" panel (27 Dec 2026)
- [x] Sarah, Ben and Wm are happy for their answers to be public (Luke confirmed, 28 Dec 2026)
- [x] Visitors whose answers are published see themselves once on their own device, not twice (26 Dec 2026)

## Working with Claude
- [x] CLAUDE.md: Claude only pushes from cloud sessions when Luke says so (26 Dec 2026)

## Bios
- [x] Mobile layout: tap-to-open pills on phones, cards on wider screens (style to be adjusted later)
- [x] Speciality and Critics say sections built in — they appear once text is added
- [ ] Research speciality and critics text for each person against sources (same rules as research)
- [ ] Restyle pills (Luke to give direction)

## Dark mode, topic pages & verse links
- [x] Colour mode button (◐ Auto / ☀ Light / ☾ Dark): charcoal dark theme, remembered per device; Auto follows the phone/PC setting
- [x] Topics tab: a page per topic (cards on PC, pills on phone) — overview, debates & controversies, and per view: who holds it here, churches & traditions, verses for, verses critics raise, often held with (worked out from people in the app); links to/from the reading list
- [x] "Labels & churches" renamed "Labels"; new **Churches** tab after Bios: 20 church families, with branches shown like topic options, people here with status (member / partial / left / multiple / background), usual teaching per topic (from confessions and statements, with sources), and views among people here. Church names on topic pages open a pop-up with a link to the church page
- [x] Churches: counts read "Premil: 1 of 2" per topic with an explanation; pop-ups on those list only that church's people; a bit more spacing in cards; bio cards link to their churches and groups (and church cards link to bios)
- [x] Belief tags link to their topic page and highlight the view (click on desktop; tap, then "topic page →" on phones)
- [x] Reading list: each book tagged Balanced / Argues for a view / History-survey (LEAN in index.html; multi-view titles count as balanced, books under an option argue for it)
- [x] Topic pages show "xx of 43 people have a recorded view" (all eras, survey users included)
- [x] Pages centred on PC; reading-list titles bold with tags on their own line; simpler lean tags (For view / Balanced / Survey / Against view)
- [x] Colour modes: Auto, Light, Dark, BookWorm (parchment, serif) and LampLight (leather, dark, modern font)
- [x] Simple view for Topics, saved as the default (Simple / Full switch, remembered per device). Luke is trialling it
- [x] Simple / Full views added to Bios and Churches (16 Oct), same switch and style as Topics
- [ ] Lean tags: check the hand-set ones (Alcorn Heaven, Cooper, Piper Let the Nations Be Glad!, McGinn) against reviews
- [ ] Churches: check each family's "usually teaches" line by line against its confession; add Calvary Chapel's own beliefs page (it timed out); confirm Ortlund's and Tripp's PCA ties, The Village Church's SBC status, Lennox's and McLaughlin's churches, and Parkside's affiliation
- [ ] Atonement checks: batch 1 placed 11 people. Still to place (more research to do): Chuck Smith, Tsarfati, Lennox, McLaughlin, Cahn, Comer (rejects penal substitution, 2025), Tripp, Ortlund, Skarsaune, Adeyemo, Gregg, Pinnock, Bruce. Lewis stays unplaced on purpose
- [x] Flesh-out round 1: Jeremiah +7, Tripp +3, Comer +2, Skarsaune +4 (16 placements)
- [ ] Flesh-out round 2+ (still thin): Cahn, McLaughlin, Lennox, Begg, Ortlund, Bray, Adeyemo, Athas. Leads are in RESEARCH_LOG.md
- [ ] (ongoing) Next stage (Luke chose): flesh out the 12 people with 14+ gaps: Cahn, Comer, McLaughlin, Tripp, Skarsaune, Lennox, Begg, Ortlund, Bray, Adeyemo, Jeremiah, Athas
- [x] Verse links open in STEP Bible by default; can switch to Bible Gateway or YouVersion (opens the Bible app on phones) — choice remembered per device
- [x] Era filter (Compare people): Ancient history (pre-1900) / Modern history (1900–2005) / Modern (2005+). Filters people in every tab, plus topic debates, "held by" and "often held with". People count in every era they were active in; survey users always show
- [x] Wheel: tapping a spoke only shows details; changing answers on the wheel needs "✎ Edit on wheel" switched on (admin, or a visitor on their own wheel)
- [x] Topic 18: Atonement (Penal substitution / Christus Victor & restoration / Moral influence) — wheel, survey, emailed survey, topic page, tendencies, reading list
- [ ] Research atonement views for everyone else (placed so far: Stott, Packer, Grudem, Piper, Sproul, MacArthur, Keller, Wright, Bray)
- [x] Added Phil Bray (Sydney; Leviticus on the Butcher's Block, 2025): Atonement (stated), Lord's Supper + New creation (inferred)
- [ ] Find a second source / clearer statements for Phil Bray's inferred views
- [x] Emailed survey now lives in the repo as `survey.html` (18 topics) — once pushed: https://blaqkfyre.github.io/decision-wheel/survey.html
- [x] Inferred placements shown in italics (dashed outline) in bios, heat map, topic pages, reading list and wheel tooltips
- [x] Topic pages: "Commonly held by" section listing churches, denominations & organisations for each view
- [ ] Rotating research on little-known people (pairs: Cahn+Begg, Comer+Tripp, Ortlund+McLaughlin, Lennox+Bray, Chandler+Jeremiah) — round 1 done. Round 2 on other low-info people (Bock+DeYoung, Warren+Stott, Lewis+Walvoord, Keller+Packer, Storms+Tsarfati) done. Round 3 (Hayford+Gentry, Darby+Wright, Smith+Laurie, Sproul+MacArthur, Grudem+Piper) and round 4 (round 1 again) done. Research PAUSED: see the method at the top of RESEARCH_LOG.md; ask Luke before resuming
- [x] Atonement now has 5 views (added Satisfaction/Anselm and Governmental/Grotius); wheel, grid, survey and survey.html support 4–5 options. Luke: Christus Victor & restoration (4/5), also partly holds Penal substitution
- [x] Added George Athas (Moore College; Bridging the Testaments): Daniel's 70th week fulfilled by 163 BC (stated); Baptism, Supper, Women inferred from Sydney Anglican ties
- [x] Pop-ups on pills: Commonly held by (people linked to that church/group), Often held with, bio beliefs and describing terms
- [ ] Research the new atonement options for people already in the app
- [x] "＋ Add a person" (admin, in People to Compare): look up on Wikipedia + Open Library, confirm the right person (book match helps), or save without checking when offline and "Check now" later. Saved people appear with a "to research" badge, their bio summary, books and source links, and travel in index.html / Export all / Import
- [x] "＋ Add a person" only adds people, never books: if the name is a book title (e.g. Africa Bible Commentary) it asks for the author, saves the person under the author's name, and keeps the book as a source ("Wikipedia (book)")
- [x] No double ups: names are compared loosely ("J.I. Packer" = "Dr J I Packer"), plus matching Wikipedia/Open Library records. Someone already researched isn't added again; someone already in the queue gets the new book/notes merged into their one entry. Old book-title and duplicate queue entries are tidied automatically on load (the old "Africa Bible Commentary" entry folds into Tokunboh Adeyemo)
- [x] Scholars & academics section (16 Oct): `data/scholars.js`; switch in Bios and Churches; Tov, Finkelstein, Pfoh moved there. Rule (Luke): the section is for academics whose work looks like scholarship, mostly non-professing or non-Christian; the wheel needs 3+ views on its topics (or Luke wants them there). Old note: Reference scholars (Luke, Oct 2026): a place for non-theologian scholars (e.g. Emanuel Tov, Israel Finkelstein, Emanuel Pfoh, checked 16 Oct, no views on the 18 topics, none known to be Christian): bio, books and a "scholar / not a Christian theologian" note, linked from the reading list and topic pages, but left out of the wheel comparisons. They wait in the research queue until then
- [ ] Each session: Claude checks the research queue (`added` in index.html) and researches those people properly (then they become full entries)
- [ ] Sync added people from phone to PC automatically (now: they save on the phone; Export all on phone → Import on PC). Later: GitHub sync
- [ ] LATER (Luke's idea): in-app auto-check for added people. The app fetches basic sources it can reach from the browser (Wikipedia article text, Wikidata, Open Library, and maybe church "what we believe" pages that allow it), scans for clear view terms (e.g. "premillennial", "cessationist", "complementarian", "believer's baptism"), and only places a view when 2 independent sources agree. Auto-found views marked "auto-found — check" (like inferred), with source links, for Luke to approve; everything else stays in the research queue for Claude. Watch for: many sites block browser requests, and keyword matches can be wrong (e.g. an article describing a view the person argues against)
- [x] Added Steve Gregg (Why Hell?) and voices his book names: Augustine of Hippo, John Calvin, Irenaeus of Lyon, Origen, George MacDonald, Clark Pinnock, F.F. Bruce (see RESEARCH_LOG.md / CHANGELOG.md)
- [x] Added David Guzik from the research queue (29 Nov 2026; see RESEARCH_LOG.md)
- [x] Added Eitan Bar (28 Nov 2026; see RESEARCH_LOG.md). Next: millennium view and an independent second source
- [ ] Luke: confirm which hell view Why Hell? assigns to Irenaeus (and anyone else), since the publisher pages don't list names. Gregg and Bruce are left unplaced on Final judgment (both undecided)
- [ ] Follow-ups for the new people: Origen's millennium (De Principiis 2.11), Augustine's Antichrist (done 16 Oct: Future individual, City of God 20.19), Gregg on Israel & the church, Pinnock on women in ministry
- [x] Added John Gill (26 Dec 2026; see RESEARCH_LOG.md). Next: check Gribben's article on his eschatology
- [x] Added Chuck Missler (27 Dec 2026; see RESEARCH_LOG.md). Next: check his book The Sovereignty of Man (Election) and his 1 Corinthians and Revelation 21 teaching (Lord's Supper, New creation)
- [x] Added Charles Stanley and Chuck Swindoll (28 Dec 2026; see RESEARCH_LOG.md). Next: Stanley on Gifts, Missions and Creation; Swindoll on Gifts, Missions and Creation (his books Flying Closer to the Flame and Insights on Romans)
- [x] Added Arnold Fruchtenbaum (26 Dec 2026; see RESEARCH_LOG.md). Next: check his study The Gifts of the Holy Spirit (MBS071, paid) to confirm Cessationist, and his Genesis commentary on the age of the earth
- [x] Added a Historicist option to Reading Revelation (26 Dec 2026): Gill and Calvin *(inf.)* placed. Next: follow up the leads on other people's Revelation views in RESEARCH_LOG.md (Storms, Lennox, Bruce, Stott)
- [ ] Add more pre-1900 voices (now: Darby, Augustine, Jerome, Aquinas, Calvin, Irenaeus, Origen, MacDonald, Gill). Still to add: e.g. Anselm, Luther, Wesley, Spurgeon — needs research
- [x] Data split out of index.html into `data/*.js` (topics, people, research, reading list, churches). index.html keeps the app code and saved answers. Works on the live site, offline on the phone, and when index.html is opened as a file on the PC (keep the `data` folder next to it)
- [ ] (ongoing) Academic-source research on scholars in pairs — pairs 1–4 done (Wright+Bock, Bruce+Pinnock, Athas+Skarsaune, Packer+Grudem; 4 placements); next pair 5 Walvoord+Gentry, ask Luke first. Rule from Luke: when an author's view has changed, use their own latest known words and note the earlier view. Pairs: (Wright+Bock, Bruce+Pinnock, Athas+Skarsaune, Packer+Grudem, Walvoord+Gentry, Storms+Ortlund, Adeyemo): journals (Themelios, JETS, Tyndale Bulletin, TMSJ, SBJT, BiblicalStudies.org.uk), OpenAlex/ORCID, faculty pages; CCEL for pre-1900 voices
- [x] Change log: CHANGELOG.md records every commit and every people/topic/data change; git history is the backup of index.html and its saved answers
- [x] Check the short topic intros and verse lists against sources (done 29 Dec 2026)
- [ ] Restyle (Luke to give direction)
- Note: "Link this file" now only updates the answers inside index.html and never its code, so an old open tab can't undo an update. After any update from Claude, reload every open Decision Wheel tab once.

## Research still to do (agents stopped earlier)
- [ ] Group 0: Chuck Smith, John MacArthur, John Walvoord, Darrell Bock
- [ ] Group 3: Tim Keller, Sam Storms, Matt Chandler, David Jeremiah
- [ ] Group 5: Kevin DeYoung, Rick Warren, John Lennox, Rebecca McLaughlin
- [ ] Group 6: Jonathan Cahn, Alistair Begg, John Mark Comer, Paul David Tripp, Dane Ortlund
- Rules: 2 sources per claim where possible; new authors need at least 3 topics with views that can be cited; researched people's views are fixed and have no conviction scores (only users have them)

## Person drop-downs
- [x] Target people picks highlight when fully shown (several at once), click again to remove; new picks: 3 most different, same end-times family, same church family, survey users. Era buttons show name over dates and count (16 Oct)
- [x] Target person (and every person drop-down) grouped: Survey users (current user first, rest A–Z), Ancient (pre-1900), Modern history (1900–2005), Modern (2005+), Research queue; A–Z within each. People active in more than one era go under the earliest

## Admin & security
- [x] Visitors: view everything, add/edit only their own answers (saved in their browser), send them to Luke by email/code
- [x] Admin (Luke): edit anyone, paste/import responses, delete, link file, export — unlocked per device with a passphrase
- [x] Admin passphrase set on the PC and saved into index.html
- [x] Passphrase is on the live site
- [ ] Sync admin changes made on the phone back to the master (now: Export on phone → Import on PC; later: GitHub sync)
- Note: the lock is on the app's screens; the real protection is that only Luke's PC / GitHub login can change the master file

## Done
- [x] Wheel (Stage 1 → 2, branch and inline styles, loop play)
- [x] Compare people: wheel compare, tendencies, heat map, grid, position map, family tree, unusual combos, labels & churches
- [x] Reading list with links to Koorong (AU), then Christianbook (US), plus free-to-read links
- [x] Bios tab, linked both ways with the reading list
- [x] Email survey (beliefs_survey.html) + "Paste a response" import
- [x] Answers built into the file; "Link this file" auto-saves into decision_wheel.html (desktop Chrome/Edge)

## Filling the blanks (plan agreed 27 Dec 2026)
- [x] Stage 1: label every blank (No single view / Not applicable / Not found yet)
- [x] Stage 2: sources for the 33 placements with none
- [x] Stage 3: authors with free writing: 30 placed, 15 left blank with a reason
- [ ] Lead: DeYoung's Daniel 9 sermon (1 Dec 2019) is audio only
- [x] Stage 4: historic voices: 35 placed, the rest left blank
- [x] Historic voices, second search (29 Dec): 8 more placed. Still blank: Jerome (5 topics), Irenaeus (2), Origen (1), Aquinas (1), MacDonald (12)
- [x] Period wording on Election for writers before the Reformation
- [x] Stage 5: thinnest profiles: 32 placed, 92 left blank with a reason
- [x] Stage 6: everyone else: 45 placed, 137 left blank with a reason
- [ ] Find own-words sources for the weak ones: Keller (Security, Supper), Chandler (Security), Wright (Millennium, Daniel 9), Sproul (Gifts), Piper (Revelation)
- [x] New layout, step 1: navigation, menu and Settings (off by default)
- [x] Colour themes based on the Lexie and Unmuddle apps
- [x] New layout, step 2: a wheel that can be read on a phone
- [x] New logo and tab icon
- [x] Reword 11 topic descriptions and fix two dates, each checked against a source (28 Dec 2026)
- [x] Topic pages: all 64 debate notes checked and linked; church lists corrected (29 Dec 2026)
- [x] Topic pages: 'verses used to support it' and 'verses critics raise' lists checked against sources (29 Dec 2026)
- [ ] Find a source on premillennialists who don't take the 1,000 years literally, then reword
- [x] Stronger sources for the Molinist description: CCEL (Molina, Hodge, Berkhof) (28 Dec 2026)
- [x] Added William Lane Craig (12 topics) and Kenneth Keathley (3); Keathley confirmed as a Molinist (28 Dec 2026)
- [x] Source links beside the 20 Baptism placements; heresy marker for Craig and Origen (28 Dec 2026)
- [x] Source links beside the 16 Women in ministry placements (29 Dec 2026)
- [x] McLaughlin on Women in ministry left blank: her article is only about marriage (29 Dec 2026)
- [x] Source links beside the 14 Election placements (29 Dec 2026)
- [x] Chuck Smith on Election: now "No single view", his own words (Luke, 29 Dec 2026)
- [x] Source links beside the 14 Revelation placements (29 Dec 2026)
- [x] Source links beside the 14 Final judgment placements (29 Dec 2026)
- [x] Source links beside the 13 Israel placements (29 Dec 2026)
- [x] Source links beside the 11 Gifts placements (29 Dec 2026)
- [x] Source links beside the 10 Daniel placements (29 Dec 2026)
- [x] Source links beside the 10 Antichrist placements (29 Dec 2026)
- [x] Source links beside the 10 Security placements (29 Dec 2026)
- [x] Source links beside the 9 Lord's Supper placements (29 Dec 2026)
- [x] Source links beside the 7 After death placements (29 Dec 2026)
- [x] Source links beside the 6 New creation placements (29 Dec 2026)
- [x] Source links beside the 6 Missions placements (29 Dec 2026)
- [x] Source links beside the 3 Creation placements (29 Dec 2026)
- [x] Pinnock on Baptism: now "No single view" (Luke, 29 Dec 2026)
- [x] Church-only guesses left blank: Adeyemo on Gifts; Athas, Skarsaune and Bruce on the Supper (Luke, 29 Dec 2026)
- [x] Seven more church-only guesses left blank: five on Baptism, Athas on Women, Keller on Security (Luke, 29 Dec 2026)
- [x] Keller on Baptism and the Supper left blank (Luke, 29 Dec 2026)
- [ ] Keller: read his article on the Lord's Supper if it can be opened
- [x] Keathley: Security checked against his own 2002 article (29 Dec 2026)
- [ ] Keathley: look for his other topics
- [x] Source links beside the 20 Atonement placements (28 Dec 2026)
- [ ] George MacDonald on the Atonement: Victory & restoration (inferred) or Moral influence? He refused to offer a theory
- [x] Source links beside the 16 Millennium placements; Swindoll's own words on the Rapture (28 Dec 2026)
- [x] Source links beside the other 12 Rapture placements (28 Dec 2026)
- [x] Better sources for the Rapture: Keller, Wright, Sproul, Packer (28 Dec 2026)
- [x] New layout: a page for each person and topic, with its own address and sources per view
- [x] New layout usability pass: search, welcome, described menu, tool bars, any person's wheel, Back button
- [x] Graph of how common each view is (Topics, Graph)
- [x] Sorting on Topics and People, with a count ring
- [x] New layout, step 3: simpler Compare
- [x] New layout stays off by default (Luke, 28 Dec 2026)
- [x] "Gap / other" option on Creation: Darby, Fruchtenbaum, Missler, Chuck Smith and Chandler placed
- [x] Piper moved from Old earth to Gap / other (inferred); Adeyemo stays Exclusivist with a note

## Admin
- [x] Changelog panel in the admin tools, read from CHANGELOG.md (27 Dec 2026)
