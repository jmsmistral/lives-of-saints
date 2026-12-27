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
- Lisieux · 1,588 records and 1,746 destinations. Compared [the 1912 printing with the handwritten leaf](editions/lisieux.md), one exchange with Bellière against the photograph, and the Yellow Notebook with the French parallel. Five letters and the photograph opened from links on the reader pages. The archive’s own script reported a missing element on the letters. The texts were visible. The three ICS edition pages and both versions of the Langlois article opened in Chromium.
- For Gaucher in English, Google Books for 1987 gives 227 pages. [Horizons 17.1, pp. 176–178](https://doi.org/10.1017/S0360966900020065) gives 228. Used the identifiers and translator instead. The Columbia record indexed at [Open Library](https://openlibrary.org/show-records/marc_columbia/Columbia-extract-20221130-002.mrc%3A230316378%3A1461) corroborates the credit. Its URL timed out in the browser, so the public reference is the review heading at Cambridge (HTTP 200 in Chromium). The count for the reissue is the publisher’s. The heading is also evidence for the second volume of Clarke, 1988. No claim here depends on reading the restricted part of the review.
- [The Interior Castle](editions/interior-castle.md) · 1,616 records and 1,776 destinations. The additions include two impressions of the 1613 engraving, an English second edition for the gap in VII.iii, and two photographs of Teresa’s autograph. Checked the Spanish viewer’s selector values against its image numbers. In Chromium the 23 Scripture chapters used in the notes opened with all verse destinations and phrases present. Both ICS editions, the National Gallery, Rijksmuseum, Vatican declaration, Sulpitius and Monte Carmelo returned 200 in the browser. Scripted 403s at USCCB and rate limiting at ICS remain in the raw report.
- [Letters, Foundations and Way](editions/avila.md) · 1,654 sources, 1,814 external destinations. Of the 38 new destinations, three did not admit the checker and three ICS links were limited or deferred. Opened the three ICS records and Williams at Bloomsbury via the web reader. In Chromium, checked all three new Bible references including the verse and phrase pairs, and both language versions of María’s extracts at the correct heading. The English page initially displayed a browser check. The two Valladolid photographs linked from the reader differ from those offered to the right of the corresponding text. See the comparison in the edition note.
- [The letter from Gaul](editions/lyon.md) · 1,671 source records and 1,831 distinct destinations. Ten of the seventeen additions opened for the checker. Opened all thirteen biblical chapters used for the new notes in Chromium, including the five new addresses returning 403 to the checker. Matched the phrases to the numbered verses. Both Orthodox addresses opened with the intended passages. The remaining two 403s are Wiley and the Aberdeen portal for the Behr article. Checked the publication record in the index and read the article in the indexed Wiley PDF, including pp. 415–418. Both addresses presented a verification page to the local browser. Kept the access warning and put the freely accessible Cambridge article first.
