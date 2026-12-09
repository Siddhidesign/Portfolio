# Designer feedback log

Each round of feedback from other designers, and what changed because of it. Newest first.
Add a new round at the top with the date, who said it (or "a designer" if they'd rather not be named), their words, and what we changed.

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
