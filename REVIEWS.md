# Portfolio reviews

Weekly review log for https://siddhidesign.github.io/Portfolio/. This branch (`portfolio-reviews`) only holds this file. It never touches the live site.

Tags: [Certain] checked directly, [Likely] strong evidence, [Guessing] judgment call.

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
