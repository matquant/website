# How Successful Candidates Structure Quant Trading Interview Prep

*Compiled Dec 26, 2026 by deep-research agent (~36 searches across Reddit r/quant, r/quantfinance, r/csMajors, r/uofm, WSO, prep-site blogs, 2024–2026). Score/hour claims are candidate self-reported.*

## 1. Timeline patterns
- Structured public plans converge on **12-week, 8-week, and 4-week formats**. 12 weeks at ~90 min/day is "enough for most candidates with a quantitative degree"; 4 weeks works if the probability core exists.
- A documented offer-winner ran Jul 1 → Sep 20 (~3 months, 3–4 h/day) through 5 rounds to an offer.
- Student advice: "start preparing about six months before the applications you are targeting."
- Recruiting clock for Summer 2027: earliest apps opened Mar–Jun 2026, peak Jul–Sep 2026, OAs arrive within 48–72h of applying, Oct–Dec 2026 interviews, Jan–Mar 2027 stragglers. Citadel took <300 interns from 108,000+ applications (~0.4%).
- Sophomore ladder: apply to first-/second-year programs freshman fall–sophomore spring; start probability + mental math then. Intercollegiate contest cutoffs Dec 4–6, 2026 (Traders@MIT, Berkeley BTC, Yale YUTC), Stevens HFTC Feb 15 2027, IMC Prosperity + WorldQuant IQC + Jane Street spring cohorts Mar–May 2027.
- Junior-summer (Summer 2028) application window opens ~Jun–Aug 2027 — that is the structurally important cycle for a May 2029 grad.

## 2. Phase breakdown (near-universal)
1. Diagnostic mock first ("it'll go badly, and you'll learn more from it than from a week of reading")
2. Probability/EV foundations (counting, conditional, expectation, first-step analysis)
3. Speed + format training (timed arithmetic daily; firm OA sims 6–8 weeks out)
4. Market-making/games + mocks 2–3 weeks out
5. Taper: firm research, error-log review, sleep

## 3. Time allocation
Budgets reported: 90 min/day 6 days/wk; 1 h/day × 8 wk; ~10 h/wk; 3–4 h/day for a 3-month crunch ("consistency beats intensity").
- Mental math: 10–15 min/day, non-negotiable daily tax (~17% of a 90-min template: 15 min MM + 60 min problems + 15 min miss review)
- Problem volume dominates: Green Book ch 1–6 every problem, 15–30 min cold per problem before reading solutions
- Coding (trader track) small: LeetCode easies 3–5/day only weeks 1–3
- MM/games: weeks 4–7 daily EV problems + dice/cards MM games
- Mocks: 2–3/wk weeks 8–10; "3 mocks per week in the final fortnight, ≥1 with someone from the target firm"
- Review: error log every Sunday; 15 min/day miss review
- Firm research: weeks 11–12
Synthesis for a semester block: ~50–60% probability/EV problems, 15–20% mental math, 10–15% games/MM, 10–15% mocks + firm research.

## 4. Market making practice
- Solo sims: Trading Interview "Make Me a Market"; MarketMakingGames.com (live multiplayer + Fermi); SelfMadeQuant 4-dice contract; Quant Challenges simulators (5 classic JS/Optiver/IMC/SIG MM cases); PuzzledQuant Dice MM / Card Counting / Fermi games
- Group: Figgie (invented at JS in 2013) — lessons: "alpha evaporates as you use it", "you can't calculate EV fast enough to act", read the marginal buyer/seller
- Real thing: Optiver superday 45-min group MM round on proprietary software; quote "quickly and confidently", honor requested widths, stay flat, stay calm
- How quotes are graded: fair value, spread, size, skew — narrated aloud ("fair value 10.5, σ≈3, so 9.5 bid at 11.5, one lot"); honest wide markets beat falsely tight ones

## 5. Mental math benchmarks
- Zetamac 2-min bands (community, not official): <40 not ready; 45–55 workable mid-prep (2.2–2.7 s/problem); 55–70 competitive for most prop screens; 70+ strong at top MM firms
- WSO: "Zetamac 60-70… 50s Zetamac, 30s RYB, 65+ TM should be good"
- Optiver 80-in-8: 80 MCQ/8 min, +1/−1, no skip; pass line ~55 net, ~70 competitive; self-reports: 72/80 passed, "65-ish passed", "~60 with 100% accuracy advanced"
- Akuna: 80 Qs/8 min on HackerRank + sequences test + MM game
- SIG differs: 60-min 2027 trader OA allows pen/paper/calculator, probability/brainteasers, no speed drills
- Protocol: accuracy untimed → timed sprints with error log → harder ranges under +1/−1 (guessing below 50% accuracy has negative EV)
- "Mental math is a filter, not a skills test — clear the threshold and put energy elsewhere"

## 6. Mocks
- Peer mocks are the default: free 45-min format (5 min behavioral, 30 min technicals, 5 min reverse), 5-dimension rubric; "3 mocks/week, ≥1 with someone from the target firm"
- Reddit pairing: "I do evens, you do odds — interview each other 2-3×/week"; MyQuantPartner matches JS/Citadel/Optiver targets
- Platforms: Trading Interview (paid all-in-one), TraderMath (OA replicas — "basically the same exact questions"), Quant Questions Discord (5,500)
- Paid 1:1: IGotAnOffer ~$50/credit; Academic Quant £250 error-log session (effectiveness unverified)
- Winners describe peer + club mocks doing the heavy lifting

## 7. Failure modes
- Postponing mocks ("mocks are worth ~10× solo practice once past fundamentals")
- Reading solutions vs producing them aloud
- Mental-math neglect by math-strong candidates (stochastic-calc background failed 100-in-10 at 14/40, cutoff 20)
- Wrong MM priorities ("I would have practised recognising arbitrage opportunities")
- Too-narrow applications ("cast a wide net across SIG, IMC, Optiver, Flow, Akuna, DRW, Five Rings, Jump")
- OA-format surprises (OAs land 48–72h after applying; prepped formats matched real OAs question-for-question)
- Behavioral round losses (vague stories, no decision; firms listen for how you handle being wrong)
- MM losses: quoting too tight, not re-centering after fills, trading directionally
- Final-round attrition is normal (4/4 finals failed, 5 final losses in a cycle); 7-rejections-to-offer credits communication + intel, NOT more LeetCode ("≤300 LeetCode")
- Resume: "anything you cannot defend in full detail, take off"; fluency about what you built beats GPA
- Jane Street misconception: no mental-math-god requirement — problem-solving focus (90% math / 10% behavioral)

## 8. UMich-specific
- QIS (Quantitative Investment Society) — premier quant club, founded 2018; education, projects, competitions; hosting a live Tradermath trading competition (MM, ETF arb, Fermi quiz, shared order book); associate recruiting resumes Winter semester — https://qisumich.com
- Michigan Investment Group (MIG) — quant team, placements at top QT firms — https://www.michiganinvestmentgroup.com/quant
- MFAMS — weekly derivatives/probability sessions, interview prep, resume reviews, firm info sessions — https://www.mfams-umich.com
- Traders at Michigan — founded fall 2023 — https://tradersatmichigan.com/about
- New Wave Capital — student-run fund on live capital
- No "MCFC" found (unverified/not found)
- r/uofm skepticism: clubs don't land offers by themselves — use them for peers, info sessions, competitions

## 9. Five weekly schedules
**A. 12-week, 3 offers** (r/learnquant): wk1-3 Green Book ch1-6 every problem + Zetamac 10-15 min/day + LC easies 3-5/day + brainteasers 5-10/day (bar: Zetamac 30+). wk4-7 second probability pass + daily EV + dice/cards MM games + JS puzzles; mocks+applications wk6-7. wk8-10: 2-3 mocks/wk, Glassdoor mining, patch weakest (bar: Zetamac 50+). wk11-12: firm research, taper, sleep.
**B. PuzzledQuant 12-week 90min/day × 6d/wk**: wk1-3 foundations (conditional, expectation, distributions, counting) with daily 15 MM / 60 problems / 15 review; wk4-6 core problems (EV, brainteasers, combinatorics, game theory); back half: firm formats + mocks + behavioral.
**C. Academic Quant 8-week ~10h/wk**: wk1 counting → wk2 expectation → wk3 brainteasers → wk4 markets & betting → wk5 specialism → wk6 code → wk7 timed papers → wk8 mocks. Running: 10 min timed arithmetic daily + Sunday error log. Bars: Bayes in 2 min; first-step equations cleanly; two-sided market defended; medium in 25 min while talking; "stay useful for the 90 seconds after 'I don't know'".
**D. Quant Trainer 8-week 1h/day**: day 0 diagnostic screen (12 problems/20 min), bucket misses (couldn't start / started wrong / time). One skill/week with Sunday check. MM 10 min/day through wk8; optional Linalg/random-walks/options/coding weeks 5-7.
**E. Synthesized in-semester sophomore schedule (Winter 2027), ~10-12h/wk**: daily 10-15 min MM trainer (Zetamac 55+ by June); 3× 90-min problem sessions (Green Book, 15-20 min cold per problem, misses logged); 1× 2-hr games night (Figgie/dice-MM with QIS/MIG peers); 1 mock every 2 weeks from March, weekly from May; Sunday 30-min error log; firm-format OA drills 6-8 weeks before Summer 2028 apps open.
