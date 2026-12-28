# Reading copy checks

## Release check · 28 December 2026 UTC

For current totals see [coverage](COVERAGE.md). Entries further down record checks at earlier stages of the edition.

### Local copy

- Exported the tracked tree at `9073e6b` to an empty directory outside the project. Installed the locked packages with `npm ci --offline --no-audit --no-fund` from the local package cache, using Node 26.13.1 and npm 12.2.3. No global installs. npm withheld the optional macOS file watcher’s install script. The production build with typecheck and library validation succeeded. All **166 tests passed** in both copies. The generated coverage and entire `dist/` trees matched byte for byte.
- Vite warns about the size of the main bundle. It includes the catalogue and search data (5.34 MB minified, 1.99 MB gzip in this build). The 178 files of readings load when selected. All 205 local art files decoded and their dimensions matched the credits. The browser does not need the research cache, external accounts or a remote service to display the local edition.
- The final desktop run visited 57 routes including every opening passage, all seven comparisons, all ten thematic paths, every month, the first and last sittings in Antony, the longest name and the credits. No failed requests or requests off the local origin in that run. Reopened the corrected Neophytos reference from inside the study. Checked 165% type and 200% line spacing in dark quiet reading, reload and a further eight pages at large type. Reviewed screenshots of the fresh and returning openings, the lamp, the two comparisons, a long book and the book index.
- Tested the three requested aliases, four further scripts or names, all seven filters together, both suggestions for short readings and return by keyboard. Confirmed separate places in the desert path and the year. An intentionally missing image, interrupted text, malformed response and late response after leaving the page were handled. Retrying the first chapter of Antony returned to the same line. In the final run axe-core 4.14.1 reported no violations on 28 light and 37 dark states under the selected WCAG A, AA and best-practice tags. These automated results cannot certify accessibility. Later reviews were desktop only, as requested.
- On disposable local shelves tested saving and reordering a life, passage and book, private note content, an independent paper bookmark, undo, export, preview, merge twice, explicit replacement and reload. Also restored into a separate browser context with its own reading route. A marked extract did not complete the book. Inspected A4 output for the four-page order for Antony, the twelve-page year and a one-page shortlist. The private test strings were absent from the PDF text.

### External references

The link checker is deliberately separate from the build. It reports any response needing inspection. The cumulative pass examined **3,248 distinct destinations** after stripping fragments and combining addresses shared by records. This includes credits and licences. Of these, 217 redirected. The original pass and additions had 564 review flags. The latest result per active address, including targeted retries, gives 2,705 without a flag and **543 requiring interpretation**.

| Latest check | Addresses | What the result means |
| --- | ---: | --- |
| HTTP 403 | 485 | 455 belong to the USCCB Bible. These passages received separate checks in the browser or against the indexed text during preparation. The closing pass opened John 9 and 11, Luke 9 and 23, Revelation 22, 2 Chronicles 20 and 2 Thessalonians 2. The other sites include academic and library services. |
| Rate limit | 42 | 11 HTTP 429 responses and 31 deferred to respect that limit. Consulted the available records during editing. |
| DNS or certificate | 9 | All six DNS failures and three certificate failures opened in Chromium. They include four CELT pages, two publications, the Korean journal record and the Lucca and Serbian Church pages. |
| Response needs a browser | 7 | Three Irish biography records opened in Chromium. The Stafford landing page needed a browser. The Georgian journal title triggered a keyword match. Project MUSE and JSTOR can require verification. Access to a preview can vary. |

No confirmed missing destination remained in this pass. A successful fetch does not establish the quality of an edition. Some links can still require verification, library access, a different network or a local search for the indicated words. For the Polotsk library’s change to HTTP see the note with the edition. In the fragment checks, 3,189 PDF page pointers were checked against file lengths. Viewer controls, unavailable copies and text highlights that could not be inspected automatically are outside that count. See further checks by work below. Counts are for this inspection, without a promise of future availability.

One passage in Deuteronomy still gave a refusal in Chromium. Verified the text against the indexed USCCB chapter and changed the link in the note on Chrysostom to [NABRE, Deuteronomy 29.1–5](https://www.biblegateway.com/passage/?search=Deuteronomy%2029%3A1-5&version=NABRE). Opened it from “Feet and shoes” and checked both the text and the return to the note.

The Cyprus government page for Neophytos returned a block notice in Chromium after an earlier successful retrieval. Changed the reader’s link to the [Department of Antiquities record in BYZART](https://historica.unibo.it/entities/publication/c422550d-9c8f-484e-ae97-f533f54c99d8) and checked that and the monastery history in the browser. The painting shows the archangels in the sanctuary. The painter’s inscription is in the cell. See the [edition note](editions/cyprus.md).

## External catalogue · 26 December 2026, UTC

This is a dated inspection. Current collection totals are generated in [COVERAGE.md](COVERAGE.md). The network check is separate from the local build. A response code alone cannot establish what an edition contains.

The pass covered 1,509 source records, including editions, calendar entries, individual chapters and other evidence. They used 1,491 different source addresses. Fourteen addresses served more than one item. For example, two different sons wrote Lives of Simeon of Serbia, and the same 1873 volume prints them both. Duplicate records for the same fasting and safety documents were consolidated.

Including art records and licence links, removing URL fragments and sharing identical requests gave **1,667 destinations**. The figures below use the last result for each address still in this pass. A skipped request is counted separately from a refusal.

| Result of anonymous request | Addresses | Further checks |
| --- | ---: | --- |
| HTTP 200 | 1,554 | Includes one JSTOR challenge. Its public preview shows the words in the section beginning on p. 379 of Laura Montoya’s autobiography. |
| HTTP 202 | 2 | Harvard University Press and the Catholic Courier opened in Chromium after loading. |
| HTTP 403 | 57 | The biblical passages and pastoral documents opened in Chromium. Other checks included the indexed WorldCat, CCEL and National Gallery records. Google Play availability for Faupel varies by country. A library record is supplied. |
| HTTP 429 | 6 | Checked browser pages, indexed publisher and museum records and the copies consulted in preparation. |
| Deferred after the host returned 429 | 26 | Checked separately, including the ICS and Orbis catalogues and individual Met records. |
| Connection, DNS, timeout or certificate failure | 22 | Checked by independent retrieval, browser, or indexed pages. Eight pages on Nicholas from the Church of Japan were available via the web index despite a local DNS failure. |

Of 117 redirects, 61 were Archive.org file deliveries and 51 Google Books regional redirects with volume and requested page preserved. Three university repositories handed off to their files. One Coptic Diocese link went to its content server. The State Public Historical Library of Russia redirected to an unencrypted catalogue page for Serbinovich. A warning and a separate HTTPS facsimile appear together in the book entry.

The one HTTP 404 in the original pass affected Syroyid on Theodosius. The new [DiVA file](https://www.diva-portal.org/smash/get/diva2:2025658/FULLTEXT01.pdf) returned 200 and matched both the consulted copy and the publisher’s open PDF byte for byte. Printed pp. 168–169 are PDF pages 178–179. Two publisher links were also shortened to their current product addresses.

### Inside an address

The check collected fragment destinations from the lives, Church evidence, editions, reading directions, accompanying texts, textual notes, practices and art. Repeated uses of the same anchor in the same source count once. A verse label and a highlighted phrase at the same location can both be present.

- All 1,187 PDF page pointers fell within the corresponding files. This checks physical page bounds. The printed locators and reading breaks were determined separately during preparation.
- All 579 HTML labels were present in the inspected copies or rendered pages. All 570 text fragments were located in the text, rendered page or public preview. Finding the words does not guarantee automatic scrolling. Browser support, verification screens and images that change the layout can affect that.
- Reopened all 48 USCCB Scripture addresses in Chromium. Added verse fallbacks and adjusted starts. A hidden heading in Psalm 113 gave way to a visible line. Rechecked 31 changed links at phone width. The English parallel for Laura Montoya can move after loading, so there is a search cue.
- All 178 local JPEGs matched their recorded width and height. The searchable registers link to the pictures, their sources and readings and to all 73 local text files.

### Repeat the checks

`npm run check` follows the internal references and updates coverage. `npm test` includes name collisions, individual Church records, ISBN check digits, file inventories, credits, passage associations and routes. An ISBN check digit only tests transcription. Use the linked record to establish the edition.

`npm run check:links` makes a fresh pass and writes local results in `output/links/all.jsonl`. It reports responses that deserve inspection and exits non-zero if any need review. `npm run check:links -- --resume` keeps previous attempts and checks missing or changed URLs. Use a short list such as `npm run check:links -- ell well art/blessing` to check particular entries in a separate log. The network script tests addresses. The page, anchor, rights and content checks above are separate editorial work.

Source pages, purchase options and catalogue holdings can change. Dates on individual records indicate inspection, without promising access from every browser or country.

## Additions · 27 December 2026, UTC

- At 1,514 source records the new destinations included two Oxford links for Dempsey on Alphonsa. The publisher returned a verification page. Checked the metadata and chapter description in the indexed Oxford pages. A Google Books record is offered too. Both new anchors at EWTN opened in the browser.
- At 1,554 source records there were 1,712 distinct external destinations including the credits. The 40 additions for [Antony’s letters](editions/antony-letters.md) included the photographs, a study of the Latin, two contemporary reviews of Rubenson, reference editions, Church history and scriptural parallels. Checked the conflicting Google Books publisher field against the imprints in the reviews. The 1995 translation is absent from the earlier study. The article by Shaw is restricted. Its description refers to the indexed abstract, checked against the author’s listing and the DOI record.
- Reopened 24 USCCB chapter addresses in Chromium for the letters, including one used earlier in this collection. All returned HTTP 200 there. Verified 26 combinations of a verse destination and a phrase on the rendered pages. Many of these pages return HTTP 403 to a command-line request. Also checked the preview of Brooks Hedstrom and the Fairacres listing in the browser. The bookseller for Chitty and the publisher of Vivian and Athanassakis returned 429 and a timeout respectively on the repeat pass. Both product pages had been inspected on direct retrieval earlier that day.
- Lisieux · 1,588 records and 1,746 destinations. Compared [the 1912 printing with the handwritten leaf](editions/lisieux.md), one exchange with Bellière against the photograph, and the Yellow Notebook with the French parallel. Five letters and the photograph opened from links on the reader pages. The archive’s own script reported a missing element on the letters. The texts were visible. The three ICS edition pages and both versions of the Langlois article opened in Chromium.
- For Gaucher in English, Google Books for 1987 gives 227 pages. [Horizons 17.1, pp. 176–178](https://doi.org/10.1017/S0360966900020065) gives 228. Used the identifiers and translator instead. The Columbia record indexed at [Open Library](https://openlibrary.org/show-records/marc_columbia/Columbia-extract-20221130-002.mrc%3A230316378%3A1461) corroborates the credit. Its URL timed out in the browser, so the public reference is the review heading at Cambridge (HTTP 200 in Chromium). The count for the reissue is the publisher’s. The heading is also evidence for the second volume of Clarke, 1988. No claim here depends on reading the restricted part of the review.
- [The Interior Castle](editions/interior-castle.md) · 1,616 records and 1,776 destinations. The additions include two impressions of the 1613 engraving, an English second edition for the gap in VII.iii, and two photographs of Teresa’s autograph. Checked the Spanish viewer’s selector values against its image numbers. In Chromium the 23 Scripture chapters used in the notes opened with all verse destinations and phrases present. Both ICS editions, the National Gallery, Rijksmuseum, Vatican declaration, Sulpitius and Monte Carmelo returned 200 in the browser. Scripted 403s at USCCB and rate limiting at ICS remain in the raw report.
- [Letters, Foundations and Way](editions/avila.md) · 1,654 sources, 1,814 external destinations. Of the 38 new destinations, three did not admit the checker and three ICS links were limited or deferred. Opened the three ICS records and Williams at Bloomsbury via the web reader. In Chromium, checked all three new Bible references including the verse and phrase pairs, and both language versions of María’s extracts at the correct heading. The English page initially displayed a browser check. The two Valladolid photographs linked from the reader differ from those offered to the right of the corresponding text. See the comparison in the edition note.
- [The letter from Gaul](editions/lyon.md) · 1,671 source records and 1,831 distinct destinations. Ten of the seventeen additions opened for the checker. Opened all thirteen biblical chapters used for the new notes in Chromium, including the five new addresses returning 403 to the checker. Matched the phrases to the numbered verses. Both Orthodox addresses opened with the intended passages. The remaining two 403s are Wiley and the Aberdeen portal for the Behr article. Checked the publication record in the index and read the article in the indexed Wiley PDF, including pp. 415–418. Both addresses presented a verification page to the local browser. Kept the access warning and put the freely accessible Cambridge article first.
- [Carthage and Erfurt](editions/carthage.md) · 1,708 records and 1,868 destinations. The checker reached 28 of the 37 additions. Eight of the other nine are USCCB chapters. Opened all fourteen chapters used in these notes in Chromium and checked the numbers and phrases. The ninth is Oxford’s record of Heffernan, checked in the indexed publisher record and against the existing print reference. Retained the access warning. Opened the Erfurt catalogue, discovery notice and all six leaves, compared the Latin with the images and checked the photographed page inside the library viewer at 134v. A missing style asset there did not prevent reading.
- [Diveyevo](editions/diveyevo.md) · 1,730 sources and 1,890 destinations. Of the 22 new destinations, 19 returned HTTP 200 to the checker. Chromium opened all four new scripture pages and two reused chapters and located the named verses, including the three chapters where the script received 403. Reached the three encyclopedia fragments and the paragraph on Nucha in Stepashkin’s diocesan article in Chromium. Compared the Russian book and sample against the linked PDF pages and viewed the source images behind all thirteen transcribed sections. The Russian State Library record opened in Chromium. The separate viewer returned 502 on two visits. The recommendation for the 1906 printing uses its catalogue record, marks access uncertain and offers a passage from the chronicle here.
- [Sviatohirsk](editions/holy-mountains.md) · 1,744 source records, 1,904 destinations. Fourteen additional destinations were checked, with fifteen browser anchor checks. Checked the page offset in each of the two 1874 instalments and the first 1893 instalment separately. The Russian manuscript and the later Paterikon are recommended from the records and the references in the editions, with the limits of access stated there.
- [A spiritual son](editions/spiritual-son.md) · 1,774 sources, 1,935 destinations including art and licences. Of 31 new destinations, 27 returned HTTP 200 to the checker. Chromium opened the Julian calendar and the three USCCB chapters for Psalms 26, 118 and 2 Corinthians 12 where the script received 403. Rechecked seven biblical pages and eight verse targets in the browser including both references to 2 Timothy 4. Checked the title, page limits and both signatures against the 1882 and 1883 scans. Feldman pp. 63–64 start at PDF page 7.
- Theophil · 1,784 sources, 1,950 destinations. The Synod’s [journal no. 38](https://sinod.church.ua/2014/01/15/zasidannya-8-travnya-2008-roku/) records the decision on local veneration. Checked the monastery’s account, the list of 2008, the later list of seventeen and the feast texts. Of 15 new destinations 14 returned 200 after redirects. Confirmed the spelling of the name in the commission’s list and 13 other anchor destinations in the browser. [Ivanov’s abstract](https://academic.oup.com/book/32966/chapter-abstract/278345997) was readable in Oxford’s indexed text. The direct link returned 403 to both the script and Chromium. It is marked uncertain and the [book record](https://books.google.com/books/about/Holy_Fools_in_Byzantium_and_Beyond.html?id=_KJn1QeKrt0C) with a library search is offered first.
- [Gaza](editions/gaza.md) · 1,819 sources, 1,985 destinations. Of the 35 new destinations 26 returned 200 to the checker. Reopened all eight new USCCB chapters where the checker received 403 in Chromium, along with nine chapters already in use. Checked the verse anchors, including both endpoints of 1 Corinthians 13.5–7. Checked the two OCA entries, the publisher of the two-volume English *Letters*, the contents of the first volume, Cerf, Optina, Ampleforth and Taizé. Oxford’s [book page](https://academic.oup.com/book/43722) returned a challenge to both the checker and Chromium. Compared the indexed abstract with the opening of [the preview](https://api.pageplace.de/preview/DT0400.9780192640345_A43698956/preview-9780192640345_A43698956.pdf) and matched the DOI and imprint. Access to the Oxford page is marked uncertain.
- [Theodora of Alexandria](editions/theodora.md) · 1,847 source records and 2,012 external destinations. Of 27 additions, 18 returned HTTP 200 on the first pass. The 709-page PDF of PG 115 returned HTTP 500 once, then HTTP 200 on a targeted retry. Checked the scan itself, including the two repeated leaves. The seven USCCB chapters refused by the checker opened in Chromium. Visited nineteen distinct biblical chapters for the notes, including earlier sources. Checked the manuscript viewers against the page labels and the BnF catalogue. For the attribution to Menas see the qualification in the edition note. Academia.edu returned a challenge to the checker.
- [Simeon the Elder, Theodoret and the Syriac Life](editions/stylite.md) · 2,110 source records, 2,270 destinations. Of the 79 additions for the Syriac Life and Ephrem, 29 gave HTTP 200 to the checker and 50 returned 403. Chromium confirmed all 60 verse targets in 56 chapters for both parts of the study, including the 48 new biblical pages refused to the checker. The other two challenges persisted in Chromium. [The Walters](https://art.thewalters.org/object/48.1939/) identifies the pilgrim token with the Elder in its indexed text. Confirmed museum data and licence at Commons for the [frontal](https://commons.wikimedia.org/wiki/File:Syrian_-_Pilgrim_Token_from_the_Shrine_of_St_Symeon_-_Walters_481939.jpg) and [oblique](https://commons.wikimedia.org/wiki/File:Syrian_-_Pilgrim_Token_from_the_Shrine_of_St_Symeon_-_Walters_481939_-_Three_Quarter.jpg) views. Read Mary Boyce on [fire](https://www.iranicaonline.org/articles/atas-fire/) in the indexed text. Verified the [Seattle introduction](https://depts.washington.edu/silkroad/exhibit/religion/zoroastrianism/essay.html) as an alternative. Both challenges signalled in the notes and source data. Verified the open-access PDF from the [Schwabe volume](https://doi.org/10.24894/978-3-7965-5311-0) in Chromium, since the repository link for Massa’s chapter presented a challenge.

### Evagrius · 27 December

The resumed check covered twelve new destinations. The script received an empty HTTP 202 from Semantic Scholar. Chromium opened the Stafford record at the canonical article URL with a 200, title, journal, author, DOI and expandable abstract. The publisher’s full article is not promised. USCCB chapter and verse targets in Psalm 66, Ephesians 2 and Acts 15 opened in Chromium, including the two chapters refused to the script. Checked the four text fragments in the two HTML books of Evagrius and the file pages against the two scans.

In Chromium opened the five readings at 320, 375 and 1280 px including large dark text at the smallest width. All eleven Greek panels and eleven notes at each width. Inspected the Communion, distance and letter screens and the A4 output for text and empty pages (five jobs, nine pages).

### A hymn for Symeon · 27 December

All seven added URLs opened. Lund’s article download is an attachment. The reader uses the same journal’s PDF viewer to open the desired page and offers the file separately. The copy retrieved by the viewer matched the direct download byte for byte. The static page checker cannot see inside the viewer. Checked file pages 4, 6, 8–9, 11–12, 14–17 and 19 in the article and followed all eight reading links in Chromium. Verified printed page number, strophe headings and preservation of the reading after closing each tab.

Checked all eight stops, book and local reading at desktop and phone widths, the five parallel panels and five notes also in large dark type at 320 px. Inspected three A4 jobs (guide, local reading and external directions).

### Reading in the journal or downloading a file · 27 December

Checked HTTP response headers for 273 previously available file URLs using GET with cancellation after the headers. This included a sample of four from Internet Archive and the other previously successful sources identified by the PDF and binary content types. All 273 responded with HTTP 200. Twenty-five were marked as attachments. One more was sent as a generic binary file. Browsers can also be configured to download any PDF.

- For eleven further articles opened each publisher’s own viewer in Chromium, including all 18 cited locations at 375 px. For links whose underlying file address changed, compared the downloaded document with the inspected copy byte for byte. The physical page can differ from the displayed label. The Slavistica Vilnensis viewer opens at file page 3, labelled 133, with the outline out of the way on a phone. The journal links offer the file separately. Together with Lund’s viewer there are 29 page references inside these HTML viewers, checked separately from the static PDF audit.
- The ByzRev viewer displayed an access challenge. The direct article still downloads and is labelled accordingly. Kept the direct addresses for sources with no verified alternative. Added a file page to download links, directions and paper references, including the distinction between printed p. 151 and file p. 168 in Andrew Roach’s essay.
- All 18 newly added URLs responded successfully to the link check (2,300 distinct destinations in the project at this stage). Checked twelve readings and their reference panels in Chromium at 320, 375 and 1220 px. Reviewed the locators in the printed output for Sava, the Korean women and Scholastica.

### The Greek Life attributed to Antony · 27 December

Checked 27 sections of A, Latin §§13–15 and four extracts in X against the printed pages. Followed the four Vatican links to the related text in Ott.gr.1 in Chromium. The two-up viewer requests 4v/5r, 6v/7r, 7v/8r and 8v/9r. Inspected the manuscript leaves as well as the 1908 apparatus. For the placement of the three Amens on 8r and the cautions about the witness labels, see [the editorial record](editions/stylite.md).

The incremental check reached 2,309 distinct destinations, including four manuscript views and five additional biblical chapters. Four of those chapters returned 403 to the automated check. Opened all 14 biblical chapters used by the new notes and checked 31 targets in Chromium. All passed there. The chapter numbers on the direct links refer to the edition actually opened.

Tested 20 local readings at 320, 390 and 1280 px with notes and original languages expanded, plus 21 views of the book and selected sittings. Checked the 15-step reading order and nine ways past difficult material at 375 px. Corrected a repeated letter in three witness headings and the label for non-consecutive page numbers. Printed all 20 passages to A4 (31 pages before those small changes). Rechecked the book order and the Latin on A4 and §28 on US Letter. Production build and 102 tests passed.

### Symeon · 27 December

Alongside the readings above, checked the two Panir texts, the four disputed documents in Torrey and the reply to Eudocia. See [how the witnesses differ](editions/stylite.md). For the calendar, inspected Vat. gr. 1613, p. 2 and the 1727 print, p. 4. The first chronology I tried opened through a direct request but returned a challenge in Chromium. The link used here opens the right row in the table preceding Evagrius.

The three commemorations opened in Chromium. Checked the selected paragraphs in the OCA, the lines in the two calendars, the painting, Greek and notes. Reviewed 24 views across 320, 375, 768 and 1240 CSS pixels, another 15 with the original text and notes open, and A4 and Letter output. In a clean profile, notes on four sittings remained in place after saving and finishing seven other readings and reloading. The four books stayed unfinished with independent places. At 2,186 records there were 2,350 destinations in the link ledger.

### The two friends · 27 December

[Oration 43 and Basil’s readings](editions/cappadocia.md). The rolling check now covers 2,396 destinations. Verified the Persée review in Chromium following a name resolution failure in Node. The Cambridge text fragment identified the article but failed to move to the note in a fresh tab. Replaced it with the publisher’s own #fn76 and checked the visible number. Looked up biblical verses and their targets in the USCCB text, including the chapters that rejected the automated client. Verified the positions of the Greek words in the page images as well as the section spans.

Chromium followed all 31 sittings and the optional way past the accounts of illness. Reviewed 123 local views with notes, intervening text and Greek expanded at 320, 375 and 1280 CSS px. Replaced the repeated full title above the oration with the movement. Printed all 41 readings to A4, 84 pages in all. No empty or token last pages. A phone test showed that scrolling to one of the note buttons in a long passage could move the reader far from the intended place.

### A note without losing the line · 27 December

At 390 px, using a note button several screens away had moved the bookmark out of the Greek of §20. Added controls on a tap in the text where the margin is too narrow or quiet reading is on. Wrote a Greek note, followed another reading, marked it and returned through the book on a wider screen. The original paragraph was expanded and the saved character in its line came back within 0.25 CSS px.

Exercised Chromium’s touch emulation at 320, 390, 768, 1024 and 1260 px. Checked dark, quiet, the largest text and spacing, selecting words, edition and dictionary, closing, scrolling and print media. Changing both sliders to their minimum kept that line within 0.3 px. Rechecked the shorter dictionary prompt and searched for *nepsis* on the smallest layout. This does not simulate every phone keyboard or its effect on the visible viewport.

### A correspondence · 27 December

Walked the 19 readings from the collection in a fresh Chromium context, writing notes in both authors’ letters and marking them read. Reloaded at each of these points. Both notes and marks persisted, all three books stayed unfinished and the last link took the reader to the right sitting in the oration. Repeated after simplifying the bylines and keeping “Letter 115” together on a small screen. The test in scripts/cappadocia.test.ts checks the contents and route independently.

Checked 48 views across 320–1240 px, then 57 with notes and parallel texts open. Rendered 25 readings on A4, 47 pages. Rechecked all 2,101 reading pages, 419 books and 134 lives for overflow at 320 px, dark, type 165%, line spacing 215%, opening folds in the text. No overflows or page errors recorded. Inspected the three USCCB links in a browser where the network check had a 403. Edition notes and page numbers in [Two friends and their readers](editions/cappadocia.md).

### The Five Theological Orations · 27 December 2026

Matched ranges in 50 readings to the printed pages and checked that the 115 sections occur once, with the additional working translation at 30.6. Examined source images for the differences recorded in [the edition notes](editions/cappadocia.md). The 93 source records added here include links to 55 chapters of the Bible. Followed the verse links in Chromium, including repeats where the automated HTTP request was refused. Checked the Greek pages, poem locators and both publishers and libraries separately. The link log now has 2,508 distinct destinations and 417 entries requiring review by means other than that first automated request.

Chromium at 375 px followed 50 sittings, 116 text sections, 84 notes and both optional short cuts without recording those as completions. At 320 px, dark theme, 165% type and 215% line spacing, opened the 104 notes and Greek passages on the guide readings. All 51 views fit. Shortened a byline and moved the notice of the new translation to the one reading where it applies. Saved a note part way through the Greek at 30.6 and reloaded. The original re-opened at the same letter and vertical offset. Returned through the book at 1,348 px within 0.32 px of the offset. 50 A4 prints, 110 pages, no empty or unusually short first or last pages.

### Gregory of Nazianzus · Oration 42

The 1894 translation, page targets and six parallel passages were checked as described in [the edition notes](editions/cappadocia.md#the-farewell). The 21 new destinations include 17 chapters at the USCCB. Chromium returned those chapters with the verse identifiers even though the link script received 403 responses for 16. The other five, including both ancient historians and the second copy of the English, returned 200 in the link log. Total 2,529 destinations, 433 flagged by that script.

The guide at 375 px opened all 27 sections and 27 notes across the 12 sittings. A screenshot of sitting six shows the note about the risk of a wrong reading before the English. Checked 13 views at 320 px in dark mode with the largest type and spacing, all notes and Greek passages expanded. No width overflow or script errors. Printed all twelve to 24 A4 pages in Chromium. No empty pages or very short first or last pages. Build and 114 tests passed.

### A testament and two letters

The six links into Vat. gr. 463 open three double pages in Chromium. The last opening initially showed a grey rectangle while the manuscript loaded. Allowed the image time to arrive, checked the leaves and added a note on each link indicating the correct side of the opening. The manuscripts remain at the Vatican Library. For the readings beside the printed text, see [the record of the collation](editions/cappadocia.md#a-will-and-two-letters).

Seven stops, 22 sections, 17 notes in the will. Tried the new readings, including the letters, with Greek and notes expanded at 320, 375 and 1280 px. A4, 8 files and 12 pages. An internal link in an edition note failed the check on the printed bibliography. Moved the link to the introduction and added an explicit check for literal markup in that field. 122 tests pass.

### On His Own Affairs

27 December. Chromium traversed 21 readings and checked two directions within the guide. All 45 passages, each with Greek and a marginal note, opened at 320, 375, 768 and 1280 px including 165% type at 320. The rendered order test caught literal link syntax in a cue. Moved the link into the note and gave the cue the Greek line numbers for paper. 21 A4 documents, 44 pages checked for text and page balance. Tested the two complete autobiographical poems for continuity, locators and Greek numbers independent of English line breaks. All 123 tests passed.

Of 11 new web addresses, seven USCCB chapters returned HTTP 403 to the scripted checker. The chapters in question were 1 Samuel 2, Mark 7 and 11, Matthew 23, Genesis 19, Amos 5 and 1 Corinthians 7. All 42 chapters in the comparison round returned 200 and the requested verse targets in Chromium. See [the edition record](editions/cappadocia.md#on-his-own-affairs).

### Cledonius and Nectarius

27 December. [Three letters](editions/cappadocia.md#theological-letters) in 14 sittings and 37 sections. Compared 6,193 English words with the print. Of 13 new addresses only Numbers 12 returned 403 in the scripted audit. The check in Chromium reached verse 7 and the other targets across 38 Bible chapters. Checked the links between poem and letter at 390 px. Back and reload preserved the line in the open note. Forward returned to the open Greek, with neither reading marked complete. Checked the readings at 320, 390, 768 and 1280 px, then repeated Letter 101, seventh sitting, and On His Own Life, twelfth sitting, after adding a note and a link. Fourteen A4 documents, 28 pages. Build and 124 tests passed.

### In Defence of His Flight

27 December. Eight new addresses, five returned 200 and three returned 403 to the script. Checked all the verse targets in the browser, including Jeremiah 1, Exodus 4 and Proverbs 4. The six [extracts](editions/cappadocia.md#in-defence-of-his-flight-to-pontus) and related passages in On His Own Life opened with notes and Greek at widths of 320, 390, 768 and 1280 px. A4, six readings and 13 pages. Checked the titles, the breaks in section numbering and the change to a singular verb at §116. Build and 125 tests passed.

### Two leaves for January

27 December. All seven new addresses returned 200. Checked the viewer against its manifest, the headings on pp. 294–298 and 349, the painter names at the side and the text against pp. 84 and 136 of Albani’s second part. [Readings and qualifications](editions/cappadocia.md#two-leaves-for-january). The notice on p. 297 is under the fourth of January. Leave the two modern recognitions of Syncletica on 5 January.

24 browser views at four sizes with notes and parallel texts open. On paper the picture was often separate from the credit for the text and the question. Changed single readings with a landscape plate so there is room to study both sides of the image. Tested the four notices in English alone and with the Greek open, A4 and US Letter. All 16 documents had two pages with the miniature and reflection together. Build and 126 tests passed.

### Gregory of Nazianzus and the references at the end of a study

27 December. Checked the two January dates and Benedict XVI’s alternative year of death. McGuckin’s publisher lists 436 pages for ISBN 9780881418644. The Salamanca catalogue describes the 2001 book with xxviii and 433 pages. The listing in Books follows the publisher, without directions by page.

Checked the seven new sections and source notes at 375, 768 and 1280 px. Repaired an exposed link in the closing suggestion and added checks for every life. Revisited all seven notes at each width and tested nine trips into a reading and back. Tested the 69 connected routes at 320 px with largest type and line space, including 150 expandable notes and 2,062 paragraphs. 24 axe checks at two widths with no violations reported.

Printed all 136 studies to PDF. Thirteen ended with under 520 characters. The two recommendations now stay together with their author, edition, access and the other life’s first passage. Checked both headings on the last page of every PDF on A4 (317 pages) and Letter (330). No empty page and no remaining last page under that length. Read the print for Gregory, Ilia and Mary MacKillop. Added a regression test for both references on every life. Production build and 128 tests passed.

### Ecclesiastes IV

27 December. [Text and editions](editions/nyssa.md#fourth-homily-on-ecclesiastes). All 4,373 words of the working English with Greek for each section. Checked all nine Greek columns against the printing. Ten of the eleven new addresses returned 200 to the script. Psalm 7 returned 403 but opened at verse 15 in Chromium. Visited the verse targets in thirteen chapters. Verified Genesis 1.26–29 in the HTML after a browser 403. Checked the headings and redirects of the two CiNii records, Google Books, and the journal article’s second section.

Chromium opened all 11 sittings, 27 sections and 16 notes. Tested the 14 readings and five earlier passages with the new links at 320, 390, 768 and 1280 px with all notes and Greek open, then repeated 16 checks after editing. 14 PDFs on A4 and 14 with Greek on Letter. Checked the contract and the wine-pourers in print. 58 pages, no empty page. Production build and 129 tests passed.

### Meletius at Constantinople

27 December. [Edition and cautions](editions/nyssa.md#funeral-oration-on-meletius). Checked the funeral speech in two languages, five pages of English and seven Greek columns. Compared the alternative translation, edition details and catalogue entry for the recording. Eight new destinations returned HTTP 200 to the script. Hebrews 9, Exodus 13 and Psalms 116 and 124 returned 403 to it. Checked verse targets in 30 chapters in Chromium.

Followed all nine sittings, 23 sections and 16 notes. Checked the two shorter readings, the nine main readings and the corresponding sittings of Gregory of Nazianzus’s poem on desktop at 1280 and 1440 px with notes and Greek open. Inspected the gallery of editions, the psalm, the procession and the historical note at enlarged type in dark mode. 11 A4 documents, 20 pages, no empty page. Production build and 130 tests passed.

### Meletius at Antioch

27 December. [Witnesses, interpretation and editions](editions/antioch.md). All six columns in Greek checked against the scan. 2,656 words of English, 24 sections. Checked the publisher’s particulars, the page range in the Wisconsin entry, the two church histories and Barry’s account. Six of seven destinations returned HTTP 200. The journal returned 403 in the script and the browser. Confirmed the abstract through Crossref and the indexed journal page, marked access uncertain, limited the claims to that abstract. Chromium reached the selected verses in 16 chapters.

An editorial link in directions appeared unparsed in the printed order. Moved it into the pause and checked for other occurrences. Chromium followed all eight sittings. Inspected the carriage and the naming, the note on the distance between the two cities and the print on bereavement. Ten readings and four with related links at 1280 px with dark appearance and large type and 1440 px with default settings. 10 PDFs on A4, 18 pages. No empty page. Production build and 131 tests passed.

### On the Soul and the Resurrection

27 December. [Text, collation and route](editions/nyssa.md#on-the-soul-and-the-resurrection). Matched the whole dialogue and the two chapters on the beginning of life to the English printing. Checked 68 Greek extracts against PG 46. The volume’s contents, n. 1, resolve the attribution of the individual translations. 45 new destinations on the first pass. The USCCB verse links, including those refused by automated checks, were checked in Chromium. All 83 different numerical anchors used in the new files were present. The two Oxford DOIs have a verification barrier. Limited the references to published abstracts and bibliographical details, labelled access uncertain. Checked the plate and its notice in the 1851 preface, the offer of a modern translation, the distributor’s entry for Silvas and the two chapter numbers in Wilson.

Desktop only. All 58 stops, 215 sections and 103 notes, all seven jumps. Checked the nine independent readings and all stops with notes and parallel texts open at 1280 with enlarged type in dark appearance and at 1440 with default type. Six selected visits in a separate context. Wrote two notes, marked the last sitting and an extract, reloaded and confirmed independent notes, marks and resume position. No mark against the whole book. Reviewed illustration, sources, notes on disability and the Greek, imposition of the illustration on paper and chapter headings. 67 A4 PDFs, 137 pages, none empty. Production build and 133 tests passed.

## The two evenings in the Life of Macrina

27 December. [Editions and comparison](editions/macrina.md). 34 bilingual sections in ten sittings. Seven further short visits, one paragraph of Basil and three poems with the Heidelberg manuscript image. Confirmed the Greek, page and verse destinations against the editions. The United States Conference of Catholic Bishops serves the Bible text in Chromium while declining many automated requests. The alternate Corrigan edition uses the Google Books record. Its title, translator, publisher and ISBN agree with the publisher’s listing. The date of death in its description should be disregarded.

Walked from the essay to “Whose hand?”, from there to Lampadia and back to the open note. Opened the references from the comparison with Monica. Inspected all ten sittings and 12 short readings at desktop sizes of 1440 and 1280 px with notes and Greek expanded, including enlarged type and extra leading. Reviewed screenshots. In print the last credit had a page to itself. Shortened a repeated citation, kept an isolated credit with the preceding text and checked all 62 locally readable first passages again on A4 (88 pages), as well as the 22 readings above (53 pages). Corrected literal paragraph escapes in two notes on Benedict. The build now checks editorial copy for these. 135 tests passed.

### The return to Nyssa

28 December. [Four letters](editions/nyssa.md#four-letters), 4,953 English words in 24 sections with Greek and a note throughout. Compared the two old editions and the different orderings. All 13 additional web destinations returned 200. Also checked the original NPNF and PG pages, the footnotes on the two possible recipients and the modern publisher record. Silvas is a recommendation for borrowing. The passages come from the older translation.

Opened all four letters and the book at 1440 and 1280 with Greek and notes, including larger type on dark. Corrected repeated titles on readings and the loss of paragraph breaks in three introductions to books. Repeated the desktop checks. 14 A4 pages, no empty sheets. Inspected the printed commentary on the neighbours passage beside the words about hatred.

### A place beside God

28 December. [The Life of Moses](editions/nyssa.md#the-life-of-moses), 36 sections with both languages and notes. Checked the scripture identifiers on the chapter pages and the psalm numbering and pages in NETS. Of 17 new destinations, 11 returned HTTP 200. Six USCCB chapters gave 403 on the automated repeat. The individual verse checks had succeeded. Kept those links. Reviewed the Paulist ISBN beside the bibliographical record and used the latter for both translators.

Opened every selection at 1440 and again at 1280 in dark with enlarged type. Expanded the originals and the notes, checking language, width and internal links. Inspected the view of §235 with its textual note and the Greek of the two psalms. 22 A4 pages, none empty. Checked the print of §§235–239. 138 tests.

### Basil and the wrong letter

Four letters, 2,324 words in English. [The Greek columns and the English pages](editions/cappadocia.md#the-two-gregories). Seven new web destinations returned HTTP 200. Checked the verses in Sirach, Isaiah, John, Philippians and Matthew in a browser. At 1440 and 1280 the notes and all Greek sections fit. Inspected the “to you” note on screen. Eight A4 pages. The closing panel on the shorter of the letters shares a final sheet with the edition credit. Its action originally repeated the heading of the panel. Changed the action to name the life, checked the result on Basil, Gregory and Macrina and followed the link on both desktop sizes. 139 tests.

### Gregory’s garden and Olympias’s commission

28 December. Gregory’s first reading is now the complete bilingual section in the arbour. Rechecked the p46, p47 and p49 anchors and δρομεύς at col. 980 B. The new study leads to the sources of the dialogue, the letters, Moses, the sermons and the dispute with Basil. Five new destinations returned HTTP 200, including the complete bilingual volume of sermons from SBL. Checked the publication details and openings for Gray and Meredith separately from recommendations to borrow the books.

Opened all 13 sets of marginal notes on the two lives at both desktop sizes. Followed the two readings added from Norris and checked PDF locators 15, 20, 57 and 67 in the links. Reviewed the paper layout of both studies, four readings and three books. 14 A4 pages.

### The two outstretched hands

28 December. [Homily 50](editions/antioch.md#homily-50-on-matthew). 3,701 words with Greek and notes in 29 sections. All five new source links returned 200. Visited the Bible chapters in a browser, including Matthew 9.13, and compared the two sets of section numbers and the odd pagination in PG 58 directly with the scans. Checked the seven sittings, two extra visits and John’s first reading with enlarged Greek in the dark theme and standard type in the light theme. Inspected the note on the speaker and the Greek passage about silver. 20 A4 pages in ten files. On the sixth sitting the credit and the question have a short page to themselves.

### The correspondence with Olympias

28 December. [The three orders and the variants](editions/antioch.md#letters-to-olympias). 17 letters, 39,215 words in English, 556 passages. Rechecked all 294 distinct verse targets across 131 USCCB chapters in a desktop browser. Of 99 new addresses, 72 returned 200, 26 USCCB chapters returned 403 to the automated checker. The University of Divinity repository supplied the PDF of Mayer’s chapter on the first visit (HTTP 200, read pp. 211–225). Later requests met a name lookup failure and a refused connection. The link is to the checked PDF. If the repository is unavailable, see *Men and Women in the Early Christian Centuries*, Early Christian Studies 18, especially pp. 221–223.

Visited all 64 sittings at enlarged type. Opened Greek and notes in every section. Checked the order and absence of overflow. Also checked the nine short visits and the end in both desktop settings. Separated the licence for the Greek text from the credit for Stephens. Checked the eight marginal notes of the revised study in both appearances. Printed two sittings, two short readings, the study and the book. 26 A4 pages.

28 December. [The treatise on harm](editions/antioch.md#on-harm). 11,775 words, 178 aligned sections and 178 notes. Verified all 163 distinct anchored verses used here across 86 chapters of the USCCB edition in the desktop browser. The automated check added 25 destinations, 12 with HTTP 200 and 13 USCCB challenges. Checked the 17 sittings in the production build with both kinds of note open, larger type and spacing, plus the book, four short visits and the end of the work on light and dark desktops. Printed the book page, §§4 and 17, the passage at the gate and the answer to the king. 16 A4 pages.

28 December. [On Eutropius](editions/antioch.md#on-eutropius). All five sections in six sittings, two independent readings. 2,968 English words and 44 passages in each language. Opened all the notes and originals at large type in the desktop browser. Checked the book, two excerpts and selected sittings in both themes. Inspected A4 output from the book, both excerpts and two sittings, 12 pages. Of 14 new link checks, 10 returned HTTP 200 and four USCCB chapters returned a browser challenge. Verified all 31 anchored verses across 28 chapters in the browser.

### Reading the preacher · 28 December

[John’s study](editions/antioch.md#reading-the-preacher), the two additional passages on the meals and the synagogue and five book entries. Compared the selection in English to the Greek in print and the linked searchable file. Used Barry, p. 78, for the dates of the exiles. The account of 26 September 2007 gives 406 for the journey already under way in John’s letters in 404.

The check added 17 addresses. Sixteen gave 200. Wipf & Stock gave 429 on the repeat request. Opened the Wilken product with ISBN in Chromium, together with the three Posen Library pages and the Meyer record. All five gave 200 there. Checked the older text and page anchors against the working copies. Reviewed all nine source notes in both desktop themes, 18 views including two life pages and five books, and the same nine routes on paper, 18 A4 pages. Corrected doubled headings in two second readings. Typecheck, production build, 146 tests.

### Olympias and Sergia · 28 December

[Two Greek texts and working translations](editions/olympias.md) with 4,348 and 2,868 English words, counting the titles. Four manuscript views checked in Florence. For the Paris rubric see the print and the catalogue. Of 23 new addresses 18 returned HTTP 200 and five USCCB chapters gave 403 to the script. Checked the 49 distinct verse targets in a desktop browser. The additional Romans 6.3 link in the study also opened on the intended verse.

Checked all 24 sittings, the 58 Greek sections with their notes open, all seven shorter visits, the two books and twelve sources in the study in each of the two desktop settings. 34 print documents, 62 A4 pages. The reading copy includes the authorship question, two different readings of the silver inventory and the uncertainty at the end of Sergia §8. Build and 150 tests pass.

### Final desktop review · 28 December

A fresh local preview requested no resources off site while visiting the main pages. First content appeared at about 200 ms in one Chromium run over loopback. The large JavaScript file includes the editorial content and indexes. The source texts themselves open on request.

- On an isolated shelf, saved a book, a passage and a life. Checked undo, non-Latin text, a literal closing tag, a separate bookmark in a paper volume, ordering and the return to a long reading after reload. Exported the result, changed a note and added a fourth item. Preview left the data unchanged, merge retained both notes and the fourth item, repeating the merge produced no duplicate. Explicit replacement on the test shelf restored the original export exactly. Text extracted from its A4 list contains neither the sample note nor the page marker.
- All names checked against their first readings and recommended books. Keyboard checks in Chromium included Therese, Moses the Black and Iuliania, with the short names also checked in Russian, Greek and Korean. Escape clears the native search field, then dismisses the dialog and returns focus. Seven simultaneous filters gave Alphonsa, Euphrasia and Mariam Thresia. Followed the first result from each five-minute invitation, returned with the filters intact and saved the specific reference from a library choice.
- A–Z now jumps by initial to a whole entry. At first it clipped the line above a title. Checked the corrected position in light and dark, including 165% type and 215% spacing. Checked the three book lists and browser Back. A guide with any external sitting stays out of the new local list. The shorter form of the Life of Ioannikios is labelled and counted separately as a reading order.
- axe-core 4.14.1 found no violations with the specified WCAG A, AA and best-practice tags on 28 light and 37 dark desktop states. These included the catalogue, source and import dialogs, large lists, the first evenings and three comparisons. Automated checks have limits, especially for the meaning and reading order of a long document.

### Josephine Bakhita · 28 December

Checked the [notebook and the published recollections](editions/bakhita.md). Four more books, five more readings and a revised study. All 14 additional addresses returned HTTP 200. The journal’s own HTML and download sometimes substituted a block page even on a successful status. The published copy at Cadmus matches the rendered journal PDF on all pages after the cover. Followed the two links from the finished reading in Chromium and confirmed the passages on PDF pp. 474 and 5 by eye. Checked the words at Romans 8.14–15 and 17 and 1 Corinthians 10.16–17, including the fragment names in the HTML. Initial requests to the verse pages received connection checks.

Opened the seven marginal notes at 1440 and 1280. Reviewed the study, six reading pages and five books at 1360 and 1140 in the two palettes including enlarged type, and 12 A4 documents. 153 tests passed.

For a printed study, expand **Sources and further reading** to include the evidence, the annotated books and the picture credit. With it open, the Bakhita, Antony, Macrina, Palamas and Elizabeth studies used 35 A4 pages. Giving the bibliography a separate print style reduced this to 25, without changing the study type. Reviewed long entries, fine rules, the page break by the lamp references and the further reading.

### From the cloak to the Eucharist

[Martin of Tours](editions/tours.md) · 97 pairs of English and Latin passages with a note at each, in 42 sittings. The age at baptism, the conflicting chronology of the trial at Trier and the words of the prayer in III.12 each need a distinction between editions. The last sentence of the letter to Bassula is bracketed in Halm. The new text checks follow the printed page references in both series, including the second set of images of pp. 158–159.

Opened the Amiens reading and every sitting in the three books in Chromium, light at 1,360 and dark with enlarged text at 1,140. Expanded the Latin and notes and measured for overflow. Inspected the dream, the longer prayer and Trier, then all six marginal references at 1,440 and 1,280. Eleven print routes. Replaced generic chapter directions with the questions on the two new printed plans. The final 29 A4 pages included all 23 questions in the Dialogues in three sheets. Reviewed the pages, text extraction and breaks. The link review queue stayed at 565 after 51 additional destinations. Build and all 158 tests passed.

### In Kwethluk

See [the source distinctions and limits](editions/kwethluk.md). All eleven new addresses returned HTTP 200. Confirmed the individual words and verse targets in Galatians 3, Mark 5 and Acts 9 in the desktop browser. The thesis abstract opens, with access to the PDF marked uncertain. No use of uninspected pages.

At 1,440 and 1,280 opened all six notes and inspected the study and family history. At 1,360 and 1,140 checked the first reading, the related visits, books and both new guides throughout, in light and in dark with enlarged type. Checked 13 A4 documents. Brought the supporting references for 43 external readings up to the question itself. Opened all 43 at both desktop settings and printed six including the final reading of Olga’s office.

### The sermon on peace and the chapters on prayer

- [Gregory Palamas](editions/palamas.md) · 13 sections of the sermon and three chapters, all in Greek and English, with 16 notes. Five sittings and three. The notes distinguish a change in the text of the sermon from a difference in the wording of Hebrews. Checked the two processions, alternate dates and a letter’s place in the history of the Life. A publisher’s sample and a free account of the contents of Russell’s volume accompany the loan record.
- 46 desktop views including all eight sittings, in ordinary type at 1360 and enlarged dark at 1140. Opened Greek and notes, checked overflow and inspected expanded captures. Checked 20 passages of Scripture including the Greek psalm, English Psalm 34.9, Matthew 5.4–8 and Isaiah 40.31. Isaiah appeared with the right anchor despite an HTTP 403 response. The journal returned a 200 challenge page in a desktop viewer for the Greis review. The publisher’s direct PDF opened in the separate retrieval. Labelled its access uncertain and replaced the viewer. Checked the alternative scholarly catalogue for the 2020 hardback. All 160 tests pass. 3,183 external destinations, 208 redirects and 565 for review.

### The mountain and the city

- [Transfiguration and Philotheos](editions/palamas.md#the-city-and-the-mountain) · 3,689 English words in nineteen paired sections and 548 in two extracts, 21 notes. Compared columns 424–436, 617–618 with the Jerusalem volume at the missing lines. Distinguish the texts read here from the OCA abbreviation, modern English editions and from the journal where the separately guided work, On Divine and Deifying Participation, appears. Matched all 30 numbered sections and checked each of the twelve starts against the print pagination and the PDF. Compared the HTML reading of the bowl with the journal pages.
- 38 and 36 desktop views at 1360 and enlarged dark at 1140. Checked Greek, notes, special passages, lives, book and guide links. Twelve pages in eight A4 documents, followed by seven pages in six more including the revised credit and the journal guide. Checked all 24 Bible chapters in the browser, including Revelation 22 where the automated client received a refusal and Romans 11 where the second request succeeded. The opening of chapter 2 on prayer is a different page from its psalm, so the two have separate links in the note. Build and 163 tests passed.

### Porphyrios at the Polyclinic

- Matched every division from the family through both parts of the epilogue in Robb’s English short Life. This is a complete text within the collection by Ioannidis. The remaining contents of the collection are outside that guide. The convent’s English sample gives the order, the heading of the Athanasios interview and its date relative to the death. Checked the ISBN in the distributor’s PDF, p. 29. For Wounded by Love see p. 28. Page count there is 253, publisher gives 268. Locators follow printed numbers in the samples.
- Corrected two matters in the opening notice with the aid of the calendar, letter, editorial chronology and opening of his account. John the Hut-Dweller is the saint Porphyrios remembers. He was unsure of his age at the time. Distinguish the ending in John 17 from the longer account’s additional word, the pension dates a month apart and the mistaken chapter number in the printed attribution of John 6.37. Read the Greek Life on the chapel, pension and letter. No claim that its text underlies Robb’s translation.
- Checked the meetings, the editor’s initials, prologues and limits of the samples against the convent PDFs. Twelve new short visits. At 1440 and 1280 opened all seven study references. At 1360 and enlarged dark at 1140 visited the study, seven books, fourteen readings and eleven sittings. Inspected the note and reader in both themes. Ten A4 print jobs, fourteen pages after bringing the ordering information back onto two pages for Wounded by Love.

### Mariam Thresia and her readers

- For the 2002 biography, compared Nedungatt’s bibliography in Kokkaravalayil (pp. 24–25), Veliyan (pp. 94–95, 176–178, 425), Bindhu (p. 68152) and the October 2019 recommendation by Anil Couto. The last has different imprint information. The 2006 selection is part of the same record. The same recommendation is the basis for the 2016 title. No full copy of either biography consulted. The congregation’s current catalogue gave HTTP 500 and is not a reading link.
- Veliyan and the memorial bibliography of Mundadan attest the 1991 writings. Varghese cites a 1994 printing. Read the three fragments against the footnotes on pp. 107–109, including the two distinct sources cited at p. 161. No inference that all correspondence is published or that the volumes are identical. The site supplies specific reading in the article. The full writings are a library request.
- Opened the journal viewer at PDF page 13 and expanded Shepherd’s Voice October 2019 on the live archdiocesan page. Read the two recommendations there. Verified the cited passages in Mark and 1 John. In the local build visited eighteen routes at 1360 and enlarged dark at 1140, six sets of notes in both themes at 1440 and 1280, and twelve pages of A4 output in ten documents.

### The Ostia fragment

- [Edition and evidence](editions/ostia.md). Matched inv. 10732 on the CC0 photograph against the archaeological park’s fig. 44. Read Paschetto p. 184 and Riese no. 670 across the page turn. The reading’s Latin now opens alongside the English by default so that the two fit together on paper, followed by the stone and its credit. Compared both states in A4, eight pages including the study and the opening extract, and inspected the parallel text and the photograph on desktop in light and enlarged dark.

### Cassiciacum

- [Text, editions and decisions](editions/cassiciacum.md). Checked the printed Latin for 49 pairs of texts. The complete birthday dialogue ends at the parting of the guests. Its author’s notice is separate. Compared the reading of p. 106 line 7, p. 114 line 21, p. 162 lines 21–26 and the two forms of address to Zenobius. Confirmed verses in the browser including John 9.31, 35–36, 14.6, 8 and 18.36 and 1 Corinthians 1.24, 13.12–13 and 15.42, 44, 53.
- In production preview examined both books, all fifteen sittings, extracts and notes in light at 1360 and enlarged dark at 1140. Opened the hymn note, followed it to the recollection in the Confessions and used Back. The open note returned to the same pixel position. Checked seven sets of marginal sources in each theme at 1440 and 1280. Eighteen pages in nine A4 documents including the end of the guide, the qualification about the prayer of a sinner and the credit. Three regression tests cover the epitaph, the boundary of the dialogue and the separate passage lists for works in one printed volume.

### Elizabeth of Hungary

- [The letters and the first inquiry](editions/marburg.md#the-earlier-letters-and-the-first-inquiry). Checked Huyskens, Wyss, the two Bavarian Academy records, the manuscript, Wolf’s introduction, Burke on the household, Klaniczay on the oath evidence and the records for Pieper and de Robeck. The latter two are bibliographical recommendations only. Compared the original Latin of the table episode with the general audience and the four women’s shorter account.
- Exercised all four study notes in both themes, the six parts of the letter, eight independent readings and the works at desktop widths including enlarged type. Read the source and commentary at normal size and the expanded note on the walker at large size. Inspected the printed table passage, and checked the five A4 files for overflow and missing content. Opened the relevant verses of John 9 and 11 and Luke 23 in the browser. Both library leaves and the linked records responded.

### Back to the well

The OCA page gives the well and the return to the cell in a single paragraph in this copy. Start with the words about additional labour and stop at Isidore’s instruction, before the final sentence. In [Clarke’s XIX](https://www.tertullian.org/fathers/palladius_lausiac_02_text.htm#C19) compare §§1–4 on carrying, §§5–8 on counsel and §§9–11 on the church and Communion. The wording around servitude is different in [Harland’s adaptation](https://www.philipharland.com/Blog/2023/04/ethiopians-palladios-palladius-and-others-on-abba-moses-the-darker-skinned-bandit-fourth-fifth-centuries-ce/). The [publisher’s sample of Wortley](https://litpress.org/Products/GetSample/CS252P/9780879072520#page=8) locates 19 on p. 47 but ends on p. 9. The note on the text is on PDF p. 23.

Opened the two readings through their links on the desktop preview. The Church page contained the start and stop. Clarke’s chapter heading arrived at the top of the window. Closing the new tab left the reading in place. Reopened all four source notes in both themes and checked the two Wortley links and the order of passages under the book title.
