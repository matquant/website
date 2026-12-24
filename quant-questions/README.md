# Quant interview question bank

Internal study bank for MAT Dojo practice content. One folder per collection;
one `<slug>.json` per problem; each folder has an `index.json`.

| Folder | Problems | Contents |
|---|---|---|
| `core-bank/` | 190 | questions + full solutions |
| `firm-bank/` | 60 (+ index of 3,434) | questions + answers + firm tags; remainder of that bank is paid — not scraped |
| `extended-bank/` | 478 | questions + worked solutions + hints + firm tags |
| `puzzles/` | 101 | classic puzzles + worked answers |
| `textbook/` | 147 | textbook problems + solutions + key ideas |
| `proof-deck/` | 51 | proof-flavored deck problems, hints + full answers |
| `variants/core/`, `variants/firm/` | 247 | derived variants; answers machine-verified by Monte Carlo simulation |

Schema (uniform): slug, name, topic, subtopics, difficulty (source's own scale,
not normalized), question, solution/answer, hints, tags, askedIn (firms), url.

Rebuild the website data bundles after any change: `python3 scripts/build_qq_data.py`.

For personal study / internal practice use only. Content © respective original
sources — do not republish.
