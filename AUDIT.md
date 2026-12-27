# Reading copy checks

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
