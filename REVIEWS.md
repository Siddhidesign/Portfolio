# Portfolio reviews

Weekly review log for https://siddhidesign.github.io/Portfolio/. This branch (`portfolio-reviews`) only holds this file. It never touches the live site.

Tags: [Certain] checked directly, [Likely] strong evidence, [Guessing] judgment call.

---

## 2026-12-28 (week 8)

### The uncomfortable truth first

JaiHind, her strongest case, has told three different stories in public in ten days, and the newest one has a number she will be asked to defend. On 12-21 the case said "22+ staff, two stores" and "We didn't measure before and after." [Certain] Today it says "80+ people across 10 stores" and "~30% more bulk orders completed per week after launch, according to store records", confirmed by one sales employee. [Certain] (`388f0e2`, `f4ef7b4`.) Her own log says she confirmed 80+ and 10 stores, which I accept. [Certain that the log says so] The 30% has no baseline, no time window and no count of orders. [Certain] Meanwhile `site-src/src/data.ts` is still public and says she interviewed "80+ of about 200 employees" herself, while the case says "I interviewed 22+ people with my team". [Certain] A hiring manager who asks "30% of what, over which weeks?" in an interview will decide on the answer, not the page. [Likely]

Second truth: 26 commits landed on `main` this week, and the home page was restructured four times (`62bf6c0`, `1564df8`, `7e2018a`, `80d627d`). [Certain] None of that work was a user test. Four AI projects, and Rewards is now a live public website, yet no page shows a single person using her AI design. [Certain] The 2027-01-11 deadline for item C is two weeks away.

What got better, and it is real: the project cards now show their evidence line at all times on laptop and phone. [Certain] JaiHind names who led ("Two senior designers led the product direction") and shows two disagreements and how they ended (the credit check and the paper book). [Certain] IRS2Go says "Six people tried each version" for the payment-summary test. [Certain] The 40% and 27% numbers are gone from the public repo (`3b5d712`). [Certain] Kroger says "Independent concept" at the top. [Certain] Home now lists four featured projects, with the other four on `more-projects.html`, which is the right amount for a two-minute skim. [Likely]

### What changed since last review (2026-12-21)

26 commits on `main` (12-21 to 12-27). All checked live pages match `main` byte for byte. [Certain]

- Home: evidence lines visible, "B2B & commerce" filter, four featured cards plus a separate More projects page (`c124da3`, `7e2018a`, `80d627d`).
- JaiHind: results first, 80+ people across 10 stores, ~30% more weekly bulk orders, ~2 min lookups, two disagreements, new palette and timelines (`ee856d0`, `388f0e2`, `f4ef7b4`, `0358209`, `f812827`, `b3afe86`).
- All eight cases rebuilt on one shared template; titles now say what changed (`3c8045e`, `123b714`, `0358209`). Kroger and Rewards pages shrank from about 560 and 460 changed lines to compact stories, but kept the conflict, guardrail and limits sections. [Certain]
- Rewards: ends with the live site (rewards-ai-seven.vercel.app) and its limits (`d72537a`, `287f67c`).
- Retracted 40% and 27% numbers removed from drafts; unused app bundle deleted (`3b5d712`).

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| I | Evidence always visible on home cards; JaiHind line matches the case; pause home redesigns (12-21) | Partly done | Evidence lines visible at 1440 and 390 px. JaiHind card now says "with my team". Not done: first card still starts at 1,217 px on a 900 px laptop screen and 1,033 px on an 844 px phone, and home was restructured four more times. See item 3 |
| J | JaiHind "Decisions that were mine"; IRS2Go tester count (12-21) | Partly done | JaiHind: "One decision I made", two disagreements, senior designers named (`0358209`). IRS2Go: "Six people" for the summary test, but the 31.3 to 78.25 SUS line still has no participant count |
| C | Test one AI concept with 5 people (11-30) | Still open, 6th review. Deadline 2027-01-11 stands | Kroger: "I haven't tested the concept with shoppers." Rewards: "I haven't tested it with users." See item 2 |
| H | UM-Dearborn case with an AI-checking block (12-14) | Still open, 3rd review, ESCALATED | Home now says "Each semester, I shared five recommendations", which settles the applied-or-shared question. Still no case page. See item 4 |
| E | Remove retracted numbers from the public repo (11-30) | Partly done, 6th review | 40% and 27% gone (`3b5d712`). `site-src/src/data.ts` and `cases_content.py` still say "80+ of them interviewed by me" and "One order portal for 200 employees". Folded into item 1 |
| K | Kroger "not affiliated" beside the role; fix or delete `research.html` (12-21) | Partly done | Kroger: "Independent concept" at the top (`3c8045e`). `research.html` still says 15 tools and 5 tools, and Rewards "8 of 8 pain points". It and `about.html` are now orphans: only they link to each other, and both link the 404 `resume.pdf` |
| x2 | Rewards: number of friends interviewed | Still open | "talked with friends who use rewards cards", no count |
| x5 | `work.html` heading order (12-14) | Done | 0 axe violations on `work.html` |
| x4 | Prune remote branches | Still open | 107 remote branches (was 99) |
| s-ms | Say "M.S." on home (12-21) | Still open | Home: "I studied Human-Centered Design and Engineering" |
| s-rl | Research Lens "In progress" (12-21) | Done | More projects card: "AI research tools · In progress" |
| s-kc | Kroger menu contrast (12-21) | Done | 0 axe violations on `work/kroger.html` |

### Site check (2026-12-28)

- First 5 seconds: "Hi, I'm Siddhi / Product designer & UX researcher" and the one-line value statement are clear at both widths. [Certain] The large scrapbook photo fills the rest of the first screen; no project, number or employer is visible until a scroll. [Certain] (Screenshots at 1440x900 and 390x844.)
- Accessibility (axe-core 4.x, WCAG 2 A/AA, 2.1, 2.2 AA and best practice, reduced motion, 15 pages at 2 widths): 11 pages have 0 violations. Home has 1 serious issue on 6 elements: the four project cards, the photo link and a timeline button use an accessible name that does not contain their visible text (`label-content-name-mismatch`), which breaks voice control ("click JaiHind CRM"). `story.html` has the same. `more-projects.html` and the Kroger demo have content outside landmarks. [Certain]
- Small text: 13 to 18 text elements per case page render below 12 px on a phone. [Certain] Not checked one by one.
- Weight: home 1.96 MB (was 2.55 MB), JaiHind 1.25 MB, EV 1.53 MB, `story.html` 2.45 MB and 15.6 s to network idle locally (orphan page). [Certain] Real phone speed not measured.
- Mobile: no sideways scroll at 390 px on any featured page. JaiHind is about 11,500 px tall on a phone (was about 24,900). [Certain]
- Links: `resume.pdf` is 404, requested only by the orphan pages `about.html` and `research.html`. Home's "About" goes to a section on the same page. [Certain]
- Case depth: all eight cases now share problem, research, decisions, walkthrough and results/limits sections. [Certain]

### Top improvements, ranked by impact on getting interviews

**1. Lock one set of JaiHind facts, give the 30% a baseline, and delete `site-src/`. (Small. Needs her.)**
What: add the before and after behind "~30% more bulk orders per week", for example "about X a week in the three months before launch, about Y after", with the months named. If the records cannot give that, say "Sales reported more completed bulk orders after launch" and drop the percentage. Then delete `site-src/` (and `story.html`, `research.html`, `about.html`, `site/` if unused) so the only public JaiHind numbers are the ones in the case. Check that the resume and LinkedIn use exactly 22+ interviewed, 80+ users, 10 stores.
Why: a current coach's guide lists impact claims "with no number or baseline" as a top reason portfolios get no interviews ([Estele Kim, UX Estele, 9 Dec 2026](https://uxestele.com/pages/blog-ux-portfolio-zero-interviews)). [Certain that it says so] The repo still publicly contradicts the case. [Certain] Removing the folder is a five-minute job that has been open six weeks.
Ask her: What were weekly bulk orders before and after, over which months? Did the sales employee read the records or estimate? Is `site-src/` used by anything?

**2. Run the 5-person test, now on the live Rewards site. (Medium. Needs her.) 6th review. Deadline 2027-01-11 unchanged.**
What: Rewards is public, so no prototype is needed. Ask five people who use a rewards card to find the headphones and answer two questions: "What will your card be charged today?" and "What might come back later, and what do you have to do to get it?" Record who answered each correctly and where they hesitated. Publish the result with the misses and one change. If Kroger is easier to recruit for, use the brunch task from last week instead. Either works; one is required.
Why: a 10 Dec 2026 AI product designer posting asks for "user research and usability testing, including how users react with intelligent features" and an "Articulated AI practice ... across research, ideation, prototyping and QA" ([8am, posted 10 Dec 2026](https://jobfound.org/job/8am-is-hiring-for-product-designer-ai-focus-united-states-remote-usa-10-december-2026)). [Certain that it says so] Every AI page she has says it is untested. [Certain] Five people show problems, not proof, so report counts, not percentages. [Certain]
If it is not done by 2027-01-11, I will drop it and recommend moving Rewards and Kroger to More projects so the featured four lead with tested work.
Ask her: Can you name five people this week who pay with a rewards card?

**3. Put one proof line on the first screen. (Small. She approves wording.)**
What: under "I use research to simplify complex tasks...", add one line such as "Most recently: a bulk-order CRM used by 80+ people across 10 stores at JaiHind-India. M.S., Human-Centered Design and Engineering." Shrink the scrapbook so the top of the JaiHind card shows at 1440x900. Then stop restructuring home until items 1 and 2 are done.
Why: the same guide says role, specialty and strongest work belong "above the fold" ([UX Estele](https://uxestele.com/pages/blog-ux-portfolio-zero-interviews)). [Certain that it says so] Today the first screen proves nothing; the first proof is 1,217 px down on a laptop. [Certain] Four home restructures in one week cost time that item 2 needs. [Likely]

**4. Publish the UM-Dearborn research as a one-screen case. (Medium. Needs her.) 3rd review, escalated.**
What: one page with one real example of her AI checking: what UM-GPT grouped, what the raw student quotes showed, what she changed, and the five recommendations she shared. Link it from the UM-Dearborn timeline item, which currently has no case.
Why: home and About both claim "I check each theme against the raw quotes", but no page shows one check. [Certain] That is the AI-practice evidence the 8am posting asks for. [Likely] It is also her most recent role. [Certain]
If this is not started by 2027-01-25, I will drop it and suggest adding one worked check to the Research Lens page instead.
Ask her: Name one theme UM-GPT got wrong or blurred. What are you allowed to publish from the course feedback?

### Smaller fixes (when touching these files)

- Home cards: make each card's accessible name start with its visible title (remove the `aria-labelledby` override or include the visible text), so voice control works. Same for the photo link. [Certain]
- IRS2Go: say how many people gave the 31.3 and 78.25 SUS scores, and whether they were the same people. [Certain that it is missing]
- Rewards: say how many friends you talked to. [Certain]
- Phones: raise case-page labels below 12 px. [Certain]
- `more-projects.html`: wrap content in `<main>`. [Certain]
- Prune merged remote branches (107). [Certain]
- The weekly task text still says the site is built by `site-src/v5/build.py`. It is hand-written HTML now; update the task when `site-src/` is deleted.

### Trends that apply to her

1. **AI roles now ask designers to describe their AI practice and test intelligent features.** 8am's remote "Product Designer - AI" posting (10 Dec 2026, $131K to $150K, 3 to 6 years) wants "how you use AI tools across research, ideation, prototyping and QA", testing of "how users react with intelligent features", and B2B experience. [Certain] It is above her level, but it shows what AI-product teams screen for. [Likely] For her: items 2 and 4 are exactly these two asks. [8am posting](https://jobfound.org/job/8am-is-hiring-for-product-designer-ai-focus-united-states-remote-usa-10-december-2026)
2. **Polished, generic writing is being filtered out.** The same 9 Dec guide warns that portfolios with "smooth sentences, big claims, and no specifics" get grouped together and cut, and recommends using AI to critique a portfolio rather than write it. [Certain that it says so] For her: her footer says the site was built with an AI coding assistant, and many commits are AI-authored. That is fine and honest. The defence is specifics only she has: the baseline in item 1, the quotes in item 4, the test notes in item 2. [Likely] [UX Estele](https://uxestele.com/pages/blog-ux-portfolio-zero-interviews)

Search note: two current sources read in full plus last week's postings. A small sample, not a market survey. [Certain]

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| L | One set of JaiHind facts; baseline for 30%; delete `site-src/` and orphan pages | 2026-12-28 | Open (new); item 1; absorbs E and the `research.html` part of K |
| C | Test one AI concept with 5 people (Rewards live site or Kroger) | 2026-11-30 | Open, 6th review; drop on 2027-01-11 if not run; item 2 |
| I | Proof on first screen; evidence on cards; pause home redesigns | 2026-12-21 | Partly done (card evidence visible); item 3 |
| H | UM-Dearborn case with an AI-checking block | 2026-12-14 | Open, 3rd review, escalated; drop on 2027-01-25 if not started; item 4 |
| J | JaiHind decisions; IRS2Go tester count | 2026-12-21 | Partly done (JaiHind done; IRS2Go SUS count open) |
| E | Remove retracted numbers from public repo | 2026-11-30 | Partly done (`3b5d712`); rest moved to L |
| K | Kroger not affiliated; fix or delete `research.html` | 2026-12-21 | Kroger done (`3c8045e`); `research.html` moved to L |
| x2 | Rewards friends count | 2026-12-07 | Open |
| x5 | `work.html` heading order | 2026-12-14 | Done |
| s-ms | "M.S." on home | 2026-12-21 | Open; folded into item 3 |
| s-rl, s-kc | Research Lens label; Kroger menu contrast | 2026-12-21 | Done |
| G | One target on the first screen | 2026-12-07 | Dropped 12-21 (her choice) |
| s-fc, s-cfpb, 2+4, 1, F, x1, A, B, s1 | Earlier items | | Closed, see week 7 |

---

## 2026-12-21 (week 7)

### The uncomfortable truth first

This morning's new home page looks better and proves less. The numbers that sell her (22+ staff in two stores, usability 31 to 78, 10 drivers tested) are now hidden inside the project cards. On a laptop they appear only when someone hovers over or tabs to a card. On a phone, in the default grid, they never appear. [Certain] (`index.html` lines 488 and 495, plus browser checks at 1440 and 390 px.) The same rewrite removed the "How I work" section, the "In numbers" section, the reference offer and any mention of the M.S. from home. [Certain] The first two were the best research evidence on the page. Three numbers do survive in About me, about 7,000 px down. [Certain]

Second truth: the home page now claims more than her case study does. The JaiHind card says "I mapped the order process with store staff and designed a CRM". The case says "I was the junior on a team of three designers. The senior designers led the direction." [Certain] A reviewer who reads both will trust the card less, and then the other cards. [Likely]

Third truth: home was changed on 12-16 and 12-17, then fully replaced on 12-21. On 12-17 she moved the first project up so it showed on the first screen (775 px down on a laptop). Today it starts at 1,218 px, below the first screen again. [Certain] No user test was run in the same week. [Certain that none is on the site]

What got better: the Kroger case is the strongest AI-judgment work she has published. It audits a live assistant, admits what was not compared, shows a playable conflict between two sources, and has an evaluation plan. [Certain that it is there; Likely that it is her strongest] Rewards now explains why she cut half the product. [Certain]

### What changed since last review (2026-12-14)

16 commits on `main`. All 18 live pages checked match `main` byte for byte. [Certain]

- Kroger grocery assistant replaces Fit Check on home and Work (`ca7f70f`), then gains search, brunch, protein bars, design system and guardrail sections (`b8d97c5`, `b1bb5c2`, `a28b781`, `5fde9a5`).
- Rewards rebuilt with a four-screen tour, interactive receipt and guardrail examples (`f73e4ec`).
- JaiHind 2-minute version now shows the process (`ca3b03f`). Case image viewer and focus ring fixes (`4e3d3b8`).
- Rounds 12 to 14: work moved up, headline changed, shake and magnetic button effects (`52d9491`, `8dce1ac`).
- Home fully replaced (`4f67959`), then timeline and photo autoplay (`904ab46`, `6f60fd4`).

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| G | One target on the first screen (12-07) | Dropped | She has now chosen "across industries" three times (`ce36636`, `4e3d3b8`, `4f67959`). I still disagree: her best work points to internal tools and AI assistants. Repeating it will not help. Item 1 matters more |
| C | Test one AI concept with 5 people (11-30) | Still open, 5th review, ESCALATED with an end date | Rewards: "This is an untested concept." Kroger: "Shopper testing is still ahead." See item 3 |
| H | Point "AI in research" at real work (12-14) | Partly done | Home card now says "In progress". The case still says "Building now, deploying next", and there is still no UM-Dearborn case. See item 4 |
| E | Remove retracted numbers from the public repo (11-30) | Still open, 5th review, ESCALATED | `site-src/src/data.ts` and `site-src/v5/build.py` still return 200. See item 5 |
| s-fc | Source or cut 54% and 78% (12-07) | Dropped | Fit Check is no longer linked from home or Work. The page is still live with both lines, so delete it or leave it unlinked |
| s-cfpb | Rewards $500M wording (12-07) | Done | Claim removed. The page now links the CFPB report for its complaint count (`f73e4ec`) |
| x2 | Rewards: number of friends interviewed | Still open | "I talked with friends who use rewards cards", no count |
| x5 | `work.html` heading order (12-14) | Still open | Same single axe finding. Home no longer links to Work, but case pages do |
| x4 | Prune remote branches | Still open | 99 remote branches (was 94) |

### Site check (2026-12-21)

- First 5 seconds: name, "Product designer & UX researcher" and the line about simplifying complex tasks are readable within about 1.5 s at both sizes. [Certain] The role is clear. The proof is not on that screen. [Certain]
- Accessibility (axe-core 4.10.2, WCAG 2 A/AA, 2.1, 2.2 and best practice, reduced motion, 15 pages at 2 widths): home has 0 violations. Kroger has 1 serious contrast failure in its top menu (3.88:1, needs 4.5:1) and a landmark issue. The Kroger demo has a landmark issue, and Work has the heading issue. The other 11 pages have 0. [Certain]
- Small text: the nine project labels on phones render at 9.4 px. [Certain]
- Speed: every page loaded in under 0.9 s from a local server. Home is 2.55 MB (was 1.25 MB on desktop, 3.42 MB on phone). [Certain] Real phone speed was not measured.
- Mobile: no sideways scroll at 390 px. JaiHind is about 24,900 px tall on a phone. [Certain]
- Links: `resume.pdf` is 404, requested by `about.html` and `research.html`. Home does not link to either page. [Certain]
- Case depth: JaiHind, IRS2Go, EV and Kroger cover problem, evidence, decisions and next steps. FindMe, Omkar and Research Lens show no process image. Their empty "Rough visual goes here" slots are hidden from visitors. [Certain]

### Top improvements, ranked by impact on getting interviews

**1. Put the proof back on the home cards, and make the JaiHind line match the case. (Small. She only needs to approve the wording.)**
What: show one short evidence line on every card at all times, on phones too. Use facts already on the site: JaiHind "22+ staff, 2 stores", IRS2Go "Usability 31 to 78", EV "Tested with 10 drivers", Kroger "Concept, not tested yet". Change the JaiHind sentence to something like "On a team of three designers, I designed the 15 edge cases for a CRM that 22+ staff use across two stores." Shrink the hero photo so JaiHind starts on the first screen. Then leave home alone until item 3 is finished.
Why: the evidence exists and visitors cannot see it. [Certain] Current hiring advice is "Results up front, before the process" ([UXU, 11 Dec 2026](https://newsletter.uxuniversity.io/p/what-hiring-teams-will-look-for-in)). A recruiter turned designer describes giving a homepage ten seconds, and lists vague ownership as a red flag ([Emily Backes, 17 Jul 2026](https://emilybackes.design/post/what-i-actually-look-at-in-a-portfolio-review)).

**2. Add "Decisions that were mine" to JaiHind, and the tester count to IRS2Go. (Medium. Needs her.)**
What: in JaiHind, add one block with two or three decisions. For each, give the options considered, what she proposed, what the senior designers or staff said, and what shipped. In IRS2Go, state how many people took each usability test beside 31 and 78.
Why: Rho is hiring an Associate Product Designer now and asks for two projects, "the before and after", and "be clear about which decisions were yours". It accepts up to two years of experience, counts internships, and calls complex business tools a plus ([Rho, posted 17 Dec 2026](https://www.linkedin.com/jobs/view/4502048057)). JaiHind says she "ideated features" but never names one that was her idea. [Certain] IRS2Go mentions "3 of 6 testers" for one screen but gives no count for the score. [Certain]
Ask her: Which JaiHind feature was your idea? Which idea of yours was rejected or changed, and why? How many people filled in the SUS form before and after, and were they the same people?

**3. Run one 10-minute Kroger test with 5 people. (Medium. Needs her.) 5th review, final ask.**
What: use the live hash brown demo. Ask each person to plan the brunch, then ask "What would you serve the gluten-free guest, and why is one item not in the cart?" Record who noticed the warning and who could explain it. Publish the result with the misses and one design change. This replaces the Rewards test I asked for before, because Kroger is playable today and its plan already names this as "the first thing I'd test".
Why: four of her nine projects are AI concepts or tools, and none has a user test of the design. [Certain] (Magic Apron observed one person using the existing assistant.) Hiring teams ask "can you use AI well, and can you tell when it's wrong?" and "how do you know that's true?" ([UXU](https://newsletter.uxuniversity.io/p/what-hiring-teams-will-look-for-in)). Five people will show problems, not prove the design works, so the page should say "5 people" and avoid percentages. [Certain]
End date: if this is not done by 2027-01-11, I will drop it and suggest showing fewer AI concepts instead.
Ask her: Can you name five people today who buy groceries for someone with a dietary need?

**4. Publish the UM-Dearborn research as a one-screen case. (Medium. Needs her.) 2nd review.**
What: one block with three columns: what UM-GPT said, what the raw student feedback said, and what she changed. Then list the recommendations. Point the home link "How I use AI in research" here instead of Research Lens.
Why: this is her most recent role, yet it is the only job in the timeline without a case study link. [Certain] Vcheck's current associate role lists "AI-assisted synthesis" of research as part of the job ([Vcheck, posted 12 Dec 2026](https://www.linkedin.com/jobs/view/4492819087)).
Ask her: Name one theme UM-GPT got wrong. Which recommendations did an instructor actually use? The old home page said "applied the next" semester and the new one says "shared", so which is correct? What are you allowed to publish?

**5. Fix three contradictions a careful reviewer can find. (Small. One question for her.)**
- Kroger: a large Kroger logo sits beside "My role: AI UX designer", while "unaffiliated with Kroger" appears only at the very bottom. Round 12 had fixed this and the redesign undid it. Put "Concept, not affiliated with Kroger" beside the role. [Certain]
- `research.html`: says Research Lens has 15 tools in one place and 5 in another. It also says Rewards covers "8 of 8" pain points including claims, but the case now says claims were cut. The page is public but not linked from home. Update it or delete it. [Certain]
- `site-src/`: still publicly serves "80+ of about 200 employees", "40% faster per order" and "27% fewer errors", while the JaiHind case says "We didn't measure before and after." Delete the folder. [Certain] 5th review, and still a five-minute job.
Ask her: Is it 5 tools or 15?

### Smaller fixes (when touching these files)

- Home: say "M.S. in Human-Centered Design and Engineering". The new text only says "I studied". Many postings screen for a degree. [Certain about the text; Likely about the impact]
- Kroger: darken the top menu links to reach 4.5:1. [Certain]
- Phones: raise the project labels from 9.4 px to at least 12 px. [Certain]
- Work: fix the one skipped heading level. [Certain]
- About and Research: remove the dead `resume.pdf` links. [Certain]
- Rewards: say how many friends you talked to. [Certain]
- Research Lens: change "Building now, deploying next" to "In progress", matching the home card. [Certain]
- There are now three visual styles: home, Kroger and Rewards, and the other cases. [Certain] Do not start another redesign for this. Align it only after items 1 to 3.
- The weekly task text still says the site is built by `site-src/v5/build.py`. It is plain HTML now, so the text should change before `site-src/` is deleted.

### Trends that apply to her

1. **Entry-level B2B postings ask for clear ownership, and one warns against chatbot portfolios.** Rho (17 Dec 2026, New York, $97,000 to $128,000) wants the options explored and which decisions were hers. It says the role is probably not a fit if "Your portfolio is mostly an AI chatbot case study". [Certain that it says this] For her: keep JaiHind first, and do not add another AI assistant concept. She may be close to its experience limit once her roughly 17 months at JaiHind and two internships are added up, so she should check that. [Likely] [Rho posting](https://www.linkedin.com/jobs/view/4502048057)
2. **AI use is now an ordinary job requirement, so the evidence has to be judgment.** Vcheck (12 Dec 2026, New York, $75,000 to $80,000) wants a portfolio that shows process "including work created with AI-assisted design tools", and prefers B2B or data-heavy experience. C3 AI (20 Dec 2026) wants designers who "design with AI as a core input". [Certain] For her: say what Claude did, what she rejected and why. Kroger has one sentence on this today. [Vcheck posting](https://www.linkedin.com/jobs/view/4492819087), [C3 AI posting](https://www.linkedin.com/jobs/view/4470103129)

Counterpoint: a 1 Dec 2026 summary of an X post claims "the classic 3-4 deep case-study portfolio is dead" and that many prototypes beat depth ([AGI Hunt](https://agihunt.info/en/p/1a22d84f1f78e69c6274a63d9fc)). I would not follow it. It is second-hand, and the Rho posting asks for two projects explained well. [Likely]

Search note: I read five current postings in full, which is a small sample and not a market survey. The UXU article is practitioner advice, not research. [Certain]

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| I | Evidence always visible on home cards; JaiHind line matches the case; pause home redesigns | 2026-12-21 | Open (new); item 1 |
| J | JaiHind "Decisions that were mine"; IRS2Go tester count | 2026-12-21 | Open (new); item 2 |
| C | Test one AI concept with 5 people (now Kroger) | 2026-11-30 | Open, 5th review, escalated; drop on 2027-01-11 if not run; item 3 |
| H | UM-Dearborn case with an AI-checking block; relabel Research Lens | 2026-12-14 | Partly done; item 4 |
| E | Remove retracted numbers from public repo | 2026-11-30 | Open, 5th review, escalated; item 5 |
| K | Kroger "not affiliated" beside the role; fix or delete `research.html` | 2026-12-21 | Open (new); item 5 |
| G | One target on the first screen | 2026-12-07 | Dropped 12-21 (her choice) |
| s-fc | Fit Check 54% / 78% | 2026-12-07 | Dropped 12-21 (case replaced) |
| s-cfpb | Rewards $500M wording | 2026-12-07 | Done (`f73e4ec`) |
| 2+4 | Ship Research Lens | 2026-11-13 | Dropped 12-14; relabel lives in H |
| 1 | Resume | 2026-11-13 | Dropped 12-14 (her choice) |
| F | JaiHind first in Selected work | 2026-12-04 | Done, still first after the redesign |
| x1, A, B, s1 | Earlier closed items | | Done, see week 6 |

---

## 2026-12-14 (week 6)

### The uncomfortable truth first

The site looks more finished than ever, and the evidence behind it has not moved in four weeks. On 12-11 alone there were 10 "rounds" (PRs #77 to #85): a Work page, prototype loops, animated nav icons, a copy-email toast, rubber-band swipe rows, press squash, a Liquid Glass settings popover, and a UX-laws pass (Fitts, Hick, Miller, Doherty, Prägnanz). `js/craft.js` and `css/craft.css` are now about 1,050 new lines. [Certain] In the same week: both AI cases still say "not tested", Research Lens still says "Building, deploying next", and no new fact about her work was added except her rewritten "Where I'm headed". [Certain] A hiring manager does not hire for press squash; they hire for evidence that her research changed a decision and that she can judge AI output. [Likely] The craft is good. It is just no longer the bottleneck, and it has not been for three reviews.

Second truth: her repo publicly serves the numbers she retracted. `https://siddhidesign.github.io/Portfolio/site-src/src/data.ts` returns 200 today and says she "interviewed 80+ of about 200 employees across 10 stores" and staff now send "7 or 8 orders a day, 40% faster per order, with 27% fewer errors". `site-src/v5/build.py` (also 200) says "35+ contextual inquiries". [Certain] The live JaiHind case says 22+ people, 2 stores, and "We didn't measure before and after". [Certain] The repo is public. A careful reviewer who looks at the code (some do, because she says she codes) sees two stories. [Guessing] how often that happens; the fix takes five minutes.

Third truth: the home page now aims at three targets at once. Headline: "I research and design AI products people can trust." Status line: "Open to AI design and research roles in the US." "Where I'm headed" (her own words, `ce36636`): "an AI assistant, a complex internal tool or a customer-facing website ... I'm open to UX, product design and UX research roles across industries." [Certain] I disagree with "across industries" (see item 1).

### What changed since last review (2026-12-07)

15 commits on `main` (PRs #72 to #86). Live home page matches `main` byte for byte. [Certain]

- Fit Check: Kroger pesto with animal rennet, now caught by the redesign (`17516f5`); a section on designing inside five retailers' design systems (`290ecbe`); full story from problem to audit (`2f74f0c`); says Claude built Figma layers and "drafted copy", while "the questions, the rules and every keep-or-cut call stayed with me" (`fa3e03c`). [Certain] That disclosure is exactly what reviewers ask for (see trends). Good.
- Bridge hero and gold scroll thread removed (`5e8f491`, `6ff5e08`). Hero is now plain text on white. [Certain] At 1440 px and 390 px the value line is readable within about 1.5 s. [Certain]
- JaiHind, Fit Check, Rewards are the three Selected work cards, JaiHind first (`c81b75a`). [Certain]
- New "How I work" section: Listen, Synthesize, Design, Test, every method linked to the project it came from (`08a8360`). This makes research visible on the home page. [Certain] Good.
- Every case now has a reading time and a "2-minute version" button (`8d65c0e`). [Certain]
- Ten craft rounds on 12-11 (`6ff5e08` to `abe5936`) as listed above, logged in a new `FEEDBACK.md`.
- "Where I'm headed" rewritten in her words (`ce36636`, 12-13).

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| F | JaiHind first in Selected work (12-04) | Done | `c81b75a`: first card, "Retail · Shipped 2023 to 24", "20+ screens used every day by 22+ staff across 2 stores". Work is still not on the first screen, but the hero no longer uses scroll effects and has a "Skip to work" button, so I am closing it |
| G | Settle positioning, freeze home page (12-07) | Partly done, I disagree with the decision | She decided and wrote it herself (`ce36636`): "across industries". The headline still says AI, the status line says AI roles. Home page was not frozen (10 rounds on 12-11) |
| C | Test one AI concept with 5 people (11-30) | Still open, week 4, ESCALATED to item 2 | `work/rewards.html` and `work/fitcheck.html` still "not tested". Rewards now has its own test plan written on the page ("show the results screen for 5 seconds, target 8 of 10 ...") but it has not been run |
| 2+4 | Ship or relabel Research Lens (11-13) | Dropped as "ship it" (week 6). Relabel folded into item 3 | `work/research-lens.html` still "Building now, deploying next". Five weeks of asking has not moved it, so I stop asking her to ship it. But the home page's only "How I use AI in research" link now points to it (`08a8360`), which raises the cost of the stale label |
| 1 | Resume: publish or remove dead links (11-13) | Dropped (her choice), as announced on 12-07 | `resume.pdf` still 404; About, canvas, anchor and research still request it. One cleanup line kept in smaller fixes |
| E | Stale `build.py` / source files (11-30) | Still open, week 4, ESCALATED to item 4 | Now known to be publicly served (200) with retracted numbers, see truth 2 |
| x2 | Rewards: how many friends interviewed | Still open | Still "Talks with friends who use rewards cards", no count |
| s-fc | Fit Check: name the "2026 shopper survey" (12-07) | Still open | Still "2026 shopper survey" for 54% and 78%, no name or link, now shown twice on the page |
| s-cfpb | Rewards "$500M" wording (12-07) | Partly done | Gone from the home page; `work/rewards.html` still says "Americans lose an estimated $500M in credit card rewards every year (CFPB)". CFPB says "forfeit", which is a different thing from missed stacking |
| s-fc4 | Fit Check home card says 4 retailers (12-07) | Done | Card rewritten (`c81b75a`) |
| x4 | Prune remote branches | Still open, worse | 94 remote branches (was about 75) |

### Site check (2026-12-14)

- Accessibility: axe-core 4.10.2 (WCAG 2 A/AA, 2.1 AA, 2.2 AA, best practice), reduced motion, after full scroll, 14 pages: 0 violations everywhere except `work.html`, 1 `heading-order` issue (a heading level is skipped on the new Work page). [Certain]
- Speed: every page loads under 0.7 s locally (2.2 s for FindMe at 390 px, once). [Certain] Weight at 1440 px: home 1.25 MB, Fit Check 3.84 MB, IRS2Go 3.62 MB, EV 2.47 MB. At 390 px the videos make pages heavier: home 3.42 MB, `work.html` 5.24 MB. [Certain] On a phone on cellular that is noticeable but not broken. [Guessing]
- Mobile (390 px): no horizontal scroll on any page. [Certain] Hero reads cleanly (screenshot). [Certain]
- Links: only failure is `resume.pdf` 404 (About, canvas, anchor). [Certain]
- Case depth: JaiHind has role, problem, methods, outcome and "what I'd do differently". Fit Check is now 2,430 words, the longest case; the "2-minute version" button helps. Research Lens is 782 words with no demo. [Certain]
- New claim to watch: the Kind words cards are stamped "APPROVED MANAGER" and "VERIFIED FOUNDER". [Certain] I cannot check that the quotes and the permission are real, and I did not invent any concern about them. [Guessing] Ask her to confirm both people agreed to be quoted by name.

### Top improvements, ranked by impact on getting interviews

**1. Make the first screen name one target, and let it match the work. (Small. Needs her.)**
I disagree with "open to UX, product design and UX research roles across industries" because a junior candidate who says "anything" gives the reviewer nothing to match against, and her three best cards already point one way: a shipped internal ops tool (JaiHind) and two AI assistants that check before they answer. Here's what I'd do instead: keep her sentence about products real people depend on, and replace the last line with a named lane, for example "I'm looking for product design and UX research roles on AI assistants and the internal tools teams run on." Then make the status line say the same thing. The risk in her approach is specific: reviewers sort portfolios by fit in a few minutes, and "portfolios aimed at everyone blend in" ([UX Planet, Shai, Staff Product Designer, Jan 2026](https://uxplanet.org/why-good-ux-portfolios-never-get-interviews-in-2026-11-hiring-red-flags-6ea28fb2f9b3)); 73% of hiring decision-makers open the project closest to the role ([UXfolio, 27 Nov 2026](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)). [Certain that the sources say this; Likely that it applies]
Ask her: Which roles did you actually apply to in the last two weeks? If most were AI or internal-tool roles, the site should say so.

**2. Run the Rewards test she already wrote. (Medium. Needs her.) Week 4, escalated.**
What: the Rewards page already states the test: show the results screen for 5 seconds (target 8 of 10 name the best store and the real price), then a purchase walkthrough (target 9 of 10 finish in order). Run it with 5 to 10 people this week, even over video calls, and replace "not tested with users yet" with what happened, including misses.
Why: the headline promises "AI products people can trust" and the two AI cards on the home page both say untested. [Certain] Pretty screens and a textbook process are now the baseline that AI makes cheap; what separates a junior is proof of real product thinking ([Niki Tisza, "How to get interviews as a UX designer in 2027", 13 Dec 2026](https://medium.com/ai-in-design/how-to-get-interviews-as-a-ux-designer-in-2027-new-portfolio-rules-342a08e1fbde)). [Likely] A written test plan that never runs reads worse after four weeks than no plan. [Guessing]
Ask her: Can you get 5 people by 12-21? Also: Money Anchor ("6 of 8 trusted", IRB) is tested AI work and is still unlinked. Is there a reason it is off the site?

**3. Point "How I use AI in research" at work that exists. (Medium. Needs her.)**
What: the new How I work section ends with "How I use AI in research: Research Lens", which opens a page that says "Building, deploying next". [Certain] Today, change that status to "In progress" (or "Paused") and drop "deploying next". Then give the link a real target: her UM-Dearborn research (feedback from 45+ students across 2 courses, synthesised with UM-GPT, "5 recommendations each semester, applied the next") has no case page at all, only one row in The path. [Certain] A one-screen case with one block "What UM-GPT said / What I found when I checked the raw feedback / What I changed" would be the strongest AI-judgment evidence on the site, because it has a real outcome (recommendations applied). [Likely]
Why: Fin says AI fluency is "a baseline expectation" and wants to see how people actually work with it ([Fin, 27 Nov 2026](https://fin.ai/blog/how-we-hire-designers-at-fin)). UXfolio's reviewers want candidates to say what AI did and what they changed ([UXfolio](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)). Fit Check now does this for design (`fa3e03c`); nothing does it for research. [Certain]
Ask her: Which recommendations were applied, in which course? Can you name one theme UM-GPT produced that you corrected or rejected? Can any student feedback be shown (anonymised), or only summarised?

**4. Remove the retracted numbers from the public repo. (Small. No new info needed.) Week 4, escalated.**
What: delete `site-src/` (or at least `site-src/src/data.ts`, `site-src/v3`, `v4`, `v5`) and fix "(part-time)" in `site/api/sidi.js`, or move retired code to a private repo. In the same pass, rename `FEEDBACK.md` from "Designer feedback log" to "Change log", or say who gave each round: rounds 8 and 9 read like instructions to an AI ("checked against both UX laws skills Siddhi shared"), not feedback from other designers. [Likely]
Why: these files are served at her portfolio URL today and contradict her case study (truth 2). [Certain] She corrected JaiHind to be defensible; this finishes the job.

**5. Source or cut the two Fit Check statistics. (Small. No new info needed, unless she has the source.)**
What: "54% of AI shoppers double-check everything" and "78% assume brands pay their way into AI picks" are credited only to "2026 shopper survey", twice. Name and link the survey, or cut both lines. [Certain] they have no source on the page.
Why: Fit Check is the second card and its whole argument is trust in AI claims. An unsourced number in a case about checking claims is the easiest thing for a reviewer to catch. [Likely]

### Smaller fixes (when touching these files)

- `work.html`: fix the one skipped heading level (axe `heading-order`). [Certain]
- Remove the `resume.pdf` checks from About, canvas, anchor and research, or add the file. (Resume item is dropped; this is just the 404 cleanup.) [Certain]
- Rewards: say how many friends you talked to. [Certain] still missing.
- Rewards: change "lose an estimated $500M" to "forfeit about $500M (CFPB 2023)", or cut it. [Certain] the page still says "lose".
- Phones: consider loading card videos only on tap or when in view on 390 px; `work.html` is 5.24 MB on mobile. [Certain about weight; Guessing about impact]
- Kind words: confirm Priyanka Jain and Shabaan Hossain agreed to be quoted by name; if so, the "VERIFIED" stamps are fine.
- Prune the 94 remote branches.
- This review's scheduled task still says the site is "built by site-src/v5/build.py". It is plain HTML with no build step now (README). She may want to update the task text.

### Trends that apply to her

1. "Pretty screens and the textbook process" are now a commodity; juniors need one artifact that proves product thinking. Niki Tisza, "How to get interviews as a UX designer in 2027 (new portfolio rules)", AI in Design on Medium, 13 Dec 2026: "AI just made 'pretty screens and the standard textbook design process' free". It also claims hiring managers filter out 90% of junior portfolios in under 5 seconds; that number has no source, so treat it as opinion. [Certain that it says this; Guessing on the 90%] For her: ten rounds of craft polish are exactly the part that got cheaper. A run test, or a shown AI correction, is the part that did not. [Medium](https://medium.com/ai-in-design/how-to-get-interviews-as-a-ux-designer-in-2027-new-portfolio-rules-342a08e1fbde)
2. Hiring posts now ask for AI-built prototypes and lightweight testing together. Digify's "Product Designer (AI Prototyping)" posting (Sep 2026, Singapore, so not US and not this month) says "Your portfolio should show AI-built prototypes, not just polished screens" and asks for someone who runs "lightweight user testing". Fin (27 Nov 2026) says the same about prototypes in code. [Certain that they say this] For her: she already builds in code with Claude; the missing half is the lightweight test (item 2). [freehire listing](https://freehire.me/jobs/product-designer-ai-prototyping-202609-digify-ypzwiemt), [Fin](https://fin.ai/blog/how-we-hire-designers-at-fin)

Search note: I found few hiring-manager pieces dated this month; the job-list newsletter for 11 Dec 2026 ([Astrolabium](https://astrolabium.substack.com/p/823-ux-jobs-added-11-december-2026)) lists 823 UX roles but no commentary. [Certain]

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| G | One target on the first screen (I disagree with "across industries") | 2026-12-07 | Partly done; item 1 |
| C | Test one AI concept with 5 people (Rewards) | 2026-11-30 | Open, week 4, escalated; item 2 |
| H | Point "AI in research" at real work: UM-Dearborn case with an AI-checking block; relabel Research Lens | 2026-12-14 | Open (new); item 3 |
| E | Remove retracted numbers from public repo; relabel FEEDBACK.md | 2026-11-30 | Open, week 4, escalated; item 4 |
| s-fc | Source or cut Fit Check 54% / 78% | 2026-12-07 | Open; item 5 |
| 2+4 | Ship Research Lens | 2026-11-13 | Dropped 12-14 (week 6); relabel lives in H |
| 1 | Resume | 2026-11-13 | Dropped 12-14 (her choice); 404 cleanup in smaller fixes |
| F | JaiHind first in Selected work | 2026-12-04 | Done (`c81b75a`) |
| s-cfpb | Rewards $500M wording | 2026-12-07 | Partly done (home fixed, Rewards page not) |
| x1 | JaiHind heading order | 2026-12-04 | Done (`3b4bf93`) |
| A | Honest process images | 2026-11-16 | Done |
| B | Contrast; Fit Check weight | 2026-11-16 | Done |
| s1 | FindMe 28% method | 2026-11-13 | Done (removed) |

---


## 2026-12-07 (week 5)

### The uncomfortable truth first

The hero changed 11 times in one day and none of the five open items closed. Since the 12-04 review there are 21 commits on `main` (PRs #51 to #71). Eleven of them (#61 to #69, all on 12-05) rebuilt the hero around a full-screen bridge photo, including one revert (`5d7d264`). [Certain] The resume is still a 404, JaiHind is still not in Selected work, both AI cases still say "not tested yet", Research Lens still says "Building, deploying next", and `build.py` still holds the retracted JaiHind numbers. [Certain]

Second truth: the new hero quietly moved her away from her own target. "Where I'm headed" now reads "AI experiences people can trust, in retail, finance and e-commerce, where one wrong answer costs someone real money." [Certain] The words "B2B", "workflow" and "tools" appear in the hero only as history ("marketing websites for a B2B label maker"). [Certain] A hiring manager for a B2B workflow or ops-tool role reads this as a consumer AI designer. [Likely] Either the target changed (fine, but then the review brief should change too) or the hero is off-message. Ask her which.

Third truth: the first thing a visitor sees is a photo of a bridge, and the first project is an untested concept. At 1440 px and 390 px the whole first screen is the photo with text over it; the first case card is about two screens down, and it is Fit Check ("CONCEPT ... Not tested yet"). [Certain] In the UXfolio survey of 100+ hiring decision-makers (27 Nov 2026), about a third simply open the first project, 73% open the one closest to the role, and 35% stop reading when a portfolio leans on heavy scroll effects. [Certain that the survey says this] The bridge hero is scroll-driven ("the real arch lights up between them on scroll", `254d663`). [Certain] Whether it counts as "heavy" is a judgment call; it is not heavy at reduced motion. [Guessing]

### What changed since last review (2026-12-04)

21 commits on `main`. Live home page matches `main` byte for byte. [Certain]

- Accessibility pass: 320 px reflow, back-link target size, unique case link names, JaiHind heading order fixed, captions (`.vtt`) on every reel, no text under 12 px (`3b4bf93`, `6dc5439`, 12-04). [Certain]
- Path section: month and year on every role, FindMe row describes content and design-system work, JaiHind row has a "Read the case study" button, "Next" row added then removed (`a121656` to `881c4f6`, 12-04).
- Hero rebuilt as a full-screen bridge photo: "Hi, I'm Siddhi. I design and research AI products, starting with the people who'll use them", past work on the left bank, "where I'm headed" on the right, arch lights on scroll; a clickable-story-with-proof-numbers version was added and reverted the same day (`8a8980d` to `953046e`, 12-05). Camera cursor retired. New bridge colour theme.
- About: selfie replaces the river photo (`f6bda4c`).
- Fit Check: Kroger added as a fifth retailer. She recorded Kroger's live AI assistant on 7 Dec on "Plan 4 weeknight dinners for 2 under $60, one of them vegetarian"; it asked nothing, planned four vegetarian dinners and hid doubled quantities. The redesign reads the task back first and shows every item and quantity before the cart (`85dda0b`). [Certain] This is the first concrete, dated example on the site of her checking an AI's output against the user's intent. Good work.

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| 1 | Resume aligned with corrected JaiHind facts, published, linked (11-13) | Still open, week 5, ESCALATED: last call | `resume.pdf` not in repo; live URL 404 today; About, canvas and anchor pages still request it |
| C | Test one AI concept with 5 people (11-30) | Still open, week 3, ESCALATED | Fit Check and Rewards cards still "not tested yet". Money Anchor (`work/anchor.html`) still unlinked. Kroger audit (`85dda0b`) tests a retailer's AI, not her design with people |
| F | JaiHind back in Selected work, first (12-04) | Partly done | Hero now names the JaiHind CRM and "22+ of them"; Path row has a case button (`e40a326`). Still not one of the three Selected work cards, and not first |
| 2+4 | Real AI-checking example; ship or relabel Research Lens (11-13) | Partly done, week 5, ESCALATED | First half done well by the Kroger audit in Fit Check (`85dda0b`). Second half untouched: `work/research-lens.html` still "Building, deploying next", timeline "Nov 2026" |
| E | Delete or update stale `build.py` / README / `sidi.js` (11-30) | Still open, week 3, ESCALATED | `site-src/v5/build.py` and `site-src/v3/content.py` still contain "35+ contextual inquiries", "27% fewer employee errors", "2-3 → 7-8 orders"; last touched 11-29. `site/api/sidi.js` still says "(part-time)" |
| x1 | JaiHind heading-level skip | Done | `3b4bf93`; axe clean |
| x2 | Rewards: say how many friends were interviewed | Still open | Still "friends who shop with rewards cards", no count |
| x3 | Pause home restyling until items 1 to 3 are done | Not followed | 11 hero commits on 12-05 |
| x4 | Delete `obm-review-fixes` branch | Still open | Still on remote; there are now about 75 remote branches |

### Site check (2026-12-07)

- Accessibility: axe-core 4.10.2 (WCAG 2 A/AA, 2.1 AA, best practice), reduced motion, after full scroll: 0 violations on all 13 pages tested (home, About, 11 work pages). [Certain] axe cannot measure text contrast over the bridge photo; the text has a shadow and looked readable in screenshots at both widths. [Guessing]
- Speed and weight (served locally from `main`, identical to live): every page loads in under 0.5 s; home 1.34 MB at 1440 px, heaviest case is EV at 1.39 MB, Fit Check down to 1.11 MB. [Certain] Not a problem.
- Mobile (390 px): no horizontal scroll on any page. [Certain] The hero splits into two narrow text columns (about 170 px each) over the photo, about 8 words a line. Readable but cramped. [Certain that it splits; Guessing that it hurts]
- Links: only failure is `resume.pdf` (404 on About, canvas, anchor). [Certain]
- Facts checked: "Americans lose an estimated $500M in card rewards a year (CFPB)" is real; the CFPB's 2023 card market report says consumers "forfeit about $500 million in rewards each year" ([CFPB Circular 2024-07, note 5](https://www.consumerfinance.gov/compliance/circulars/consumer-financial-protection-circular-2024-07-design-marketing-and-administration-of-credit-card-rewards-programs/)). [Certain] But forfeited rewards (expired, lost on closure) are not the same as money missed by not stacking apps, which is what Rewards fixes. [Likely] Fit Check's "54% of AI shoppers double-check everything" is credited only to "2026 shopper survey", with no name or link. [Certain]

### Top improvements, ranked by impact on getting interviews

**1. Put JaiHind first in Selected work and let the work start on the first screen. (Small. No new info needed.)**
What: make JaiHind the first card ("Shipped. Bulk-order CRM, order to cash, used by 22+ staff in 2 stores. I owned 15 edge cases."), with one real edge-case screen as the visual. Then shrink the bridge hero so the top of that card shows on the first screen at 1440 px, or add one "Selected work" line with the three case names right under the "Hi, I'm Siddhi" line.
Why: a third of reviewers open the first project, 73% open the one closest to the role ([UXfolio, 27 Nov 2026](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)). Today the first project is an untested concept two screens down, and her only shipped B2B workflow tool is not a card at all. [Certain] Fin's design hiring post (27 Nov 2026) says B2B teams need to see you are "comfortable with complexity and can think in systems" ([Fin](https://fin.ai/blog/how-we-hire-designers-at-fin)); JaiHind's 7 stages and 15 edge cases are exactly that. [Likely]
Ask her (optional): Is the JaiHind CRM still in use today? "Still in daily use in 2026" would be a true outcome.

**2. Ship Research Lens this week, or relabel it. (Medium. Needs her.) Week 5, last call.**
What: if it runs end to end, put a 2 to 3 minute screen recording on the page (synthetic or consented data) that shows one answer with participant-level citations and one "the data can't support this" answer, plus the repo link if it can be public. Change status to "Working, demo below". If it does not run yet, change the status to "In progress" and remove "deploying next" today; after five weeks the promise reads as stale.
Why: Fin now treats AI fluency as "a baseline expectation" and draws a line between designers who build functional prototypes with tools like Claude Code and those who generate mockups; it says side projects are "strong signal" and it prefers "raw, working files or prototypes over polished decks" ([Fin, 27 Nov 2026](https://fin.ai/blog/how-we-hire-designers-at-fin)). [Certain that Fin says this] A designer who built a working MCP server in TypeScript is that signal, but only if someone can see it run. [Likely] This is now worth more than any home page change.
Ask her: Does Research Lens answer a question end to end today? Can the repo be public?

**3. Test Rewards or Fit Check with 5 people. (Medium. Needs her.) Week 3, escalated.**
What: 5 people, one core task each ("find the real price for these AirPods" or "plan 4 dinners for 2 under $60"), record task success and one moment each where they trusted or doubted the assistant. Replace "Not tested yet" with what happened, even if mixed. Rewards' prototype is already clickable, so it is the cheaper one.
Why: the hero still promises "AI experiences people can trust", and every AI card says untested. [Certain] The Kroger audit shows she can find where an AI misreads intent; a test shows whether her redesign fixes it for people. That is the difference between a concept and evidence. [Likely]
Ask her: Can you get 5 people through Rewards before 12-14? Was Money Anchor's "6 of 8 trusted" a real study, and why is it off the site?

**4. Decide the resume today. (Small. Needs her.) Week 5, last call: drop next week if unchanged.**
What: either commit `resume.pdf` to the repo root on `main` (it auto-appears on About, research and canvas, since those pages already link it) and add "Resume" to the home nav, or delete the `fetch("resume.pdf")` checks from About, canvas and research and stop linking it. Before publishing, make sure it says "22+ people", not "35+ contextual inquiries", and has no "7–8 orders a day" or "27% fewer errors".
Why: five reviews running, 404 every week. [Certain] Recruiters often read on their phones ([UXfolio](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)), where a one-tap resume matters. [Likely] If it is still open on 12-14, I will mark it Dropped (her choice) and stop raising it, because repeating it is not helping.
Ask her: Do the resume and LinkedIn still carry the old JaiHind numbers?

**5. Settle the positioning in the hero, then freeze the home page. (Small. Needs her.)**
What: decide whether the target is B2B workflow and ops tools with AI, or consumer AI in retail and finance. If B2B, change "Where I'm headed" to name it (for example "AI that does real work inside the tools teams run on: orders, payments, support"), which also matches the JaiHind case. Then stop changing the home page until items 1 to 3 are done.
Why: the brief says B2B workflow tools; the hero says retail, finance and e-commerce shoppers. [Certain] Hiring managers sort portfolios by fit in minutes; 65% spend under four minutes on a first look ([UXfolio](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)). [Certain that the survey says this] Eleven hero commits in one day suggests the hero is carrying a decision that has not been made. [Guessing]
Ask her: Which roles are you applying to this month, B2B tools or consumer AI?

### Smaller fixes (when touching these files)

- Fit Check: name and link the "2026 shopper survey" behind 54% and 78%. [Certain] it has no source.
- Rewards and home card: say "forfeit about $500M in rewards a year (CFPB 2023)" instead of "lose", or drop it, since the CFPB number is about forfeited rewards, not missed stacking. [Likely]
- Home card for Fit Check still says "4 retailers" and lists Best Buy, Walmart, Home Depot and Target; the case now has Kroger as the fifth. [Certain]
- Stale source files (item E, week 3): delete `site-src/v3`, `site-src/v4`, `site-src/v5` or mark them retired in the README, and fix "(part-time)" in `site/api/sidi.js`. [Certain] they still contain retracted numbers. This weekly review's own instructions also still say the site is "built by site-src/v5/build.py"; she may want to update the scheduled task text.
- Rewards: add how many friends were interviewed.
- Prune old remote branches (about 75), starting with `obm-review-fixes`.

### Trends that apply to her

1. AI fluency is now a baseline, and building beats mocking. Fin (Intercom's AI agent company), "How we hire designers at Fin", John Moriarty, 27 Nov 2026: "AI fluency ... now it's a baseline expectation"; there is "a meaningful difference between someone using Claude Code (or similar) to build functional prototypes and someone generating mockups"; side projects give "strong signal"; they want designers "comfortable with complexity" who "think in systems". For her: Research Lens (a working MCP server) and JaiHind (systems, edge cases) are her two best answers, and neither is on the first screen. [Fin](https://fin.ai/blog/how-we-hire-designers-at-fin)
2. Reviewers pick the closest project, skim on phones, and notice AI-written copy. UXfolio, "State of UX Portfolios 2026" (100+ hiring decision-makers, 8 interviews, 27 Nov 2026): 73% open the project closest to the role; 65% spend under four minutes on a first look; 35% stop at heavy animation or scroll effects; 100% have noticed AI use, mostly through "buzzwords without real detail" (68%) and "polished writing with no personal voice" (62%); they advise saying what AI did and what you changed. For her: the Kroger section ("asked for one vegetarian dinner, it planned four") is the kind of specific, personal detail that reads as hers; more of the site should sound like that. [UXfolio](https://blog.uxfol.io/how-hiring-managers-review-ux-portfolios/)

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| F | JaiHind first in Selected work; work on first screen | 2026-12-04 | Partly done (in hero and Path, not a card) |
| 2+4 | Real AI-checking example; ship or relabel Research Lens | 2026-11-13 | Partly done (Kroger audit); Research Lens week 5, last call |
| C | Test one AI concept with 5 people | 2026-11-30 | Open, week 3, escalated |
| 1 | Resume: align, publish, link (or remove the dead links) | 2026-11-13 | Open, week 5, last call; Dropped on 12-14 if unchanged |
| G | Settle positioning (B2B vs consumer AI) in the hero; freeze home page | 2026-12-07 | Open (new) |
| E | Delete or update stale build.py / README / sidi.js | 2026-11-30 | Open, week 3, moved to smaller fixes |
| x1 | JaiHind heading order | 2026-12-04 | Done (`3b4bf93`) |
| A | Honest process images | 2026-11-16 | Done |
| D | Hero picture matches the words | 2026-11-30 | Done, then replaced by the bridge hero (see G) |
| B | Contrast; Fit Check weight | 2026-11-16 | Done |
| s1 | FindMe 28% method | 2026-11-13 | Done (removed) |
| 3 | Curriculum case | 2026-11-13 | Done (archive) |
| 5 | Deliberate lead card | 2026-11-13 | Folded into F |

---


## 2026-12-04 (week 4)

### The uncomfortable truth first

The JaiHind numbers are gone, and with them the only measured business result from shipped work. On 11-30 the site led with "2–3 → 7–8 orders a day" and "27% fewer errors". The rebuilt case (`99659dc`, `ec79d71`, 12-03) now says "We didn't measure before and after", calls her "the junior on a team of three designers", and says "We talked to 22+ people" where the old version said "35+ contextual inquiries". [Certain] That correction is the right call and makes the case far more defensible in an interview. [Likely] But it has two consequences she has to act on:

1. If her resume, LinkedIn or any application she has already sent still says "7–8 orders a day", "27% fewer errors" or "35+ contextual inquiries", a recruiter who compares them to the site will see two different stories. [Guessing] whether they still do; I cannot see her resume or LinkedIn. This is the single most important thing to check this week.
2. The site now has no measured outcome from real shipped work. What is measured is from course projects (IRS2Go SUS 31 → 78, EV SUS 78.75 with 10 drivers) or team-reported (Omkar 30–40% more orders, labelled). [Certain]

Second truth: the headline now promises "AI experiences people trust", and nothing on the site has measured trust. Both AI cases in Selected work are labelled "not tested yet" (Fit Check, Rewards), and the one tested AI project, Money Anchor, is still unlinked (`work/anchor.html`). [Certain]

Third truth: the time is going into the frame, not the picture. 26 commits since 11-30: the home page changed again (opt-in radio, photo pinboard, white background, portrait viewfinder, lenses removed), JaiHind was deleted (`363609d`) and restored the same day (`99659dc`). [Certain] The three things that would most raise interview odds (a resume, a tested AI project, one real AI-checking example) need her, not more styling, and none of them moved. [Likely]

### What changed since last review (2026-11-30)

26 commits on `main`, PRs #26 to #50. Live home page matches `main` byte for byte. [Certain]

- Short case format for EV, Magic Apron, Research Lens, FindMe, Omkar; real screen on every card (`bd57140`, `9a16713`, 11-30).
- FindMe rewritten with "confirmed numbers only"; the unsourced 28% is gone; says "Pre-launch during my internship, so no usage data yet" (`adeb6ad`, 12-01).
- JaiHind removed (`363609d`, 12-02), then rebuilt as a full order-to-cash CRM case: 7 stages, 15 edge cases she owned, honest role, honest impact, "what I'd do differently" (`99659dc`, `ec79d71`, 12-03). "Part-time" dropped from the role (`508925f`).
- Rewards rebuilt around the pre-purchase pivot (`421cbc5`): cut tracking and claims after finding Plaid and Rakuten cannot see rewards. Still "not tested yet".
- Video reels on home cards and case pages (`421cbc5`, `ebf267a`).
- Home: hero is now her portrait in a camera viewfinder; "Lenses" section removed; archive "See them all" button removed; white background (`f64cd0b`, `2af0c4c`, `27c7f0d`, `9865e4c`, `d36ea30`). Project cards now say value "For shoppers" and "For the retailer" (`22930e8`).
- New, not live on GitHub Pages: a React home page and "Sidi", an AI assistant that answers only from a fixed fact list, as a Vercel serverless function in `site/` (`869a951`). Not linked from the live site. [Certain] Its fact list still says JaiHind "(part-time)", which the site removed. [Certain]

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| 1 | Add resume.pdf and a Resume link on home (11-13) | Still open, week 4, ESCALATED | `resume.pdf` not in repo; live URL 404 today; home nav has no Resume; About, canvas and research pages still request it (404) |
| C | Put tested AI work on home (11-30) | Still open, week 2 | Selected work is Fit Check (concept), Rewards (concept), IRS2Go (course, tested). Money Anchor still unlinked. Hero now claims "people trust" |
| 2+4 | Real AI-checking example; ship or shelve Research Lens (11-13) | Still open, week 4, ESCALATED | "Lens 02" animation removed with the lenses section (`27c7f0d`), so the claim now lives only in About text ("Every AI theme goes back to the raw quotes"). Research Lens page still "Building, deploying next" |
| A | Honest process images (dot-vote caption) (11-16) | Done | JaiHind rebuilt; sketches and sticker caption gone; now says "Drawn from our research. I don't have photos of the old books and sheets" |
| D | Hero picture matches the words (11-30) | Done, differently | Hero shows her portrait, not the Rewards concept (`f64cd0b`). New gap moved to C (the words now over-claim) |
| E | Fix stale build.py / README source of truth (11-30) | Still open, week 2, worse | `site-src/v5/build.py` last touched 11-23 and still contains the old JaiHind claims ("35+ contextual inquiries", "5 stores visited by me"). Running it would overwrite the corrected case. README still describes `cases/*.html` and a photography home |
| B | Fit Check image weight (11-16) | Done | Fit Check rebuilt short: 7 images; page about 3.2 MB at 1440 px, most of it the reel video |
| s1 | FindMe 28% method (11-13) | Done | Removed in `adeb6ad`; page states no usage data yet |
| 5 | Proof line in hero; deliberate lead card (11-13) | Regressed | On 11-30 JaiHind was the first card. Today JaiHind is not in Selected work; it is only reachable from the Path section and the Numbers list |
| x | Delete stale `obm-review-fixes` branch | Still open | Branch still on the remote |

### Site check (2026-12-04)

- Speed: 14 pages served locally from `main` (identical to live) load in 0.4 to 0.8 s. Home about 1.4 MB at 1440 px including reels; Rewards 2.3 MB, IRS2Go 2.3 MB, Fit Check 3.2 MB, story.html 3.6 MB. [Certain] Fine for a portfolio.
- Accessibility: axe-core 4.10.2 (WCAG 2 A/AA + best practice), reduced motion, after full scroll: 0 violations on 12 of 14 pages. JaiHind has one `heading-order` issue (moderate); `story.html` has two `region` issues (best practice). [Certain]
- Mobile (390 px): no horizontal scroll on home, About, JaiHind, Rewards. [Certain] The mobile header shows only Sound and Motion toggles, no Work or About links. [Certain] Whether that matters with a single scrolling page is a judgment call. [Guessing]
- Links: only broken request is `resume.pdf` (404 on About, canvas, research). [Certain]
- First 5 seconds (1440 px): "Siddhi researches and designs AI experiences people trust", then "I've designed marketing websites, B2B SaaS products and CRM operational dashboards for a retailer", next to a large portrait framed as a camera viewfinder (REC, AF LOCKED, f/1.8). The value is clear in words. [Certain] The B2B CRM is named in the subline but not shown until the Path section. [Certain] The portrait reads as a casual indoor photo at half the screen; a hiring manager may prefer to see work there. [Guessing]
- JaiHind case quality: now the strongest B2B evidence on the site. Three user groups, constraints, three principles, 7 stages each tied to a research problem, 15 edge cases with a consistent pattern (say what happened, cost in rupees and days, 2 or 3 options with one recommended, approver above a limit, drafted customer message), an adoption story, and an honest "measure before we ship". [Certain] This is exactly the workflow-tool thinking B2B roles screen for. [Likely]

### Top improvements, ranked by impact on getting interviews

**1. Make the resume match the corrected story, then publish it. (Small. Needs her.) Week 4, escalated.**
What: (a) check the resume, LinkedIn and any portfolio PDF for "7–8 orders a day", "27% fewer errors", "35+ contextual inquiries", "part-time", and align them with the JaiHind page as it is now. (b) Commit `resume.pdf` to the repo root on `main` and add "Resume" to the home nav. If she does not want it public, remove the dead `resume.pdf` checks from About, canvas and research instead, so the item can close.
Why: four reviews running, still a 404 today. [Certain] Since 12-03 there is a second reason: the site and older documents may now disagree about the same project, and inconsistency is the fastest way to lose a recruiter's trust. [Likely]
Ask her: Do the resume or LinkedIn still carry the old JaiHind numbers? Where did "2–3 → 7–8 orders a day" and "27%" come from, and is any part of it still true and sourceable?

**2. Test one AI concept with 5 people, so "people trust" is earned. (Medium. Needs her.) Week 2.**
What: run Rewards (prototype is already clickable) or Fit Check with 5 people. Record task success on the core task ("find the real price for these AirPods" or "will this TV mount fit my TV?") and one moment where a person trusted or doubted the assistant, and why. Put that on the card in place of "Not tested yet", even if it is mixed. Or, if the Money Anchor study (6 of 8 trusted) was real, bring it back as one of the three frames.
Why: the hero claims trust; both AI cases say untested. [Certain] Current hiring commentary says speculative concepts "show craft but not judgment" ([Fountain Institute, Jun 2026](https://www.thefountaininstitute.com/blog/senior-product-designers-hired)), and an AI agent design posting asks how candidates handled "user trust, transparency, and control" ([Assembled, Product Designer AI Agents](https://designproject.io/jobs/product-designer-ai-agents-at-assembled-blxhn4)). Rewards already shows real judgment in its pivot; one small test would turn it into evidence. [Likely]
Ask her: Why was Money Anchor taken off? Can you get 5 people through Rewards in the next 10 days?

**3. Put JaiHind back in Selected work, first. (Small. No new info needed; one optional fact from her.)**
What: make JaiHind the first of the frames (four frames, or swap out Fit Check). Lead with what is true and strong: "Shipped. 22+ staff, 2 stores, 7 stages from call to cheque. I owned 15 edge cases." Use one edge case (bounced cheque, or "we can't meet their date") as the card visual instead of a generic screen.
Why: it is her only shipped B2B workflow tool and the best match for the roles she wants, but today a visitor reaches it only through the Path section. [Certain] "Shipped, traceable work beats case studies" ([Fountain Institute](https://www.thefountaininstitute.com/blog/senior-product-designers-hired)). [Likely] that this card does more for B2B screens than either concept.
Ask her (optional): Is JaiHind still using the CRM in 2026? Could Priyanka confirm any single after-launch fact (for example, bulk orders now run through it, or bounced cheques caught on the dashboard)? A confirmed "still in use 2 years later" is an outcome.

**4. Show one real AI-checking moment, or ship Research Lens. (Medium. Needs her.) Week 4, escalated: decide this week.**
What: pick one. (a) On the EV case, add a short "What the AI said / what the reviews said / what I changed" block from the 16,767-review Colab work. (b) Record a 3-minute run of Research Lens on synthetic or consented data showing a participant count and a NOT SUPPORTED answer, and change its status. (c) If neither is possible in two weeks, change Research Lens to "In progress, demo on request" and stop claiming "deploying next". Note: the Sidi assistant in `site/` (answers only from a fact list) is a third, already-built way to show grounded AI, if she deploys and links it with a short note on how it refuses. [Guessing] whether a portfolio chatbot reads as substance or gimmick to a given hiring manager.
Why: "Fast is AI's job, true is mine" is still the core promise, and after four weeks the site has no concrete instance of it. [Certain] Recruiters want to see how you used AI "and explain their choices" ([Design Buddies, Sep 2026](https://designbuddies.substack.com/p/design-hiring)).
Ask her: One theme the Colab clustering got wrong on the EV reviews, and how you caught it. Is Research Lens running end to end?

**5. Delete or update the stale source files. (Small. No new info needed.) Week 2.**
What: delete `site-src/v5/` (or update it), rewrite the README to say the HTML files are the source, and fix "(part-time)" in `site/api/sidi.js`. Update this review's own instructions, which still say the site is built by `build.py`.
Why: `build.py` now contains the exact JaiHind claims the site just corrected. Anyone (including an AI assistant) who runs it would put them back on the live site. [Certain]

### Smaller fixes (when touching these files)

- JaiHind: fix the one heading-level skip axe reports. [Certain]
- Rewards: still no count of friends interviewed ("I talked to friends who shop with rewards cards"). [Certain]
- Pause home page restyling until items 1 to 3 are done. [Guessing] that a hiring manager will notice the difference between this week's and last week's home page; they will notice a missing resume.
- Delete `obm-review-fixes`. [Certain] it still exists.

### Trends that apply to her

1. Shipped beats speculative, and judgment beats craft. The Fountain Institute's "What Actually Gets Senior Product Designers Hired in 2026" (Jun 2026): "Shipped, traceable work beats case studies"; concept redesigns "show craft but not judgment"; and "No AI signals" is a red flag. For her: lead with JaiHind (item 3), and make Rewards' feasibility pivot the headline of that case, since it is real judgment. [Fountain Institute](https://www.thefountaininstitute.com/blog/senior-product-designers-hired)
2. AI agent roles in B2B ask for trust and evaluation, for non-technical operators. Assembled's "Product Designer, AI Agents" (posted Jun 2026) wants "3+ years ... shipping production B2B software", AI agents for non-technical operations teams, "user trust, transparency, and control", and "building, observing, evaluating" agents. Recruiter Carl Wheatley (Design Buddies, Sep 2026): hiring teams want people who use AI "well and explain their choices". JaiHind's users (non-technical sales and accounts staff) plus Rewards' read-only rules are close to this brief; a tested AI flow would close the gap. [Assembled posting](https://designproject.io/jobs/product-designer-ai-agents-at-assembled-blxhn4), [Design Buddies](https://designbuddies.substack.com/p/design-hiring)

Note: I did not find a strong hiring-manager source dated this month; both sources above are from mid 2026 and are opinion pieces or a single posting. [Certain]

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| 1 | Resume: align with corrected JaiHind facts, publish, link on home | 2026-11-13 | Open, week 4, escalated |
| C | Test one AI concept with 5 people (or restore Money Anchor) | 2026-11-30 | Open, week 2 |
| F | JaiHind back in Selected work, first | 2026-12-04 | Open (new) |
| 2+4 | Real AI-checking example; ship or relabel Research Lens | 2026-11-13 | Open, week 4, escalated: decide this week |
| E | Delete or update stale build.py / README; fix sidi.js | 2026-11-30 | Open, week 2 |
| 5 | Deliberate lead card | 2026-11-13 | Regressed (JaiHind left Selected work); folded into F |
| A | Honest process images | 2026-11-16 | Done |
| D | Hero picture matches the words | 2026-11-30 | Done (portrait) |
| B | Contrast; Fit Check weight | 2026-11-16 | Done |
| s1 | FindMe 28% method | 2026-11-13 | Done (removed) |
| 3 | Curriculum case | 2026-11-13 | Done (archive) |
| s2, s3 | Money Anchor "6 of 8"; Magic Apron section | 2026-11-13 | Done earlier (Money Anchor later removed, see C) |

---


## 2026-11-30 (week 3)

Note: no review ran on 2026-11-23, so this one covers two weeks of changes (2026-11-16 to 2026-11-30, 48 commits on `main`, PRs #5 to #25).

### The uncomfortable truth first

The site now looks more like an AI product designer and proves it less. Every AI project on the home page is untested: Rewards says "Working prototype, not tested yet", Fit Check says "CONCEPT", and Research Lens still says "Building, deploying next". [Certain] The one AI project that had been tested with people, Money Anchor ("6 of 8 testers fully trusted", per the 11-13 and 11-16 reviews), was taken off the site in `9b815ee` (11-28); `work/anchor.html` is still in the repo, unlinked. [Certain] And two of the four featured "frames" lead with numbers that are not results: "8 of 8 pain points ... answered" (her own check of her own design) and "4 → 1 retailers, one component set". They sit under a promise that "each one starts with the number it moved, or the one it is built to move". [Certain] They are labelled honestly (PROTOTYPE, CONCEPT), but a skimming hiring manager reads the big number first. [Likely] Lena Kul, a design hiring manager writing on 2026-11-12, says portfolios with "case studies ... without business impact" get rejected in the first 10 seconds and tells candidates to "show real metrics" ([checklist](https://lenakul.substack.com/p/the-senior-staff-product-design-portfolio)).

Second truth: the resume is still missing, now for the third review in a row. The new home page has no Resume link at all, and every other page still fires a 404 for `resume.pdf`. [Certain]

### What changed since last review (2026-11-16)

A lot. Live site matches `main` byte for byte on the home page. [Certain]

- Fit Check rewritten for a "v6 task-first redesign", shorter case with a 30-second summary, before/after slider, retailer-matched screens (`f1a3a08`, `29028a5`, `c8e3c14` and others, 11-17 to 11-23).
- New research-first home page `research.html` for UX Researcher roles (`b3055d6`, 11-17).
- Experience shown as a resume-style list; experience case studies unlinked, files kept (`cbc2810`, 11-23).
- New Rewards case (AI shopping agent "Roney", Figma prototype, not tested); Money Anchor removed from the site (`9b815ee`, `fc0d99d`, `d1925b9`, 11-28).
- New home page, twice: photography theme (`68fce01`), AI-first hero with rotating words "dashboards, B2B tools, workflows, AI chat" (`2d72168`), feature-zoom cover loops (`0b95599`, `cb90063`), then the "Frames" home with number-led cards, path, four lenses, impact numbers and "Behind the lens"; old home kept as `story.html` (`f190eca`, 11-30).
- Case pages: click-to-enlarge, step jump links, calmer type (`92ea99b`, 11-29). Vercel config added (`10179c7`).
- Housekeeping risk: since 11-23 the live HTML is edited by hand. `site-src/v5/build.py` still builds only 6 case pages and an old home; running it today would drop Rewards, JaiHind and the new home. [Certain] (tested: build output lacks `work/jaihind.html` and `work/rewards.html`, and `index.html` differs). The repo README describes yet another structure (`cases/*.html`, `css/store.css`). [Certain] This review's own instructions point at `build.py`, so they are out of date too.

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| 1 | Add resume.pdf (11-13) | Still open, week 3, ESCALATED | Not in repo; live URL 404 today; home page no longer links a resume at all; About and all case pages still request it |
| 2+4 | Real AI-checking moment plus checkable Research Lens (11-13) | Partly done, week 3, ESCALATED | Home "Lens 02" now says "Let AI read everything. Check every theme against real quotes" with an animation (`f190eca`), but it is a generic illustration, not a real case. Rewards "Plot twist: I checked what the agent could really see" is real AI judgment about feasibility (good), but not checking AI output. Research Lens still "Building, deploying next", no repo or demo. |
| 3 | Reorder home or rebuild curriculum case (11-13) | Done (by demotion) | Curriculum is now in the "+6 archive", not featured. Page itself still thin, but it no longer costs first impressions. |
| 5 | Proof line in hero; deliberate lead card (11-13) | Mostly done | JaiHind (shipped, "2–3 → 7–8" orders a day, 27% fewer errors) is now the first card and the first number a visitor sees after the hero. Hero names "B2B tools" and "AI chat". Remaining gap: hero image (see item 4 below). |
| A | Make process images honest (11-16) | Still open, week 2 | `work/jaihind.html` still says "with dot-vote stickers on the team favourites" on the rendered sketches; Money Anchor, EV and IRS2Go sketches still "redrawn for this page" |
| B | Design Quality label contrast; Fit Check image sizes (11-16) | Contrast done; images changed | axe-core 4.10.2 finds 0 violations on 14 pages today. Fit Check images were replaced by v6 screens (largest 175 KB cover); page is about 5.2 MB after a full scroll at 1440 px because it now has 69 images, only 21 lazy-loaded. |
| s1 | FindMe 28% method (11-13) | Still open | "28% more engagement on brand pages" still has no source, period or method |
| s2, s3 | Money Anchor "6 of 8"; Magic Apron empty section | Done earlier | Note: Money Anchor itself has since been removed (see truth above) |
| x | Delete stale `obm-review-fixes` branch | Still open | Branch still on the remote |

### Site check (2026-11-30)

- Speed: 14 pages served locally from `main` (identical to live) all load in 0.3 to 1.2 s. Home is light (about 300 KB after scroll). Heaviest: Fit Check 5.2 MB at 1440 px, EV 1.7 MB, JaiHind 1.3 MB. [Certain]
- Accessibility: axe-core 4.10.2 (WCAG 2 A/AA + best practice) found 0 violations on all 14 pages at 1440 px and on home at 390 px, run with reduced motion. [Certain] Not checked: the Sound and Motion toggles with a screen reader. 
- Mobile: no horizontal scroll at 390 px on any page. [Certain]
- Links: only broken request is `resume.pdf` (404 on 13 pages). [Certain]
- First 5 seconds (1440 px): headline "Siddhi Manche designs [dashboards / B2B tools / workflows / AI chat] teams actually use." Next to it, the first visual is the Rewards consumer phone app, an untested concept. [Certain] So the words say B2B dashboards and the picture says consumer fintech concept. Camera chrome (f/1.8 · 1/250s · ISO 400, AF LOCKED, REC FRAME 01/36, a Sound toggle) sits around it. [Certain] Whether a hiring manager finds the photography theme charming or noisy is a judgment call. [Guessing]
- Rewards case: real strengths. Clear agent rule ("never buys, pays, adds offers, moves points or sends anything as you"), four dropped ideas with reasons, a genuine feasibility check that changed the design, sourced market stats (CFPB, LendingTree). [Certain] Weak spot: research is "conversations with friends" with no count of people. [Certain]

### Top improvements, ranked by impact on getting interviews

**1. Put tested AI work back on the home page. (Medium. Needs her.)**
What: either (a) bring Money Anchor back as one of the four frames if its user study was real, or (b) run a quick test of the Rewards prototype with 5 people this week (it is already clickable from Home). Record task success for the 4 tasks and one moment where someone trusted or distrusted Roney. Then replace "8 of 8 pain points" on the card with what you observed, even if it is mixed ("4 of 5 found their net price; 3 of 5 didn't trust the claim draft"). Replace "4 → 1 retailers" on the Fit Check card with the design decision instead of a number, or add Fit Check's own test plan line.
Why: see the truth above. For AI roles, a small honest test beats a polished untested concept. [Likely] Figma's open "Product Designer, AI Models" role (updated 2026-10-27) asks the designer to "oversee evaluation quality" ([posting](https://boards-api.greenhouse.io/v1/boards/figma/jobs/5711913004)): testing and judging AI output is the job.
Ask her: Why was Money Anchor removed? Was the 6-of-8 trust study real, and can it come back? Can you get 5 people through the Rewards prototype this week? How many friends did you talk to for Rewards?

**2. Add the resume. (Small. Needs her: the PDF.) Week 3, escalated.**
What: commit `resume.pdf` to the repo root on `main`, and add a visible "Resume" link to the new home nav (it was dropped in the Frames redesign).
Why: three reviews running. Recruiters screening for US roles usually want the resume before any case study, and right now there is no way to get it without emailing you. [Certain] that it is missing, [Likely] that it costs screens. If there is a reason not to publish it (privacy, still editing), say so and this item becomes "remove the dead resume check from every page" instead.

**3. Make "I check every theme" provable with one real example, then decide Research Lens. (Medium. Needs her.) Week 3, escalated.**
What: replace the generic "Lens 02" animation's content with one real EV moment: the theme the AI proposed, 2 or 3 of the actual quotes, what you found when you read them, and what changed. For Research Lens: either ship a 3 to 5 minute recording of one real query (synthetic or consented data) showing a citation it got wrong or a NOT SUPPORTED answer, or take it out of the archive until it runs. Three weeks of "Building, deploying next" reads as abandoned. [Likely]
Why: it is still the core promise of the site ("Fast is AI's job. True is mine.") and still has no concrete instance. [Certain] Evaluation work is what AI design roles now list (Figma posting above).
Ask her: One time the Colab clustering on the 16,767 EV reviews produced a theme that did not hold up when you read the quotes. What was it? Is Research Lens running end to end?

**4. Match the hero picture to the words, lead with shipped work. (Small. No new info needed.)**
What: when the rotating word is "dashboards" or "B2B tools", show the JaiHind portal (shipped, measured); show Rewards only on "AI chat". Or simply start the cover loop on JaiHind. Consider trimming the camera chrome (AF LOCKED, ISO, REC) so the work is the loudest thing in the first screen.
Why: the first visual today is an untested consumer concept under a B2B headline. [Certain] Kul: "Your work and who you are show up in the first scroll... treat the site itself as your first design deliverable" ([checklist](https://lenakul.substack.com/p/the-senior-staff-product-design-portfolio)). The theme itself is a taste call. [Guessing]

**5. Fix the sticker caption and the source of truth. (Small. No new info needed for the code part.) Process images: week 2.**
What: (a) delete "with dot-vote stickers on the team favourites" from the JaiHind sketch caption unless a dot vote really happened on those layouts. (b) Either update `build.py` and the README to match the hand-edited site, or delete the stale build files and say in the README that the HTML is the source. Then update this review's instructions to match.
Why: (a) a reconstructed image that implies a team event is the fastest way to lose an interviewer's trust in every number. [Likely] (b) Anyone (including an AI assistant) who runs `build.py` today will silently wipe Rewards, JaiHind and the new home. [Certain]
Ask her: Did the JaiHind team dot-vote on paper layouts? Any real photo or Figma file from 2023 to 2024?

### Smaller fixes (when touching these files)

- Rewards: say how many people you talked to ("conversations with 6 friends"). [Certain] the count is missing.
- FindMe: "28% more engagement on brand pages" still needs a source, period and method. [Certain]
- Fit Check: add `loading="lazy"` to the 48 images below the fold; page is 5.2 MB after scroll. [Certain]
- Delete the `obm-review-fixes` branch or say why it stays. [Certain] it still exists.

### Trends that apply to her

1. Ten-second screens and real metrics. Lena Kul's Senior/Staff Product Design Portfolio Checklist (2026-11-12): recruiters and hiring managers "give it 10 seconds", reject case studies "without business impact", and want "your work and who you are" in the first scroll; "cut your studies down to 2 or 3, show real metrics". Supports items 1 and 4: lead with JaiHind's shipped numbers, turn concept numbers into tested ones. [The Senior/Staff Product Design Portfolio Checklist](https://lenakul.substack.com/p/the-senior-staff-product-design-portfolio)
2. AI design roles now include evaluation. Figma's "Product Designer, AI Models" posting (updated 2026-10-27) describes the role as bridging AI research and design and to "oversee evaluation quality". Her Research Lens and EV synthesis are the right raw material, but only if one real evaluation is shown (item 3). [Figma posting](https://boards-api.greenhouse.io/v1/boards/figma/jobs/5711913004)

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| C | Put tested AI work back on home (restore Money Anchor or test Rewards; fix concept-card numbers) | 2026-11-30 | Open (new) |
| 1 | Add resume.pdf and a Resume link on home | 2026-11-13 | Open, week 3, escalated |
| 2+4 | Real AI-checking example; ship or shelve Research Lens | 2026-11-13 | Partly done, week 3, escalated |
| A | Honest process images (dot-vote caption) | 2026-11-16 | Open, week 2 |
| D | Hero picture matches the words; lead with shipped work | 2026-11-30 | Open (new) |
| E | Fix stale build.py / README source of truth | 2026-11-30 | Open (new) |
| 3 | Reorder home or rebuild curriculum case | 2026-11-13 | Done (curriculum demoted to archive) |
| 5 | Proof line in hero; deliberate lead card | 2026-11-13 | Mostly done (JaiHind first) |
| B | Design Quality contrast; Fit Check image sizes | 2026-11-16 | Contrast done; Fit Check lazy-loading open |
| s1 | FindMe 28% method | 2026-11-13 | Open |
| s2 | Money Anchor "6 of 8" | 2026-11-13 | Done, then case removed (see C) |
| s3 | Magic Apron empty section | 2026-11-13 | Done |

---

## 2026-11-16 (week 2)

### The uncomfortable truth first

Some of the "process" on the site was made this month, not during the project, and one image implies an event that may not have happened. The JaiHind marker sketches (`assets/jaihind/jh-sketches-desktop-tablet.webp`) are rendered by a Python script (`site-src/v5/jh_paper.py`, commit `ec92986`, 2026-11-15) to look like marker on paper on a wooden desk, with heart and star stickers. The caption says "with dot-vote stickers on the team favourites." The project ended in Jul 2024. [Certain] The caption does say "Redrawn for this page", which is honest, but the stickers tell a reader a team vote happened on these sheets. [Certain] Money Anchor, EV and IRS2Go also show sketch flows "redrawn for this page from the shipped screens" (commit `a715d2d`). [Certain] A senior designer who asks "can you walk me through these sketches?" in an interview will find out in one question, and that can cost trust in every number on the site. [Likely] Current hiring advice points the other way: "If the process is interesting, show the Figma files: messy, in progress, honest" ([Tom Scott, Verified Insider](https://verifiedinsider.substack.com/p/faq-design-hiring-in-2026)).

Second truth: the resume is still a 404 on every page (checked today). [Certain]

### What changed since last review (2026-11-13)

A big three days. All on `main`, live site matches `main` on the home page byte for byte. [Certain]

- `2510095` (11-14): case studies rebuilt in the Figma case-study format (empathize, define, ideate, design, test).
- `a715d2d` (11-14): research artifacts from team decks and sheets added with sources; "redrawn" sketch flows on 5 cases; JaiHind "40%" replaced with measured order times; a "Now" line in the hero linking Research Lens.
- `274961a`, `6afe725`, `ec92986`, `42a924c` (11-15, PRs #1 to #4): JaiHind expanded with team, scope, 35+ contextual inquiries, 30+ requirements, "2 to 3 orders a day" to "7 to 8"; rendered rough-idea and marker sketches; old dashboard image removed.
- `ceacd45` (11-16): new Fit Check case (4 retail AI assistants, concept, untested), now the first card on the home page. Curriculum case moved from 1st to 6th.
- `84ca993`, `2bdcdc0` (11-16): "Design Quality" section on every case with annotated screens (visual, accessibility, design system).
- `700464e` (11-16): Fit Check images re-uploaded at about 3x the size (cover 131 KB to 400 KB).

### Status of earlier suggestions

| # | Suggestion (first raised) | Status | Evidence |
|---|---|---|---|
| 1 | Add resume.pdf (11-13) | Still open (week 2) | `resume.pdf` not in repo; live URL returns 404 today |
| 2 | Show moments where she checked AI output (11-13) | Still open (week 2) | No "what the AI said / what I found / what changed" block on any page. Fit Check's "wrong in six places" twist is about her own design versus published research, not about checking an AI. The EV preview box never shipped. |
| 3 | Reorder home or rebuild curriculum case (11-13) | Partly done | `ceacd45` moved curriculum to 6th. The page itself still has no findings, course names or artifact. New issue: the lead card is now an untested concept (see item 4 below). |
| 4 | Ship and link a Research Lens demo (11-13) | Still open (week 2) | Page still "Building, deploying next", no repo or demo link. The new "Now" line in the hero points visitors straight at this unfinished page. |
| 5 | Proof line in hero, "product designer" label (11-13) | Still open (week 2) | Hero unchanged: label "UX Researcher and Designer", no result in the first screen at 1440 px |
| s1 | FindMe 28% unexplained (11-13) | Still open | Still only in hero and summary, no method |
| s2 | Money Anchor lead with "6 of 8" (11-13) | Done | Home card and case hero both say "6 of 8 testers fully trusted" |
| s3 | Magic Apron empty "How I got there" (11-13) | Done | Section removed in the `2510095` rebuild |

### Site check (2026-11-16)

- Speed: every page loaded in 0.8 to 2.0 s from this test machine. [Certain] Home at 1440 px pulls about 1.05 MB after a full scroll; the largest file is the Fit Check cover at 400 KB, re-uploaded in `700464e`. Last week's 350 KB was likely measured without a full scroll, so the jump is partly method. [Likely]
- Accessibility (axe-core 4.10.2, WCAG 2 A/AA + best practice, 12 pages at 1440 px): one real new failure. The red "Design system used" label in the new Design Quality section is white on #ef4f3e, 3.58:1 at 11 px, below the 4.5:1 AA minimum, on 8 case pages. [Certain] It sits next to an annotation that praises small text passing AA, which a careful reviewer will notice. [Likely] axe also flagged text caught mid fade-in by the scroll reveal; those are timing artifacts, not real failures. [Likely]
- Mobile: no horizontal scroll at 390 px on any of the 12 pages. [Certain]
- Links: the only broken internal link is `resume.pdf` (404). [Certain]
- Case depth: Fit Check is the strongest new writing on the site. It names the 4 assistants, the 3 goals, a rejected idea with a reason, and says plainly "Nothing here has been tested with shoppers yet", with a concrete Wizard-of-Oz test plan. [Certain] That honesty is exactly right; it is the lead position that is the risk.

### Top improvements, ranked by impact on getting interviews

**1. Make every process image honest about when it was made. (Medium. Needs her.)**
What: for JaiHind, Money Anchor, EV and IRS2Go, use real artifacts from the time where they exist (photos of paper sketches, Figma frames, FigJam boards, the team decks already cited). Where nothing survives, either drop the sketch, or keep it as a clearly labeled diagram: "Reconstructed in Nov 2026 from the shipped screens to show the layouts we compared", with no desk, no stickers and no paper texture. Remove "dot-vote stickers on the team favourites" unless a dot vote happened on those layouts.
Why: see the uncomfortable truth above. Hiring managers now reward messy, real process over polish ([Verified Insider](https://verifiedinsider.substack.com/p/faq-design-hiring-in-2026)), and "Polish hides gaps" is literally the lesson in your own Fit Check case. One faked-looking artifact can discount the 27% and the 7 to 8 orders a day too. [Likely]
Ask her: Do you have any photo, Figma file or FigJam board of JaiHind sketches from 2023 to 2024? Did the team actually dot-vote? Same question for Money Anchor, EV and IRS2Go.

**2. Add the resume. (Small. Needs her: the PDF.) Week 2.**
What: put `resume.pdf` at the repo root on `main`. The hidden Resume links appear on their own.
Why: still the fastest fix with direct screening impact. [Certain] that it is missing. Will be escalated next week if still open.

**3. Show one real moment of checking AI, and make Research Lens checkable. (Medium. Needs her.) Week 2.**
What: merge last week's items 2 and 4 into one deliverable: a 3 to 5 minute screen recording (or a short annotated transcript) of you running a real query through Research Lens or UM-GPT on synthetic or consented data, catching something the AI got wrong or overcounted, and what you did. Embed it on the Research Lens page and link it from the hero's "Now" line. Add the repo link if it can be public.
Why: your hero promises "I check every finding myself", and the new "Now" line sends visitors to a page that says "building, deploying next" with nothing to try. [Certain] Current advice: "Record a 5-minute Loom of you working with AI, prompting, editing, making judgment calls. This is now more impressive than a polished Behance case study" ([Fountain Institute](https://www.thefountaininstitute.com/blog/senior-product-designers-hired)). Prototyping in code is now a core requirement at many AI-product companies ([AI Goodies review of postings](https://aigoodies.beehiiv.com/p/design-job-requirements-2026)). [Likely] that this is the single most differentiating addition for AI roles.
Ask her: Is Research Lens running end to end yet? Can the repo be public? One real time an AI theme or count was wrong and you caught it?

**4. Fix the first screen and the first card together. (Small. No new info needed for the hero; a decision from her on order.) Week 2 for the hero.**
What: (a) add one proof line under the hero paragraph using facts already on the site, for example "Shipped a portal for about 200 retail staff across 10 stores (27% fewer errors). Designed an AI budgeting coach 6 of 8 testers fully trusted." (b) Decide the lead card on purpose. For B2B roles, put JaiHind first (shipped, measured, field research). For AI roles, Fit Check first is defensible, but then put "Concept, not yet tested" on the card itself, not only inside the case.
Why: the first screen still shows no company, product or result. [Certain] Fit Check is one month old and untested, and "a beautiful redesign that shipped and moved no metrics is, from a hiring perspective, equivalent to a concept project" ([Fountain Institute](https://www.thefountaininstitute.com/blog/senior-product-designers-hired)). Your best B2B proof is now the third card, behind FindMe. [Certain] Relevance to the role beats everything else ([Verified Insider](https://verifiedinsider.substack.com/p/faq-design-hiring-in-2026)), so one order will not fit both audiences; a second home order or a role-specific link (for example `?for=b2b`) could, but that is optional. [Guessing]

**5. Fix the Design Quality contrast and shrink the Fit Check images. (Small. No new info needed.)**
What: darken the "Design system used" label background (for example to #c63a2b, which measures about 5.2:1 with white) in `site-src/v5/site.css`; re-export the 9 Fit Check images from `700464e` at the earlier sizes (the cover was 131 KB).
Why: a section that argues for accessibility should pass it. 3.58:1 on 8 pages. [Certain] Tripled image weight on the home page's first card for no visible gain at card size. [Likely]

### Smaller fixes (when touching these files)

- Curriculum case: still no findings, course names or artifact (last week's questions still stand). [Certain]
- FindMe: "28% more engagement on brand pages" still has no method or period. Ask her for the source. [Certain]
- Branch `obm-review-fixes` is still on the remote with unrelated history. Delete it or say why it stays. [Certain] that it exists.

### Trends that apply to her

Nothing citable was published this month that I could verify; these are the most recent credible pieces I found, so treat the dates as stated.

1. Real, messy process beats polished process. Tom Scott (Verified Insider, Feb 2026): "Pulling up Figma files that are days/weeks old, walking through concepts that aren't finished... can be more compelling than a polished case study," and designers who admit what could have been better "come across as more credible." Applies to item 1 above, and supports keeping Fit Check's honest "not tested" framing. [FAQ: Design Hiring in 2026](https://verifiedinsider.substack.com/p/faq-design-hiring-in-2026)
2. Show AI work as it happens, and build. Fountain Institute (Jun 2026) recommends a 5-minute recording of working with AI and making judgment calls; AI Goodies' review of postings at Anthropic, Linear, Notion, Stripe and others (May 2026) finds prototyping in code now a core requirement and UX research postings down about 71% since early 2022. Applies to items 3 and 4. [Fountain Institute](https://www.thefountaininstitute.com/blog/senior-product-designers-hired), [AI Goodies](https://aigoodies.beehiiv.com/p/design-job-requirements-2026)

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| A | Make process images honest (real artifacts or clearly reconstructed, no fake dot votes) | 2026-11-16 | Open (new) |
| 1 | Add resume.pdf | 2026-11-13 | Open, week 2 |
| 2+4 | Real AI-checking moment plus checkable Research Lens demo (merged) | 2026-11-13 | Open, week 2 |
| 3 | Reorder home or rebuild curriculum case | 2026-11-13 | Partly done (reordered; curriculum page still thin) |
| 5 | Proof line in hero; deliberate lead card | 2026-11-13 | Open, week 2 |
| B | Design Quality label contrast; Fit Check image sizes | 2026-11-16 | Open (new) |
| s1 | FindMe 28% method | 2026-11-13 | Open |
| s2 | Money Anchor "6 of 8" | 2026-11-13 | Done |
| s3 | Magic Apron empty section | 2026-11-13 | Done |

---

## 2026-11-13 (week 1)

### The uncomfortable truth first

Your strongest promise is not proven anywhere. The hero says "AI helps me read at scale, but I check every finding myself." No case study shows a single moment where you checked an AI finding and it was wrong, or where checking changed a decision. To a hiring manager for AI products, that line currently reads as a slogan, not a skill. [Certain] And the Resume button in the nav, footer and About page returns a 404 on every page. [Certain]

### What changed since last week

This is the first review, so there is no earlier list to grade. Changes in `main` over the last 8 days (all 2026-11-09):

- `7425777` and `8362a6e`: full redesign into the cube template (new `site-src/v5/build.py`, new CSS and motion). All 9 case pages re-rendered.
- `302f49c`: new headline, "A research-led designer who turns messy experiences into clear ones."
- `c8abb2e`, `55dbad8`: intro now ends on checking AI findings and designing the fix.
- `4092f73`: interaction layer (splash, scroll reveals, parallax, dock, previews).
- Live site matches a local build of `main` byte for byte on the home page. [Certain]
- Note: branch `obm-review-fixes` (2026-10-24) has unrelated history to `main` and was never merged. It looks like a stale preview. Delete it or say if it still matters. [Likely]

### Site check (2026-11-13)

- Speed and weight: pages load in about 0.4 to 1.4 s from this test machine. Home about 350 KB at desktop, 100 KB at mobile. Magic Apron is the heaviest at about 1.6 MB (two research videos). Fine. [Certain]
- Accessibility: axe-core 4.10 (WCAG 2 A/AA plus best practice) found 0 violations on all 11 pages at 1440 px, and on home at 390 px. Images have alt text. Reduced motion shows all content at once. [Certain]
- Mobile: no horizontal scroll at 390 px on any page. [Certain]
- Missing: `resume.pdf` is not in the repo. Resume links in nav, footer and About are hidden by script until it exists, so nothing looks broken, but there is no resume to open. Each page logs one 404 from the existence check. [Certain]
- Not reviewed: per the build session, a case-page section map, magnetic buttons, a View bubble, and an EV "Where I checked the AI" box exist in a preview that is not live yet. This review covers only what is live on `main`. [Certain]
- Empty sections: Research Lens and Magic Apron both have a "How I got there" heading with nothing (or only a plot twist) under it. [Certain]

### Top improvements, ranked by impact on getting interviews

**1. Add the resume. (Small. Needs her: the PDF.)**
What: add `resume.pdf` at the repo root. The hidden links will then appear on their own.
Why: recruiters and ATS-driven screeners usually want the resume before a case study. Right now a recruiter on the site has no way to get one without emailing you. [Certain] that it is missing, [Likely] that it costs screens.

**2. Prove "I check every finding myself" with real moments. (Medium. Needs her.)**
Progress note: the build session says an EV "Where I checked the AI" box exists in a preview and is waiting on a real example from you. Good start. It needs the real example, then the same block in Money Anchor and the curriculum case.
What: in Money Anchor, EV and the curriculum case, add one short block each: "What the AI said / What I found when I checked / What changed." Show the AI theme next to the raw quotes or numbers. Even one case where the AI was right but overcounted (your own Research Lens point about three quotes from one person) is strong.
Why: it is your headline claim and the core of the AI-product pitch. Current guidance says hiring managers want to see AI as a partner "without losing your judgment" ([Everyday UX, Mar 2026](https://www.everydayux.net/ux-portfolios-2026/)). Right now there is zero evidence of that judgment on the site. [Certain] that it is missing, [Likely] that it is the most persuasive addition you can make.
Ask her: Can you name one time AI (UM-GPT, Colab, Claude) produced a theme or number you rejected or corrected? What was it, and what did you do instead?

**3. Stop leading with your thinnest case. (Medium. Needs her for the rebuild.)**
What: the first card on the home page is the curriculum research. That page has no findings at all: no gap you found, no names of the 2 new courses, no artifact, no image. It is all counts (50+ papers, 43 students). Either move JaiHind (shipped B2B tool, 27% fewer errors) and Money Anchor (AI trust, IRB study) to the top, or rebuild the curriculum page with 3 actual findings, the course names, and one board or slide.
Why: hiring managers often open only the first case. JaiHind and Money Anchor already show problem, research, rejected ideas, outcomes and next steps. The curriculum page does not. [Certain] about the gap, [Likely] about the skim behavior.
Ask her: What were the 2 courses called and are they on the catalog? What were the top 3 gaps you found? Can you show one affinity board or recommendation slide (blurred if needed)?

**4. Finish Research Lens and show it working. (Medium to large. Needs her: repo status.)**
What: link the repo (or a public demo), add a short screen recording or transcript of one real query that returns participant IDs and the NOT SUPPORTED section, and fill the empty "How I got there" section. Use synthetic or consented data.
Why: AI product design postings now ask for building, not just prompting. Sigma Computing's Senior Product Designer, AI role asks for "recent hands-on AI tooling experience, not just prompting, but building" and "experience writing evals, agents, prompt libraries, or skills" ([posting](https://job-boards.greenhouse.io/sigmacomputing/jobs/7767897003)). Research Lens is exactly that kind of proof, but today it is "building, deploying next" with no link, so it cannot be checked. [Certain] that it has no link, [Likely] that a working demo would set you apart from other early-career candidates.
Ask her: Is the repo public or can it be? Is there a dataset you can show (synthetic or consented)?

**5. Put proof in the first screen, and lean "product designer". (Small. No new info needed.)**
What: under the hero paragraph, add one line of proof using facts already on the site, for example: "Shipped an order portal for ~200 retail staff (27% fewer errors). Designed an AI budgeting coach 6 of 8 testers fully trusted." Consider "Product designer, research-led" as the role label instead of "UX Researcher and Designer".
Why: at 1440 px the first screen is a headline and a Rubik's cube, with no company, product or result visible. The value is clear in tone but not in evidence. [Certain] On the label: US user researcher hiring is down about 66% from 2022 and research tasks are being folded into product design specs ([UX Research + AI, Nov 12 2026](https://uxroh.substack.com/p/reading-lennys-job-market-data-as)). Leading with "designer who researches" matches more open roles. [Likely]

### Smaller fixes (do when touching these files)

- FindMe: "28% more engagement on brand pages" appears in the hero but nowhere in the body. Say what was measured, over what period, and what you changed that drove it. Ask her for the source. [Certain] that it is unexplained.
- Money Anchor: "75% fully trusted the AI (6 of 8)". A percentage on 8 people reads as overclaiming. Lead with "6 of 8". [Likely]
- Magic Apron: "How I got there" has only a plot twist. One or two sentences on method would close it. [Certain]

### Trends this month that apply to her

1. UXR roles are shrinking, design roles are absorbing research. About 1,800 US user researchers hired in the past year, down 66% from 2022, and product and design specs increasingly include research. Implication: pitch as a product designer with unusually strong research, not as a researcher. [UX Research + AI, Nov 12 2026](https://uxroh.substack.com/p/reading-lennys-job-market-data-as)
2. AI design roles want builders with judgment. Postings ask for hands-on building, evals and released work, and portfolio advice stresses showing judgment over AI rather than AI use. Implication: items 2 and 4 above. [Sigma Computing, Senior Product Designer, AI](https://job-boards.greenhouse.io/sigmacomputing/jobs/7767897003), [Everyday UX](https://www.everydayux.net/ux-portfolios-2026/)

### Status tracker

| # | Suggestion | First raised | Status |
|---|---|---|---|
| 1 | Add resume.pdf (links auto-hide until then) | 2026-11-13 | Open |
| 2 | Show AI-checking moments in AI cases | 2026-11-13 | Open (EV box in preview, needs her example) |
| 3 | Reorder home or rebuild curriculum case | 2026-11-13 | Open |
| 4 | Ship and link Research Lens demo | 2026-11-13 | Open |
| 5 | Proof line in hero, product designer label | 2026-11-13 | Open |
