# In the Company of Saints

A private reader’s guide to Catholic and Orthodox lives. [Home](http://127.0.0.1:4189/#/) explains how to find a reading, follow the reflection and keep your place.

## Start the reader

If the preview is already running, open [Home](http://127.0.0.1:4189/#/). To start it again from this directory with a built copy in `dist/`, run `npm run preview`. Leave that terminal open. Control-C stops the server.

For a clean installation use Node 26.13.1 as pinned in `.nvmrc`. Run `nvm use` first if you use nvm. The commands below were checked with npm 12.2.3.

```sh
npm ci
npm run build
npm run preview
```

The static edition is served only at **http://127.0.0.1:4189/**. Keep the same browser profile and address to return to your shelf. Opening an HTML file directly bypasses the local server. Installation and external editions require an internet connection. The reader, search, fonts, art and texts set here run locally.

## Find a way in

- [The first evenings](http://127.0.0.1:4189/#/paths/first-evenings) pair fourteen readings. Choose a name for the [saint’s portrait](http://127.0.0.1:4189/#/lives/antony) or a title for the [reading](http://127.0.0.1:4189/#/read/antony). An introduction precedes the passage and another leads into the **Post-passage reflection** on the same page. When the original is hosted elsewhere, the reading page includes an editorial retelling, directions and a link to the original. **Read together** sets the scenes side by side. Try [Antony and Moses](http://127.0.0.1:4189/#/together/learning-to-see) or [Macrina and Monica](http://127.0.0.1:4189/#/together/what-remains).
- [The Life of St Antony](http://127.0.0.1:4189/#/books/life-of-antony) takes 22 sittings. [Begin with the letter](http://127.0.0.1:4189/#/read/life-of-antony-1). The book, its sittings and short extracts have separate reading records.
- Search [Lives](http://127.0.0.1:4189/#/lives) by name, place or question. Browse [Paths](http://127.0.0.1:4189/#/paths) for a theme or [a year of reading](http://127.0.0.1:4189/#/paths/year). Compare editions in [Books](http://127.0.0.1:4189/#/books) or choose [Read here in full](http://127.0.0.1:4189/#/books/here). [Practices](http://127.0.0.1:4189/#/practices) opens the guide to practices and terms.
- Each life brings together a portrait, feast days, books and sources. **Further reading** lists the additional passages available for that saint. The related-book count beside the dates opens that saint’s books. Try [Gregory of Tatev](http://127.0.0.1:4189/#/books/saint/gregory-tatev) or [Abraam of Fayoum](http://127.0.0.1:4189/#/books/saint/abraam). Search and filters apply within the list. Choose **All books** to return to the full catalogue.
- In **Books**, select the related saint’s name or the number of related saints beneath the author. The overlay lists each saint with dates and a link to the life. A book can be the saint’s own writing, a biography or a work in which they appear.
- Use **Aa** for quiet reading, type size, spacing and dark mode. Open a numbered note for its evidence. External sources open in another tab. If a source misses a highlight, use the printed locator or search for the opening words in the reading directions.

## Keep a private shelf

[My Shelf](http://127.0.0.1:4189/#/shelf) opens on **Reading Tracker**. Switch sections using the three titles below the shelf heading. The number beside each title counts entries in that section. When you search, the counts show matches and the same search applies across all three sections.

The tracker lists passages and book sittings you open as **Started**. Choose **Mark as completed** there or at the end of the reading. A completed reading stays **Completed** when you open it again. Use **Move to Started** to undo completion. A whole book has its own completion control.

**Overall reading progress** measures completed readings across the current library. Each distinct passage counts once across paths. A book with a reading order counts by sitting. Mark the whole book complete to cover all of its sittings at once. Undoing that mark keeps the sittings you completed individually. A book without a reading order counts once. Adding a new life, passage or book updates the total automatically. Select the small ⓘ beside the count for an explanation.

Select a title in the tracker to return to its place. A passage has one status even when several paths use it. Each visit within a path keeps its own position. The × removes a reading from the tracker and leaves its saved title, notes and place alone. Opening the passage again starts a new entry. Older backups carry over completed readings, active passages and passages with a saved scroll position.

In [Saved Titles](http://127.0.0.1:4189/#/shelf/saved), use the arrows to arrange your reading order. **Print list** prints all saved titles, even during a search. Notes, reading progress and paper bookmarks stay out of print and shared links.

[Notes & Bookmarks](http://127.0.0.1:4189/#/shelf/notes) brings together notes and paper bookmarks for each title, including titles you haven't saved. Use **Paper bookmark** for a page or section. Removing a title from Saved Titles keeps its notes and bookmarks.

Choose **CSV** or **PDF** below the progress bar in Reading Tracker to download all started and completed readings, including those hidden by a search. Both exports leave out notes, bookmarks, positions and settings. Use **Export shelf** for a restorable backup.

- **CSV** includes the title, reading type or sitting number, path, status, last activity in UTC when known and a link when available.
- **PDF** includes each title, status, saint and the dates or historical period given in the reader. Select a title to open the reading or book. Numbered links beneath a book open individual sittings or passages. These links work while the local reader is running at the original address. Entries outside the current edition remain listed without links.

At the top of My Shelf, the ⓘ opens **Privacy & backups**. **Reset all data**, to the right of **Import backup**, asks for confirmation. It clears saved titles, selected editions, notes, paper bookmarks, positions and the tracker in this browser profile and restores the default reading settings. Previously downloaded files remain on your computer.

The shelf lives in this browser’s local storage. People with access to this profile may read it. Clearing site data can erase it. **Export shelf** downloads a plain-text JSON file with your notes, settings and places. Keep it private. **Import backup** validates and previews a file before any change. Merge preserves unrelated entries and both versions of differing notes. Replace overwrites the current shelf, so export it first.

## Editions and maintenance

Read the [editorial note](http://127.0.0.1:4189/#/about), [texts and translations](http://127.0.0.1:4189/#/about/texts) and [illustration credits](http://127.0.0.1:4189/#/about/plates). New translations are AI-assisted working versions. Use the linked witnesses and [edition notes](editions/) for close study. Sources have individual check dates. Access can change, and an edition record does not guarantee a loan or the complete text.

- `content/library.ts` gathers the editable records in `content/`. Keep identifiers stable for links, bookmarks and backups. `content/local.ts` associates the reading files in `public/text/` with their credits and notes. Art is in `public/art/`. Browser code and print styles are in `src/`.
- The PDF is made locally when requested. The print fonts in `public/fonts/tracker/` are static TrueType versions of Cormorant Garamond (550) and EB Garamond (450) from the installed Fontsource packages, plus [Source Sans 3 Regular](https://github.com/adobe-fonts/source-sans/tree/3.052R/TTF). The EB Garamond file also contains the Japanese and Korean characters needed by this edition from [Noto Serif JP](https://github.com/google/fonts/tree/main/ofl/notoserifjp) and [Noto Serif KR](https://github.com/google/fonts/tree/main/ofl/notoserifkr). Check new scripts and characters in an exported PDF when extending the catalogue. Font licences are in `public/licences/`.
- For editing, stop the preview and run `npm run dev` on the same address. Run `npm test` and `npm run build` before returning to the preview. The build typechecks, validates the library, regenerates [coverage](COVERAGE.md) and writes `dist/`. `npm run check` runs the catalogue checks alone.
- `npm run check:links -- well laus` checks selected external source IDs. Without IDs it requests the whole catalogue. `--resume` reuses completed requests in `output/links/`. Review flags give a non-zero exit, including temporary refusals and rate limits. See [audit results](AUDIT.md) and the [project checklist](CHECKLIST.md).
