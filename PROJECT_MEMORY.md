# Project Memory: Astrova Systems (Astro rebuild)

Last updated: 2027-01-01
Status: homepage built and pushed to the client's private GitHub repo; waiting for the user's review. The other 12 pages are not built. Nothing deployed.

## 1. Standing rules

### From the user, for this project
- Rebuild the site from scratch in Astro, in a new Git repo, as a complete redesign.
- The result must match the reference design exactly ("the exact same site in Astro").
- The match must be 100%, with every image in good quality but also optimized, and everything working.
- Check everything and ask any questions before building.
- Homepage only for now. Link to inner pages but do not create them until the user says the URLs are final (2026-12-31).
- Client logos: keep the reference files for now; may be replaced later.
- Git: keep unimportant files out of GitHub through `.gitignore`, including the whole reference design (`/reference/`), because the repo does not need it. Do NOT ignore `PROJECT_MEMORY.md`.
- Deploy the new project on the same hosting (Netlify).
- Before finishing any task that changes anything, update this file first: dated Work log entry (what, where, backup, how to undo) plus any changed rule, fact, ID or question. Say in the final message that the memory was updated. Reason: any new chat or agent must be able to continue without a re-explanation.
- Never write passwords, API keys, tokens or other credentials in these files. Name the config file instead.
- Record only confirmed facts. Mark anything else "not verified".
- Use full dates (YYYY-MM-DD).
- Save longer plans or briefs as their own .md file in this folder and link them here.

### Inherited from /Users/mirfan/Documents/CLAUDE.md
That file was written for JZ Smart Media WordPress sites, but it applies to every folder below it. The parts relevant here:
- No em dashes in any written content.
- No fabricated statistics.
- Never commit or push .env files, keys, tokens or any credential.
- Never change site URL, DNS or hosting settings.
- No `rm -rf`, bulk deletion or recursive overwrites. Keep a copy of the original before overwriting.
- Work on one site at a time, confirmed by name.
- Change 1 to 2 sample pages first, then wait for "next" before doing the rest.
- Prefer a draft or preview. That file says to publish only after Jordan reviews. Whether Jordan reviews this project is not verified.
- Report what changed, where, and how to undo it. If a change is irreversible, ask first.

### Claims
On 2026-12-31 the user said all claims are final and to use the reference copy as it is. They have not been independently verified.

| Claim | Source | Status |
|---|---|---|
| 50+ clients served | Old site | Old site only; the new copy says 70+ |
| 70+ tint shops served | Reference | Approved by user |
| $2M+ ad spend managed | Both | Approved by user |
| 4.9 Google rating | Both | Approved by user |
| Google Ads $20 to $30 per lead, Meta Ads $5 to $10 | Reference | Approved by user |
| 14 days of ad management free, client pays ad spend | Reference | Approved by user |
| $1,500/month minimum ad budget | Reference | Approved by user |
| One shop per city, no long-term contracts | Reference | Approved by user |
| Campaigns live 2 to 3 days after onboarding | Reference | Approved by user |

### Names and contact details
- Founder display name: Zico Azab. The old site's latest production deploy changed "Zeyad" to "Zico" in copy and schema, so do not use "Zeyad" in site copy.
- No phone, email or social links were found on the old site. Do not invent them.

## 2. Project facts
- Business: Astrova Systems, a marketing agency for auto detailing, window tint, PPF and ceramic coating shops in the USA. The old site also targets home service businesses; the reference does not.
- Live site: https://astrovasystems.com/ (www redirects to it).
- Hosting: Netlify, project name `astrova-site`, deploys from GitHub. Last production deploy shown in the dashboard: Jul 2, `main@03b1598`.
- Old site stack: Astro.
- Local folder (since the move on 2026-12-31): `/Users/mirfan/Documents/Development/Web With Ifan Projects/Astrova Systems Astro`. Paths in this file are relative to the project root. A Git repo since 2027-01-01.
- Local tools: Node v24.22.1, Google Chrome. ffmpeg, GitHub CLI (`gh`). Netlify CLI is not installed.
- Installed packages: astro 7.5.5, @astrojs/sitemap 3.7.8, sharp 0.35.6, gsap 3.12.5 (pinned to the reference's version). Dev: playwright-core 1.66.1, pixelmatch 8.0.0, pngjs 7.0.0.
- Tracking: no GA4, GTM, Google Ads or Meta Pixel ID found in the old HTML.
- Google Search Console: verification meta tag is on every old page (see `reference/old-site/pages/home.html`). Keep it.
- Booking and form: GoHighLevel (LeadConnector) embeds. IDs in section 4.

### Reference design
- Source: https://claude.ai/artifact/6nXYzKkQXWdxtCRe2SJDvG
- Local snapshot: `reference/new-design/` (HTML, CSS, JS, fonts, images). The Claude artifact runtime was stripped from `index.html`.
- One long landing page with 26 sections. No inner page designs.
- Plain HTML, 6 layered CSS files (style, motion, experience, portfolio, design-system, v2), 4 small JS files, GSAP and ScrollTrigger.
- Fonts: Plus Jakarta Sans (headings) and DM Sans (body), self-hosted woff2. The CSS also uses the alias "Barlow" for the Jakarta file.
- Look: dark navy with mint, blue and lavender gradients, alternating with light sections.
- Interactive parts: solutions dropdown, mobile menu, logo rail with pause, ad budget calculator, before/after ranking map slider, process tabs, expanding industry panels, CRM card animation, motion toggle, FAQ.
- Supports reduced motion and has mobile breakpoints.

## 3. How we work

### Access
- Live site: public, read with curl.
- Reference artifact: the `claude-artifacts` server returned "not found" for it, but its public frame URL worked with curl. Use the local snapshot first.
- GitHub: see "GitHub" below.
- Netlify and Search Console: no access set up.

### Steps
1. Build locally in this folder, homepage first.
2. Compare with the reference at desktop and mobile widths.
3. User reviews the homepage, then the inner pages follow.
4. Deploy to a Netlify preview, get approval, then go live.
5. Update this file.

### Needs approval first
- Creating the GitHub repo and pushing.
- Connecting the new repo to Netlify, or any production deploy.
- Publishing any claim not in the approved table above.
- Any rewrite of copy.

### Errors and fixes
- macOS `xargs -I{}` failed with "command line cannot be assembled, too long" on a long inline command. Fix: put the command in a small script and use `xargs -n 1 sh script.sh`.
- `assets/hero-v2.jpg` and `assets/industry-grid.jpg` returned 403 from the artifact. Tested on 2026-12-31 at 1440, 768 and 390px: no element uses them, so they are not needed.
- `ffprobe` on the live video URLs failed certificate verification. Fix: download with curl, then inspect locally.
- Video downloads are slow: the largest did not finish in 100 seconds. Use `curl -C -` to resume, in the background without a short time limit.
- `npm audit` reports moderate and high advisories in css-what, css-select, domutils and svgo, pulled in by Astro. The offered fix downgrades Astro to 5.15.9, so it was not applied. Do not run `npm audit fix --force`.
- Headless Chrome screenshots: use `--force-prefers-reduced-motion`, otherwise scroll animations can hide content.

## 4. Key structure

### Local folders
- `reference/new-design/`: the design to match. `reference/old-site/`: old pages, images, partial videos.
- `reference/tools/check-reference.mjs`: browser test for the reference. Serve `reference/new-design` on port 8792, then run `node reference/tools/check-reference.mjs "$PWD" <existing output folder>`.
- `/reference/` is not in Git. A fresh clone will not have it, so keep this folder when moving.

### Reference test results (2026-12-31)
- At 1440, 768 and 390px: no console errors, failed requests, broken anchors or sideways scrolling.
- Calculator, map slider, process tabs, FAQ (16 items), motion toggle, desktop dropdown and mobile menu all work.
- All external links returned 200.
- Images shown near or above their real size, so they can look soft on high-density screens: client logos (103 to 193px wide), the first testimonial posters (346 to 364px wide), `map-before.webp` (886px).
- Larger originals in `reference/old-site/images/`: Apex logo, Tint World, Wraptors, Shade, founder photo, posters 6 and 7. The other posters are the same size on the old site.

### Old URLs (keep all 13)
- `/`, `/about/`, `/contact/`, `/testimonials/`
- `/services/google-ads/`, `/services/meta-ads/`, `/services/website-design/`, `/services/lead-systems/`, `/services/local-seo/`
- `/blog/`, `/blog/google-ads-for-window-tint-shops/`, `/blog/local-seo-for-auto-shops/`, `/blog/what-is-a-lead-system/`
- Also `robots.txt`, `sitemap-index.xml`, `llms.txt`. URLs use a trailing slash; the ones tested without it return a 301.

### IDs
- GoHighLevel booking: `https://api.leadconnectorhq.com/widget/booking/xEVsaKBDh9Rr3ZqeVl0z`
- GoHighLevel contact form: `AmEwudg8hguIOBKbtjbC` ("Astrova Form lead gen")
- Google reviews link: `https://maps.app.goo.gl/efTJtVeNpPoGZwUF8`

### Reference section anchors
`#proof`, `#testimonials`, `#results`, `#trial`, `#case-studies`, `#lead-planner`, `#services`, `#process`, `#seo`, `#work`, `#websites`, `#advertising`, `#creative`, `#automation`, `#why`, `#strategy`, `#about`, `#industries`, `#resources`, `#faq`, `#contact`

### Client sites shown in the reference
LeeWay Auto Glass, Legends Auto Spa, Mr. Tint, South Side Detail And Tint, OneStop Tint & Start.

### Audit findings to fix in the rebuild
- 13 testimonial videos total about 128 MB on the old site; the largest is 49 MB. The reference plays them from astrovasystems.com, so the new site must host them or they break at launch.
- No Service schema, empty `sameAs`, HTML inside FAQ schema answers.
- Internal links omit the trailing slash.
- Blog titles are 71 to 88 characters.
- No privacy policy link found.
- The reference HTML has no canonical, og:image, or Search Console tag, and only Organization schema. Add these.
- Not run: Lighthouse, rankings, traffic.

### New site (homepage)
- `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, one component per section in `src/components/`.
- Repeated content: `src/data/` (testimonials, faq, clients, brands). Schema: `src/lib/schema.js`. Images: `src/assets/` through `src/lib/assets.js`.
- `src/styles/` and `src/scripts/` are the reference CSS and JS (only asset paths changed). `src/scripts/fixes.js` fixes a reference bug: opening "Watch all testimonials" stopped the CRM animation.
- `public/`: `videos/` (12, about 110 MB, must be committed), `images/og-default.jpg`, `images/astrova-logo.png` (600px), `robots.txt`.
- `compressHTML: true` in `astro.config.mjs` is required for spacing to match.
- Run: `npm run build`, then `npm run preview` (http://127.0.0.1:4321/). Stop with `npx astro preview stop`.
- Before launch: inner page links are 404 until those pages exist (deploying now would drop 12 live URLs); `llms.txt` and `/favicon.svg` from the old site are not carried over yet.

## 5. Work log

### 2026-12-31: Live audit of the old site
- Read all 13 pages, assets, schema and redirects. Nothing on the live site was changed.
- Copy of the pages: `reference/old-site/`. Images were added later the same day; see the pre-build check entry.
- Undo: not needed.

### 2026-12-31: Reference design reviewed
- Downloaded the artifact and rendered it at 1440px and 390px wide. Added `reference/new-design/`.
- Undo: delete `reference/` (ask first).

### 2026-12-31: Project memory created
- Added `PROJECT_MEMORY.md` and `CLAUDE.md`. Both are new, so no backup exists.
- Undo: delete the two files.

### 2026-12-31: Pre-build check and package install
- Added `package.json`, `package-lock.json`, `node_modules/`. Tested the reference in Chrome (results in section 4). Removed two unusable 176-byte error files from `reference/new-design/assets/`.
- Saved old site images to `reference/old-site/images/`.
- Video download to `reference/old-site/videos/` was interrupted. Complete by file size: 9 and 13. Partial: 2, 4, 6, 7, 10, 11, 12. Missing: 1, 3, 5, 8. Do not use the partial files.
- Backup: none needed, all new files. Undo: delete `node_modules/`, `package.json`, `package-lock.json`.

### 2026-12-31: .gitignore and preparation for the folder move
- Rewrote `.gitignore` to exclude dependencies, builds, secrets, logs, editor files and all of `/reference/`. `PROJECT_MEMORY.md` and `CLAUDE.md` stay in Git.
- Updated this file. Backup: none; the earlier `.gitignore` had 8 lines, all still covered.
- Undo: remove the `/reference/` line to track the reference again.

## 6. Pending work and open questions

### Decided
- Rebuild in Astro from scratch, new Git repo, same Netlify hosting.

### Recommended, not yet approved
- Keep the existing Netlify project and connect it to the new repo, so domain, SSL and rollback stay in place.
- Build the homepage first, then inner pages in the same style.

### Waiting on the user or client
1. Homepage review.
2. Final URLs for the inner pages.
3. Larger or SVG logos, if any (optional).
4. Netlify environment variables (names only), redirects, form notifications.
5. Netlify plan on the client's account.
6. Search Console export, if available.

### 2027-01-01: First push to GitHub
- The user created the repo and granted access. Made a Git repo in this folder and pushed the homepage to `main`. The live site and Netlify were not touched.
- Undo: delete the local `.git` folder and, with the client's approval, the GitHub repo.

### GitHub
- Repo: https://github.com/astrovasystems/astrova-website (private, client's account, branch `main`). The user's account `irfanawanwebdev` is a collaborator with push access. `JZSmartMedia` has no access.
- This folder's `.git/config` sets the author (GitHub noreply address) and makes git use the `irfanawanwebdev` login from `gh`. No token is stored in it. The active `gh` account was not changed.
- `PROJECT_MEMORY.md` and `CLAUDE.md` are in the repo, so the client can read them.
- Netlify is not connected to this repo. The client (owner) must grant Netlify access. Not verified: Netlify Free may block private repo builds for commits from non-members.

### Next steps
1. User reviews the homepage locally (no feedback yet as of 2027-01-01).
2. After URLs are confirmed, build the other 12 pages in the same style.
3. Then Netlify preview and launch, each only with approval.
