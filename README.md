# In the Company of Saints

A private reader’s guide to Catholic and Orthodox lives. [Begin with Antony of Egypt](http://127.0.0.1:4189/#/read/antony). Watch him learn something different from each of his neighbours.

## Start the reader

If the preview is already running, open [the reading desk](http://127.0.0.1:4189/#/). To start it again from this directory with a built copy in `dist/`, run `npm run preview`. Leave that terminal open. Control-C stops the server.

For a clean installation use Node 26.13.1 as pinned in `.nvmrc`. Run `nvm use` first if you use nvm. The commands below were checked with npm 12.2.3.

```sh
npm ci
npm run build
npm run preview
```

The static edition is served only at **http://127.0.0.1:4189/**. Keep the same browser profile and address to return to your shelf. Opening an HTML file directly bypasses the local server. Installation and external editions require an internet connection. The reader, search, fonts, art and texts set here run locally.

## Find a way in

- [The first evenings](http://127.0.0.1:4189/#/paths/first-evenings) pair fourteen readings. Try [Antony and Moses](http://127.0.0.1:4189/#/together/learning-to-see) or [Macrina and Monica](http://127.0.0.1:4189/#/together/what-remains).
- [The Life of St Antony](http://127.0.0.1:4189/#/books/life-of-antony) takes 22 sittings. [Begin with the letter](http://127.0.0.1:4189/#/read/life-of-antony-1). The book, its sittings and short extracts have separate reading records.
- [Lives](http://127.0.0.1:4189/#/lives) includes suggestions for prayer at work and care at home. [Books](http://127.0.0.1:4189/#/books) compares editions. Choose [Read here in full](http://127.0.0.1:4189/#/books/here) to stay within the reader. The [paths](http://127.0.0.1:4189/#/paths) and [year](http://127.0.0.1:4189/#/paths/year) remember their places separately.
- Use **Aa** for quiet reading, type size, spacing and dark mode. Open a numbered note for its evidence. External sources open in another tab. If a source misses a highlight, use the printed locator or search for the opening words in the reading directions.

## Keep a private shelf

Save a life, passage or book, or make a note without saving it. Use **Paper bookmark** for a page or section. Reorder saved items in [My shelf](http://127.0.0.1:4189/#/shelf) and use **Print list**. Notes and paper bookmarks stay out of print and shared links.

The shelf lives in this browser’s local storage. People with access to this profile may read it. Clearing site data can erase it. **Export shelf** downloads a plain-text JSON file with your notes, settings and places. Keep it private. **Import backup** validates and previews a file before any change. Merge preserves unrelated entries and both versions of differing notes. Replace overwrites the current shelf, so export it first.

## Editions and maintenance

Read the [editorial note](http://127.0.0.1:4189/#/about), [texts and translations](http://127.0.0.1:4189/#/about/texts) and [illustration credits](http://127.0.0.1:4189/#/about/plates). New translations are AI-assisted working versions. Use the linked witnesses and [edition notes](editions/) for close study. Sources have individual check dates. Access can change, and an edition record does not guarantee a loan or the complete text.

- `content/library.ts` gathers the editable records in `content/`. Keep identifiers stable for links, bookmarks and backups. `content/local.ts` associates the reading files in `public/text/` with their credits and notes. Art is in `public/art/`. Browser code and print styles are in `src/`.
- For editing, stop the preview and run `npm run dev` on the same address. Run `npm test` and `npm run build` before returning to the preview. The build typechecks, validates the library, regenerates [coverage](COVERAGE.md) and writes `dist/`. `npm run check` runs the catalogue checks alone.
- `npm run check:links -- well laus` checks selected external source IDs. Without IDs it requests the whole catalogue. `--resume` reuses completed requests in `output/links/`. Review flags give a non-zero exit, including temporary refusals and rate limits. See [audit results](AUDIT.md) and the [project checklist](CHECKLIST.md).
