# The alphabetical collection

[Scanned volume](https://archive.org/details/PatrologiaGraecaVolume65) · [PDF beginning at Antony](https://archive.org/download/PatrologiaGraecaVolume65/Patrologia_Graeca_%28Volume%2065%29.pdf#page=43) · accessed 26 December 2026.

*Apophthegmata Patrum*, alphabetical collection. New English reading translations from the public-domain Greek in J.-P. Migne, *Patrologia Graeca* 65, Paris, 1864, with help from the accompanying Latin. Greek is on the right in odd-numbered PDF images, the left in even ones. The printed column numbers below cover both languages. The PDF is large. In the site the little titles within readings, the paragraphing and the punctuation of dialogue are editorial.

| Teacher | Pieces included in this edition | Columns | PDF images | File in `public/text` |
| --- | --- | --- | --- | --- |
| Antony | 1–38 | 76–88 | 43–49 | `antonysay.json` |
| Moses | 1–18 | 281–289 | 146–150 | `mosessay.json` |
| Poemen | 63–101 only | 337–345 | 174–178 | `poemensay.json` |
| Sarah | 1–8 | 419–422 | 215–216 | `sayings.json` |
| Syncletica | 1–18 | 421–428 | 216–219 | `syncletica.json` |

This gives 121 pieces in the order within each name in this printing. One work, several teachers, many hands. Never use a speaker’s dates to date the record. The fact that an anecdote is told under one name here does not rule out parallels elsewhere. Check also the [Life of Syncletica](syncletica.md).

## Points for readers and editors

- The Greek at the end of Antony 1 leaves the process of being saved in progress. In 11 this printing has *porneias* and its note records Latin *cordis* as an alternative. In 13 read what the hunter sees, then what Antony says. The hunter’s initial disapproval is left to the reader in this witness. Antony 34 counts the distance by road markers. In 38 the editors discuss whether the liquid was measured in cups or drops. The English follows the Greek text.
- Moses 2 has a basket with holes, filled with sand. Numbers 3 and 4 report deliberately inflicted humiliation. Keep the introduction and access to the discussion of race and slavery on the life page. See note 23 on the Greek term of abuse in 4, and [Harland and Kotrosits](https://www.philipharland.com/Blog/2023/04/ethiopians-palladios-palladius-and-others-on-abba-moses-the-darker-skinned-bandit-fourth-fifth-centuries-ce/) for a modern reading. The speech attributed to Moses is mediated by the teller. Read the footnote at 14 on the second beginning for the teaching associated with Poemen.
- In Poemen 69 the form of Proverbs is Greek. Compare Prov. 15.27 in the Septuagint with 16.6 in many English Bibles. The subject in 76 as the elder stands at the door needs to be supplied. The printed text of 87 asks about prayer and answers with consolation. In 93 the last words about a thought one does not want must be read over the page. The story is a reply to one frightened person. The editor’s note addresses the danger of reading it as a general test.
- Passage divisions live in `content/reeds.ts`, `content/sarah.ts` and `content/spindle.ts`. Extra readings may overlap. The source spans and zero-based text ranges should be changed together. Numbered notes and advance cautions in `content/local.ts` refer to the zero-based JSON indices, so that note 13 in `poemensay` belongs to saying 76.
