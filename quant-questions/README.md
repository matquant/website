# Quant Interview Questions (scraped)

Scraped interview-question datasets for MAT Dojo practice content.

## Sources

### `openquant/` — OpenQuant (openquant.co/questions)
- **190 questions**, scraped 2026-12-19.
- One `<slug>.json` per question + `index.json`.
- Each file: slug, name, topic, difficulty (1–10), author, preview, upvotes, source URL, and `parts[]` with full question text and full solution (markdown/LaTeX, incl. code where present).
- Solutions are shown publicly on OpenQuant's site.

### `quantprof/` — QuantProf (quantprof.org/problems)
- **1,343 problems** listed in `index.json` (public metadata only: id, title, topic, difficulty, order, companies asked-in, premium flag).
- **60 `<id>.json` files** with full content for the free-tier problems: question (markdown/LaTeX), answer, topic, difficulty, companies, source URL.
- The remaining ~1,283 problems are **Premium-locked** on QuantProf; only their public metadata is listed here. Their content was not scraped.
- QuantProf content © QuantProf; OpenQuant content © OpenQuant. For personal study / internal practice use, not for republication.

### `quantvault/` — QuantVault (quantvault.org)
- **478 problems** (the site's entire free tier), scraped 2026-12-19. The remaining ~3,000 are Pro-tier and stubbed server-side (empty statements/solutions in the public data) — not scraped.
- One `<slug>.json` per problem + `index.json`.
- Each file: slug, name, topic (17 topics: Probability, Expectation, Combinatorics, Statistics, Game Theory, Optimization, Market Microstructure, Options Pricing, etc.), difficulty (QuantVault's own Easy/Medium/Hard labels — kept as-is, not converted), full question, full worked solution with LaTeX, hint(s), tags, `askedIn` (companies, where tagged), roles, intuition, source URL.
- `author` and `upvotes` are `null` — QuantVault does not publish them. 367 of 478 have company tags.
- No duplicate titles, questions or slugs within the set; no title overlaps with the OpenQuant or QuantProf sets.
- QuantVault content © QuantVault. For personal study / internal practice use, not for republication.

### `brainstellar/` — Brainstellar (brainstellar.com)
- **101 classic puzzles**, scraped 2026-12-19, with worked answers.
- Each file: slug, name, topic (Probability, Games, General Tricks, ...), difficulty (Brainstellar's own Easy/Medium/Hard), question, answer, source URL.
- `askedIn`/`author`/`upvotes` are `null` — Brainstellar does not tag firms.
- Brainstellar content © Brainstellar. For personal study / internal practice use, not for republication.

### `greenbook/` — Green Book problems (via ellenzishanli/quant_interview_trainer)
- **147 problems** from Xinfeng Zhou's *A Practical Guide to Quantitative Finance Interviews* ("Green Book"), each with statement, worked solution and key idea.
- Each file: slug (chapter-prefixed), name, topic (chapter), subtopics, difficulty, question, solution, key_idea, hint, tags, source URL.
- `askedIn`/`author`/`upvotes` are `null` — the book does not tag firms.
- Problems © Xinfeng Zhou; solutions © the trainer's authors. For personal study / internal practice use, not for republication.

### `odds-and-ends/` — "Odds & Ends" probability deck (user-provided HTML export)
- **51 proof-flavored problems** added 2026-12-20: each card = title, question, 2 hints, full worked answer.
- Harder, textbook/competition-tier instances (record variance, quicksort analysis, functional-graph fixed points, convex-hull identities, Penney's-game variants, ballot/reflection arguments). No exact duplicates of any other set; 11 cards carry a `related` cross-reference to a family sibling in `openquant/`, `quantvault/`, `quantprof/`, `brainstellar/` or `greenbook/`.
- `topic`, `difficulty`, `askedIn` are `null` — the deck does not publish them (none, not omitted). Original authorship unknown; for personal study use.

### `variants/` — derived practice variants (generated, not scraped)
- `variants/openquant/` and `variants/quantprof/`: one `<slug>.json` per variant — changed numbers, a fresh worked solution, exact answer, and the Monte Carlo simulation result that was executed to check it (`verified: true` = analytic answer matched an independent simulation).
- `verification`: `sim` = answer confirmed by simulation; `manual` = non-numeric (logic/strategy) answer, solution reviewed but not sim-checkable; anything failing checks was escalated to a stronger model or flagged `needs_review`.
- Generated 2026-12-19 with GLM; original question sets © OpenQuant / QuantProf — variants are derived, not copies.
