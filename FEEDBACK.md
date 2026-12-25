# Designer feedback log

Each round of feedback from other designers, and what changed because of it. Newest first.
Add a new round at the top with the date, who said it (or "a designer" if they'd rather not be named), their words, and what we changed.

## Round 20 · December 2026

**What we heard:** check the case studies against a hiring guide. Titles should say what changed, and a case should show a disagreement and how it ended.

| Change | Where |
|---|---|
| All 8 case titles say what changed. The old question stays as a smaller line below. | `work/*.html`, `.asked` in `css/studies.css` |
| JaiHind shows two disagreements and how they ended: the credit check, and the paper book. | `work/jaihind.html`, `.turns-two` in `css/studies.css` |

## Round 19 · December 2026

**What we heard**

Siddhi shared a design leader's case study and asked us to look at how it explains the work. It puts results above the story, says what each one means for the business, and closes with named lessons.

**What changed**

| Ask | Change | Where |
|---|---|---|
| Results first | All three JaiHind results sit at the top with their source labels and the caveat about other causes. | `work/jaihind.html` `.wins`, `css/studies.css` |
| Why it matters | One business reason under each result, from facts already in the case. | same |
| No repeats | The end section no longer repeats the three numbers. It says what changed day to day. | `work/jaihind.html` `#impact` |
| No overlap | "22+" no longer runs into its label in the research strip on laptops. | `css/scroll.css` `.rnarrow` |
| Named lesson | The closing heading is now "Plan the switch as part of the design". | `work/jaihind.html` `#next` |

## Round 18 · December 2026

**What we heard**

Siddhi is applying to B2B and ecommerce teams and picked "B2B filter plus fixes".

**What changed**

| Ask | Change | Where |
|---|---|---|
| Closest work first | A "B2B & commerce" filter with JaiHind, Kroger and Omkar Labels. Share it as `index.html?filter=commerce#work`. | `index.html` |
| How AI is used | One line in About: AI sorts reviews and transcripts, then each theme is checked against the raw quotes. | `index.html` |
| Kroger demo on phones | The "built for a laptop" note now fits the screen and links to the case study screens. Before, the wide page pushed it out of view. | `work/kroger-demo.html` |
| Wording | "I led" and "I owned" now say what was done. The IRS2Go reel transcript keeps "I owned" because it matches the words in the video. | `work/kroger.html`, `work/jaihind.html`, `work/ir2go.html` |

## Round 17 · December 2026

**What we heard**

Siddhi: lead with JaiHind, fix the JaiHind numbers, say what problem FindMe solved, add one tradeoff, one decision and what changed to every case, and say plainly that Kroger and Rewards are not tested with users.

**What changed**

| Ask | Change | Where |
|---|---|---|
| Lead with JaiHind | JaiHind is the first and largest card on the home page, first on the Work page and in the menu, and case study 01. FindMe is 02. | `index.html`, `work.html`, `js/craft.js`, `work/*.html` |
| One set of JaiHind numbers | Confirmed by Siddhi: 22+ people interviewed, 30+ gave feedback, 80+ people use the CRM. "22+ staff used it" is gone. All 80+ are across 10 stores (corrected Dec 23). 15 exceptions, not 9. | home, Work, `work/jaihind.html`, `about.html`, `story.html`, `site/` |
| FindMe's line | "10 templates, 25+ components" became "One layout put the wrong work first. Now students open with projects, doctors with publications." It also shows 800 portfolios since launch, confirmed by the CEO. | home, Work, `work/findme.html` |
| Tradeoff, decision, change | A "How I got there" row near the top of all 8 cases, also in the 2-minute version. It uses facts already in each case. | `work/*.html`, `css/studies.css` `.turns` |
| Untested concepts | "Concept" stays. "Not tested with users" is on both home cards, both Work cards and the top of both cases. | home, Work, `work/rewards.html`, `work/kroger.html` |

## Round 16 · December 2026

**What we heard**

Siddhi picked three more motions from a list of six.

**What changed**

| Motion | Change | Where |
|---|---|---|
| Card opens into the case | The clicked project cover grows into the artwork at the top of its case study. Browsers without cross-page view transitions follow the link as usual. | `js/feel.js`, `css/feel.css`, `work/*.html` |
| Video on hover | The IRS2Go card on the home page plays the redesign walkthrough on hover or keyboard focus. It stops and rewinds on leaving. It does not play on touch screens or with data saver on. | `index.html`, `assets/reels/irs2go-walkthrough.mp4` |
| Research to insight | On the JaiHind case, the 12 concerns from the affinity board start mixed and sort into their 4 themes once in view. A button replays it. The words are the board's own. | `work/jaihind.html` `#sorter` |

Scrolling stays native. With Reduce Motion the notes are already sorted, the card opens as a plain link and the video stays off.

## Round 15 · December 2026

**What we heard**

Siddhi shared three reels: 20 principles of UX and animation, 6 UI principles, and 10 high craft transitions.

**What changed**

| Principle | Change | Where |
|---|---|---|
| Tab pill glide, squash and stretch, toggle squash | One highlight glides between the Work filters, the grid and list switch, and the Rewards and Kroger choices. It stretches on the way and settles. | `js/feel.js`, `css/feel.css` |
| Velocity tilt, follow through | On phones, the photo strip follows the finger, leans with its speed, then settles. | `js/feel.js` |
| Frequency of use, Doherty threshold | The home entrance plays once per session and on reload. Rapid repeat taps and arrow keys skip the animation. | `index.html`, `js/feel.js` |
| Layout stability | Case images reserve their space and the fonts load early, so case pages no longer jump while loading. "Copied" is as wide as "Copy email". | `work/*.html`, `css/feel.css` |
| Skeleton screens, skeleton handoff | A slow case image shows a quiet placeholder, then fades in. | `js/feel.js` |
| Fitts's law, bigger hit areas | Nav, footer and text links reach 44px without looking bigger. | `css/feel.css` |
| Anticipation, secondary action | The "Explore my work" arrow lifts before it drops. The heart sticker beats when the portrait is hovered. | `css/feel.css` |

Already on the site: staging, slow in and slow out, magnetic button, origin aware menu, undo, Hick's, Miller's and Jakob's laws, Von Restorff, peak-end.

Left out: hold to confirm (nothing here is destructive), search expand (8 projects), labor illusion and button to progress (they would fake a wait), liquid heart (a like that saves nothing).

## Round 14 · December 2026

**Feedback:** Siddhi shared a second reel, "13 UI motion patterns: same design, same layout, only motion changes".

**What changed**

| Pattern | Change | Where |
|---|---|---|
| Tab indicator, slide direction, animated sorting | Work filter: one dark highlight slides between filters. Cards that stay glide to their new spot, and cards that appear slide in from the side you moved toward. | `css/interact.css`, `js/interact.js`, `work.html` |
| Magnetic button | The big Let's talk button on home leans up to 10px toward the pointer and springs back. Mouse only. | same files, `index.html` |

Already on the site, so left as is: button press (squash), tab indicator in the pill, number counter, icon morphing (menu and nav icons), expanding cards (case cover grows into the case page), interruptible animations (home glide). Left out: mouse spotlight (reads as a template effect), expanding buttons (Copy email already has a toast), drag and drop (Rough to real slider already covers it), animated undo (nothing on the site can be undone). All motion is off with Reduce Motion or the Motion toggle; the filter still works without JS motion.

## Round 13 · December 2026

**Feedback:** Siddhi shared a reel of 20 motion effects and asked for #20, "Impact shake" (a stamp slams onto a receipt, "gives it weight").

**What changed**

| Feedback | Change | Where |
|---|---|---|
| Impact shake | One key result per page now lands with weight: the number drops in (or, on home, lifts and slams down once its count ends), then its card takes a short jolt of about 6px and under a degree, gone in under half a second. Plays once, only when it scrolls into view, never moves the page or touches scrolling, and is off with Reduce Motion or the Motion toggle. No stamp badges, since those were removed for looking generated. Opt in with `data-impact`, one per page. | `css/impact.css`, `js/impact.js`, home "22+ staff" tile, Impact numbers on JaiHind, IRS2Go, Omkar, Rewards |

## Round 12 · December 2026

**What we heard**

A design critique of the live site on Dec 17 (heuristics, UX laws, WCAG 2.2 and a 2-minute hiring manager skim). Siddhi asked to fix the top four findings.

**What changed**

| Finding | Change | Where |
|---|---|---|
| The first project started 2.7 screens down on a laptop and 4.2 on a phone | The home page now runs Hero, The work, Where I've been and Where I'm headed, How I work. The hero no longer fills the screen, so the top of the JaiHind card shows on the first screen (775px on 1440 x 900, 739px on a phone). "Scroll" became "See the work". The Skip to work button and the top progress line are gone, since the work is now right there. Project cards start easing in as soon as any part is on screen. | `index.html`, `css/craft.css`, `js/craft.js` |
| "Where I've been" faded to 1.9:1 contrast after the handoff | It stays at the muted text color: 5.9:1 in light mode, 7.7:1 in dark. The handoff still shows through the line and the larger right side. | `css/craft.css` |
| The headline said AI products while the line under it said roles across industries | The headline now reads "I research and design products people can trust.", Siddhi's pick on Dec 17. | `index.html` |
| The Grocery AI case read as Kroger work at a glance, used "Built" as a label and gave "Playable" as the outcome | The Status row now says "Not affiliated with Kroger". The labels "Built" became Designed or Measured, "Built on" became "Based on". The outcome is now "0 of 9 → all": claims that show a source, from Kroger's live assistant today to the redesign. | `work/kroger.html` |

## Round 11 · December 2026

**What we heard**

A Hallmark design audit of Home, Work, JaiHind and Fit Check (Dec 16). Siddhi asked to fix the broken items first.

**What changed**

| Finding | Change | Where |
|---|---|---|
| Four lines still said AI roles only | The status line, contact paragraph, footer, closing line, meta description and email subject now say UX, product design and UX research roles, matching Where I'm headed. The hero headline waits on Siddhi's pick. | `index.html` |
| "Built", a verb on the never-use list, was a status label | Now "Designed" (Fit Check, FindMe, Magic Apron) or "Coded" (Research Lens). "Built on" became "Standards", "Built with" became "Made with". | `work/*.html` |
| Focus rings disappeared on dark bands (2.1:1) | Gold ring on the home contact band, a light ring on the case page hero image. | `css/bridge-theme.css`, `css/case-lite.css` |
| On a 1280 x 800 laptop the case pages showed no action | The read time and 2-minute version row now sits right under the one-line summary. | `work/*.html` |
| Case images opened one at a time, with no zoom (idea borrowed from Astryx's Lightbox) | The viewer is now a gallery of every screen on the page: Previous and Next, arrow keys, swipe on phones, a "3 of 12" count, and zoom (tap the image, the Zoom button or +) with drag or arrow keys to pan. Full screen on phones. No animation under Reduce Motion. | `js/case-lite.js`, `css/case-lite.css` |

## Round 10 · December 2026

**What we heard**

1. Rewrite "Where I'm headed" in Siddhi's own words: a team building products real people depend on, simple, accessible and trustworthy, across AI assistants, internal tools and customer-facing sites, open to UX, product design and UX research roles across industries.

**What changed**

- "Where I'm headed" now uses her text as written. The first sentence stays at headline size with "simple, accessible and trustworthy" as the serif accent; the rest sits at reading size so the longer text fits the same layout.

## Round 9 · December 2026

**What we heard**

1. Review the site against Apple's Liquid Glass principles: hierarchy, lensing, adaptivity, motion and cross-platform consistency. The pill should be a quiet control layer, prove it stays readable over any content, and respect Reduce Transparency.

**What changed**

| Principle | Change |
| --- | --- |
| Hierarchy | Sound, Motion and Dark moved into one settings button in the pill. The pill now shows only Work, About and Let's talk, plus the settings button. Motion and Dark now work on every page, not only home. |
| Lensing | The pill is frosted glass with a lit top edge. Over photos, video and coloured tiles it thickens its frost. Pill text is darkened so it stays at 5:1 contrast or better even over pure black or white. |
| Adaptivity | With Reduce Transparency on, or in browsers without blur, the pill is solid. Section links now stop below the pill, so it never covers a heading. |

**UX laws pass**

- Fitts: the settings button and every row in it are at least 44px.
- Hick: three toggles behind one button instead of three always-visible buttons.
- Jakob: a sliders icon, Escape closes it, a click outside closes it, focus returns to the button.
- Doherty: the popover opens in 0.18s and is skipped with reduced motion.

## Round 8 · December 2026

**What we heard**

1. Simplify after a busy day of additions (Occam's razor, cognitive load), and apply Parkinson's law, Tesler's law, uniform connectedness, the default effect and Prägnanz.

**What changed**

| Principle | Change | Where |
|---|---|---|
| Occam's razor | Home trim: the intro paragraph that repeated "Where I'm headed" is gone; the About paragraph no longer retells the path; How I work, Work and In numbers intros are shorter; date ranges and number ranges use "to" instead of dashes. No facts removed. | `index.html`, `work/omkar.html`, `work/rewards.html` |
| Parkinson's law | Each case study shows its reading time (230 words a minute) and a "2-minute version" button that keeps only At a glance and the insight to decision cards. Without JavaScript the full page shows. | `work/*.html`, `js/craft.js`, `css/craft.css` |
| Tesler's law | Let's talk opens an email with the subject and a short first line filled in. | `index.html` |
| Uniform connectedness | How I work is joined by one line from 01 to 04 that draws in on view. Each insight joins its decision with a short connector. | `css/craft.css` |
| Default effect | Day or night follows the phone's setting. A Dark toggle next to Sound and Motion overrides it, and the choice carries to every page. | `index.html`, all pages, `js/craft.js` |
| Prägnanz | One shape language: large surfaces 24px corners, inner cards 16px, pills round, one border and one shadow. | `css/craft.css` |

**UX laws pass** (checked against both UX laws skills Siddhi shared)

- Fitts: every tap target on home, Work and the case pages is now at least 44px with 8px gaps (pill links, Menu, play/pause, Sound/Motion/Dark, filters, section nav). Each How I work method is one whole-row link instead of a tiny project tag.
- Hick: the desktop pill keeps Let's talk and drops the separate Contact link, since both went to the same place. Contact stays in the phone menu.
- Miller: In numbers is down to 9 tiles. The "Next / Let's talk" tile is gone because the closing section already does that job.
- Doherty: the card to case study transition is now 0.3s. The slow intro (1.3s a word) stays because Siddhi asked for it.
- Jakob, Tesler, Postel: native links and buttons, Escape closes the menu, no scroll hijacking, defaults for theme and motion, and Copy email falls back to selecting the address if copying is blocked.


## Round 7 · December 2026

**What we heard**

1. Use more motion and UX principles: peak-end rule, Fitts's law, origin awareness, secondary action and follow-through, anticipation and squash, Doherty threshold.

**What changed**

| Principle | Change | Where |
|---|---|---|
| Peak-end rule | The home page closes on the promise it opens with: "Let's build AI products people can trust." A large Let's talk button, Copy email and LinkedIn, with the address written out below. | `index.html` `#contact` |
| Fitts's law | The Let's talk button is 60px tall, and a small Let's talk now sits in the pill nav on every page (hidden on phones, where the menu holds Contact). | all pages, `css/craft.css` |
| Origin awareness | Opening a project grows its case study out of the card you clicked, using View Transitions where the browser supports them. Other browsers load the page normally; Reduce Motion and the Motion toggle skip it. | `js/craft.js`, `css/craft.css` |
| Secondary action and follow-through | On card hover the screen zooms a little while the title underline slides in and settles with a small overshoot. | `css/craft.css` |
| Anticipation and squash | Buttons dip to 96% when pressed and spring back on release. | `css/craft.css` |
| Doherty threshold | The next page starts loading as soon as you hover, focus or touch a card or Up next, along with that card's video. Chrome also prefetches through speculation rules. | `js/craft.js` |

## Round 6 · December 2026

**What we heard**

1. From a tab bar reference: nav icons that move when tapped, and calmer editorial project cards.

**What changed**

| Change | Where |
|---|---|
| Work, About and Contact each have a small icon next to the label. On hover, focus or tap it moves once: Work's cards fan out, About waves, Contact's envelope flap opens. Icons stay still with Reduce Motion or the Motion toggle off, and they show in the phone menu too. | `js/craft.js`, `css/craft.css` |
| Work page cards are editorial: a small uppercase eyebrow (type, field, year), a big Instrument Serif title and one caption line under a large visual. JaiHind stays first; loops, badges, play buttons and Research + Design tags stay. | `work.html`, `css/craft.css` |

## Round 5 · December 2026

**What we heard**

1. Add the small details from the reference reel that fit a portfolio: an off-center play button, an undo-style toast, a list bounce and a smart keyboard.

**What changed**

| Change | Where |
|---|---|
| Every motion loop has a play/pause button. The play triangle sits 2px right of center so it looks centered. It works from the keyboard, names the project it controls, and hides when motion is off or Reduce Motion is on. | `js/craft.js`, `css/craft.css` |
| The email is now a real mailto link, so it works without JavaScript. "Copy email" copies it and shows an "Email copied" toast for 2 seconds that screen readers announce. | `index.html` `#contact` |
| Rows that swipe sideways on phones stretch softly at the ends and spring back: the JaiHind section nav, wide tables and the photo roll. iPhones already do this, so it runs on other phones only. | `js/craft.js` |
| Smart keyboard: skipped. The site has no contact form, so there is no field to set up. | |

## Round 4 · December 2026

**What we heard**

1. Make UX research visible across the portfolio, not only the design. Pull from what is already written and don't invent anything.

**What changed**

| Change | Where |
|---|---|
| The intro now reads "I research and design AI products people can trust", with a **UX Research · Product Design** tag. Same slow word by word timing. | `index.html` `#intro` |
| A **How I work** strip on home: Listen, Synthesize, Design, Test. Each line is a method she used, linked to the project it came from, plus a link to Research Lens. | `index.html` `#how` |
| Two research tiles in **In numbers**: FindMe 10+ user interviews, IRS2Go 350+ reviews and posts analysed. | `index.html` `#numbers` |
| A **Research + Design** tag on cards where the research is documented: JaiHind, Fit Check, Rewards, IRS2Go, EV, Magic Apron, FindMe. The Work page's "Research and testing" filter now includes them. | `index.html`, `work.html` |
| A **Methods** row in every At a glance box, condensed from each "How I found out". | `work/*.html` |
| **Insight to decision**: each key decision now shows the finding it came from. JaiHind gets three rows from what the stores said to the stage that answers it. | `work/*.html` |

**Gaps (nothing was invented to fill them)**

- Omkar Labels has no "How I found out" block, so it gets no Research + Design tag.
- Fit Check and Rewards are concepts not yet tested with users.
- Research Lens has not run on a real study yet.
- Magic Apron rests on one recorded session.
- No journey maps exist yet. EV and JaiHind already show affinity boards.
- FindMe's rough visuals are still missing.

## Round 3, follow-up · December 2026

**What changed**

- Home page "best 3": the JaiHind CRM (shipped) leads as the wide card, then two personal projects, Fit Check and Rewards. IRS2Go moves to the Work page list. Siddhi picked the pair.
- Work page and Up next cards now start with JaiHind too.
- Intro slowed to a calm pace on Siddhi's ask: each word of "Hi, I'm Siddhi" rises over 1.3 s, 130 ms apart, with a soft ease-out. The line under it follows at about 1.9 s. Returning visitors get 70% of that timing, not 40%.
- Numbers keep their real values in the page until the tile is on screen, so search engines and link previews read the real numbers, and the count-up can no longer dip below zero for a frame.

## Round 3 · December 2026

**What we heard**

Design laws from the same reference, applied to the case studies: cognitive load and progressive disclosure, goal-gradient, and the Zeigarnik effect.

**What changed**

| Law | Change | Where |
|---|---|---|
| Cognitive load, progressive disclosure | An "At a glance" card under each case title with the problem and the outcome (plus my role on JaiHind, which has no facts row). Every line comes from the case itself, with its evidence tag. "Read the full story" jumps to the details. | `work/*.html` `.glance` |
| Goal-gradient | A thin reading progress bar at the top of every case study, in the case&rsquo;s own color. | `js/craft.js`, `css/craft.css` |
| Zeigarnik | The end card is now "Up next, project N of 9", following the Work page order, with a row of dots showing how many you have read. | `work/*.html` `.upnext` |
| Frequency of use | The full intro plays on the first visit only. Returning visitors get a quicker version (about 40% of the timing). Add `?intro` to the URL to see the full one again. | `index.html` head script, `.seen` |
| Interruptible motion, then native scroll | First built as an interruptible glide. Siddhi found the first few scrolls too fast, so the scroll glide is gone: scrolling is normal again. The intro and the left to right handoff still animate as they come into view. The "Scroll" link still glides, and any scroll stops it. | `js/craft.js` |
| Staggering, slow in and slow out | Project cards ease in one after another with an ease-in-out curve. | `.mgrid.stag` |
| Invisible details | Squircle corners on cards, thumbnails and the case study cards, where the browser supports them (Chrome and Edge today). Other browsers keep normal rounded corners. | `css/craft.css` |
| Fitts&rsquo;s law, invisible details | Tap the nav pill (anywhere but a link) on a long page to glide back to the top. | `js/craft.js` |

**Also in this round: three more motion loops**

Siddhi asked for JaiHind, Omkar Labels and FindMe loops like Fit Check and Rewards. Each one scrolls through real screens in a browser window, about 10 seconds, muted, 1280 by 720. JaiHind uses her CRM design file, Omkar Labels her website design file (home, the 3 step quote request, the confirmation), and FindMe the live site at fyndme.net. The card badge says "Design screens" or "Live site" so nobody reads them as clickable prototypes.

**Also in this round: numbers are back**

Siddhi asked for the "In numbers" section from before the redesign, made better with the same laws. Same real numbers and labels as before, with "30 to 40%" and "31 to 78" written without dashes or arrows.

| Law | Change |
|---|---|
| Von Restorff | The shipped JaiHind result is the one large tile, in the theme blue. Everything else is quieter. |
| Proximity, common region | Each number sits in its own tile with its source and label right next to it. |
| Recognition over recall | Every tile opens the case behind it (UM-Dearborn opens About, "Next" opens Contact). |
| Staggering, slow in and slow out | Tiles ease in one after another, then each number counts up and its small picture fills in. With Reduce Motion or no JavaScript, the final numbers simply show. |

## Round 2 · December 2026

**What we heard**

1. "Hi, my name is Siddhi" should come in with smooth motion.
2. One scroll down should move smoothly to the next part, without people scrolling too much.
3. Then the left paragraph should hand off to the right one automatically.
4. Reference: 20 design laws (aesthetic-usability, progressive disclosure, peak-end, cognitive load and more).

**What changed**

| Feedback | Change | Where |
|---|---|---|
| 1 | The name and line rise in word by word on load, then the subline and a Scroll cue. | `index.html` `#intro`, `css/craft.css` |
| 2 | On the intro, one scroll, swipe or arrow key glides to the story. After that, scrolling is normal. | `js/craft.js` |
| 3 | The story screen shows "Where I've been" line by line, a line draws across, then "Where I'm headed" appears and the left side dims. The screen holds for about 2.6 seconds, then one more scroll glides to the work. | `index.html` `#story` |
| 4 | Progressive disclosure and cognitive load: one idea per screen. Peak-end: "Where I'm headed" is the last thing read before the work. Goal-gradient: a hairline at the top fills on the way to the work. Paradox of the active user: a Skip to work link stays visible until the work. | all of the above |

Reduce Motion, the Motion toggle and no-JavaScript all show the same content with no gliding or holding. On phones the two paragraphs stack and the line draws down.

## Round 1 · December 2026

**What we heard**

1. "Based on the landing page thumbnails, I really don't get any idea about your visual design skills or craft."
2. "Have prototype videos for actual projects."
3. "Have a Work tab in the navbar."
4. "Double down on showing simple but elegant, and focus on showcasing your craft and visual design."
5. "Put rough visuals alongside the explanation in projects."

**What changed**

| Feedback | Change | Where |
|---|---|---|
| 1, 2 | The cards with big numbers and text-slide reels are gone. Each project card now plays a muted loop of the real prototype (Fit Check, Rewards, IRS2Go), cut from the existing reels. Projects without a recording show a real screen until one arrives. | `index.html` `#work`, `work.html`, `assets/reels/*-loop.mp4` |
| 3 | A floating pill nav with **Work · About · Contact**. Work opens a new page with every project. | `css/craft.css`, `js/craft.js`, `work.html` |
| 4 | A short hero, so the first project shows on the first screen. Quieter cards (screen, title, one line, tag). Numbers became a small strip. Nav motion: shrinks on scroll, sliding highlight, grows into a menu on phones, collapsing case title. All motion is under 300ms and is switched off by Reduce Motion and the Motion toggle. | `index.html`, `css/craft.css`, `js/craft.js` |
| 5 | A "Rough to real" block on case pages: the sketch or board on one side, the reasoning on the other, and what it became. EV, IRS2Go and Magic Apron use existing sketches. JaiHind uses the FigJam board (problems and HMW, themes, sitemap, quote sketches, home wireframe, edge cases, bounced cheque flow). | `work/*.html`, `assets/jaihind-process/` |

**Still waiting on**

- Loop recordings for JaiHind CRM, EV charging, Magic Apron, FindMe, Omkar Labels and Research Lens. Each card in `work.html` has a `LOOP NEEDED` comment with the exact file name.
- Rough visuals for Fit Check, Rewards, FindMe, Omkar Labels and Research Lens. Their "Rough to real" sections are hidden until filled. Add `?slots` to a case URL to see where each one goes.
