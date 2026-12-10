# CLAUDE.md — project context for Claude

## Who I'm working with
- Complete coding beginner, 20+ years in operations management. Thinks in processes, risks, milestones.
- Windows 11, PowerShell terminal.
- Teaching rules: one step at a time and wait for confirmation; define every technical term once in plain words; explain each command before it runs; nothing destructive without asking; simplest free option, give 2–3 options + a recommendation for trade-offs; occasional quick understanding checks; blunt and concise.
- Keep `LEARNING.md` updated (glossary, decisions, commands) and this file updated (status).

## Project goal
Trip cost splitter web app: friends enter who paid what during a trip (fuel, accommodation, food...). The app shows each person's balance and the minimum set of transfers to settle up ("Max pays Alex €42").
- Free, no monetization. Goal is learning the full process end to end, through to a live public link.
- Must work well on phones and computers.
- v1: no logins, no database, no backend. Persistence (if any) in the user's own browser.

## Roadmap
- Phase 0: Setup on Windows (terminal, Git, Node.js, VS Code, GitHub + 2FA, connect Git to GitHub) ✅ done
- Phase 1: Scope the MVP (features, out of scope, tech stack) ✅ done
- Phase 2: Build in small increments (run locally, test desktop + phone size, commit, push; learn Git workflow) ✅ done
- Phase 3: Security & quality ✅ done (HTTPS + frame-ancestors header carried to Phase 5)
- Phase 4: Legal basics ✅ done (open question: controller name in privacy notice)
- Phase 5: Publish ✅ done: https://trip-splitter.opsbuilt.workers.dev (Cloudflare, auto-deploy from main)
- Phase 6: After launch (feedback, fixes, safe updates, monitoring, backups, optional PWA) ← **current**

## Tech choices so far
- Tool installs via winget.
- Project folder: `~\Projects\trip-splitter` (outside OneDrive).
- Git: author `opsbuilt`, GitHub no-reply email, default branch `main`, auth via HTTPS + Git Credential Manager.
- App tech stack: plain HTML + CSS + JavaScript (ES modules), no framework, no build step, no npm dependencies. localStorage for persistence. Tests with Node's built-in runner (`node --test`). Money in integer cents. Static site. Full scope in `SCOPE.md`.
- Local preview: VS Code Live Preview (Microsoft) at http://127.0.0.1:3000. Hosting: Cloudflare Workers (static assets), auto-deploy from `main`; security headers in `_headers`.
- Code layout: pure rule modules (people.js, expenses.js, money.js, settle.js, summary.js, storage.js) + app.js (page wiring, all text via textContent) + tests/ (29 tests).

## Current status
Phase 0 progress:
- [x] Terminal basics (Get-Location, mkdir, cd)
- [x] Git 2.56.1 installed
- [x] Node.js v26.14.0 LTS + npm 11.21.3 (execution policy set to RemoteSigned, CurrentUser)
- [x] VS Code 1.149.0 installed
- [x] Project folder created; LEARNING.md and CLAUDE.md added
- [x] Opened in VS Code (`code .`)
- [x] GitHub account `opsbuilt` with 2FA (authenticator app), recovery codes saved, email private
- [x] Git identity: name "opsbuilt" (real name deliberately kept out of commits and project files), email = GitHub no-reply address; init.defaultBranch=main
- [x] Git repository initialised; first commit `ba698ad`
- [x] GitHub repo `opsbuilt/trip-splitter` (private), remote `origin` over HTTPS + Git Credential Manager; first push done
- [x] Phase 0 closing drill: commit `1dfbf22` + plain `git push` — **Phase 0 COMPLETE (2026-12-07)**

Repo: https://github.com/opsbuilt/trip-splitter (private; plan: review contents, then make public before Phase 3).

Phase 1 progress:
- [x] Requirements: all 7 defaults accepted; test scenario = 5 people, fuel + food
- [x] Stack chosen (option A, plain HTML/CSS/JS)
- [x] SCOPE.md drafted
- [x] SCOPE.md approved as is; committed + pushed (`6234229`) — **Phase 1 COMPLETE (2026-12-07)**

Phase 2 progress:
- [x] Local preview: VS Code "Live Preview" (Microsoft), serves at http://127.0.0.1:3000; folder trusted in VS Code
- [x] Increment 1: app skeleton (index.html, style.css, app.js, favicon.svg); tested desktop + iPhone SE in Chrome DevTools
- [x] Skeleton committed + pushed on main (`fbf01e9`)
- [x] Increment 2: People (add / rename / remove, validation): 11 manual checks passed; merged to main + pushed (`15285f0`). In memory only (storage is a later increment).
- [x] Increment 3: Expenses: money.js (parse "64.50"/"64,50"/"€120" → cents, format), expenses.js, form + list + trip total. 14 manual checks passed; merged + pushed (`f62a49b`).
- [x] Increment 4: settle-up maths: settle.js (splitEvenly, calculateBalances, settleUp greedy), package.json (`"type": "module"`, `npm test` = `node --test`, no deps), tests. Merged + pushed (`cb1265c`). `git restore` explained; practise it when a real need arises.
- [x] Increment 5: Results: transfers, balance table (+ green / − red), Copy summary (clipboard + textarea fallback). Merged + pushed (`6f05dd3`).
- [x] Increment 6: Storage: storage.js (localStorage key `trip-splitter`, JSON `version: 1`, strict validation on load, `unreadable`/`unavailable` handling), trip name (max 60, in summary), New trip (confirm, clears storage), save warning if storage blocked. render() saves on every change. Merged + pushed (`e500c81`).
- [x] Done check: all 23 SCOPE.md in-scope boxes ticked; 29 tests pass; manual tests passed at desktop + iPhone SE; Claude checked 360 px with long names/amounts (no overflow). **Phase 2 COMPLETE (2026-12-08)** (not yet live: that's Phase 5).

Working notes:
- Feature workflow: branch → code → test → commit on branch → switch main → merge → push → `git branch -d`.
- Git commands: one command per message, each with its expected output. This pace works best.
- After Git steps, confirm the repository state with `git status` / `git log` before moving on.
- Claude can read the terminal tabs in the app and run read-only git commands itself.

Phase 3 progress:
- [x] Pre-publication review: no secrets, no real name/email anywhere in history. Decision A: tidy then go public. Home-folder paths replaced with `~`, working notes made neutral. Old commits still contain the Windows username in paths (accepted: low sensitivity).
- [x] Tidy-up pushed (`5e41ff0`); repo is now **public** (2026-12-10).
- [x] GitHub security: secret scanning + push protection, Dependabot alerts + security updates (+ malware alerts), private vulnerability reporting, CodeQL default setup (first run started 2026-12-10; check result). AI Scan / agentic autofix left off (paid credits).
- [x] .gitignore + .gitattributes (`* text=auto eol=lf`): merged + pushed (`71839e1`). CodeQL: first scans succeeded, 0 alerts.
- [x] npm audit: 0 vulnerabilities (package-lock.json created, zero deps; uncommitted, on branch `chore/hardening`)
- [x] CSP meta tag in index.html (on `chore/hardening`): verified in browser, app works, injected inline script blocked. `frame-ancestors` can't be set via meta: add as a host header in Phase 5.
- [x] Code review: user chose to fix 1, 2, 3 (done on `chore/hardening`, 31 tests pass, verified in browser: backup kept, two tabs stay in sync, noscript present). 4 accepted, 5 + 6 backlog.
- [x] `chore/hardening` merged + pushed (`bc21605`). **Phase 3 COMPLETE (2026-12-10)**, except two items that belong to hosting (Phase 5): HTTPS, and `frame-ancestors 'none'` as a host header. Re-check the CodeQL run for `bc21605` (was in progress).

Review findings (2026-12-10):
1. FIXED: unreadable saved data is copied to `trip-splitter-backup` before starting fresh.
2. FIXED: `storage` event listener keeps tabs in sync (render() = save + draw; storage event = draw only).
3. FIXED: `<noscript>` message.
4. Accept: `crypto.randomUUID` and clipboard need HTTPS/localhost (Phase 5 host gives HTTPS).
5. Accept: `confirm()` dialogs may be blocked in some in-app browsers. Backlog.
6. Backlog: errors not linked to inputs via aria-describedby; no thousands separator in amounts.

Phase 4 progress:
- [x] Privacy & cookies: decision A (no banner, short notice). PRIVACY.md + collapsible "Privacy" section in footer written (uncommitted; host name placeholder "[added at launch]" to fill in Phase 5).
- [x] License: MIT, "Copyright (c) 2026 opsbuilt". LICENSE file + `"license": "MIT"` in package.json (uncommitted).
- [x] README.md drafted (uncommitted; live link placeholder "[link added at launch]" for Phase 5). Example names switched to English (Alex, Ben, Max, Nora, Tom; "Beach weekend").
- [x] List of points to check with a professional: in LEARNING.md ("Legal" section). Open question #1: handle vs real name as GDPR "controller" in the privacy notice (medium). User to decide whether to ask a professional / data-protection authority.
- [x] `docs/legal` merged + pushed (`69e835f`); GitHub detects MIT License. CodeQL for `bc21605` passed. **Phase 4 COMPLETE (2026-12-10)** (branch deleted; open question #1 left to user).

Phase 5 progress:
- [x] Host chosen: Cloudflare (decision #21). Dashboard created a **Worker with static assets** (not Pages): kept, same features. Project `trip-splitter`, linked to opsbuilt/trip-splitter, auto-deploy from main. Account subdomain `opsbuilt.workers.dev` (no real name). Expected URL: https://trip-splitter.opsbuilt.workers.dev
- [x] Cloudflare account created by user, 2FA on (2026-12-10)
- [x] Connected (GitHub app "Cloudflare Workers and Pages", only this repo). **LIVE: https://trip-splitter.opsbuilt.workers.dev** (2026-12-10). Claude checked: HTTPS, test trip gives the 4 expected transfers, saving works, console clean. Whole repo is served (notes, tests): accepted, all public anyway. Preview URLs toggle also on (harmless).
- [x] Security headers via `_headers` (`c802ac1`): live after ~50 s = auto-deploy works. Verified: CSP with frame-ancestors none, X-Frame-Options DENY, nosniff, no-referrer, Permissions-Policy; app still works, console clean. HTTPS enforced (.dev is HSTS-preloaded).
- [x] Placeholders filled: host (Cloudflare) in PRIVACY.md, live link in README. Branch `docs/launch-links`.
- [x] Live site tested: user on phone (works very well), Claude on desktop browser

- [x] Merged + pushed (`45aedb6`), live after ~70 s. **Phase 5 COMPLETE (2026-12-10).** Optional custom domain: skipped for now (costs money).

Phase 6 progress:
- [ ] Privacy notice moved to own page `privacy.html` (user spotted the footer link went to GitHub; decision #22). PRIVACY.md is now a pointer. Tested locally. To commit on a branch, push, verify live.

Next step: commit + push privacy page, verify live; then rest of Phase 6.
