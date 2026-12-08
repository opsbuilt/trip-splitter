# CLAUDE.md — project context for Claude

## Who I'm working with
- Complete coding beginner, 20+ years in operations management. Thinks in processes, risks, milestones.
- Windows 11, PowerShell terminal.
- Teaching rules: one step at a time and wait for confirmation; define every technical term once in plain words; explain each command before it runs; nothing destructive without asking; simplest free option, give 2–3 options + a recommendation for trade-offs; occasional quick understanding checks; blunt and concise.
- Keep `LEARNING.md` updated (glossary, decisions, commands) and this file updated (status).

## Project goal
Trip cost splitter web app: friends enter who paid what during a trip (fuel, accommodation, food...). The app shows each person's balance and the minimum set of transfers to settle up ("Marko pays Ana €42").
- Free, no monetization. Goal is learning the full process end to end, through to a live public link.
- Must work well on phones and computers.
- v1: no logins, no database, no backend. Persistence (if any) in the user's own browser.

## Roadmap
- Phase 0: Setup on Windows (terminal, Git, Node.js, VS Code, GitHub + 2FA, connect Git to GitHub) ✅ done
- Phase 1: Scope the MVP (features, out of scope, tech stack) ✅ done
- Phase 2: Build in small increments (run locally, test desktop + phone size, commit, push; learn Git workflow) ← **current**
- Phase 3: Security & quality (.gitignore, secret scanning, Dependabot, audit, input handling, HTTPS, tests for settle-up maths, code review)
- Phase 4: Legal basics for an EU free app (privacy policy/cookie notice, open-source license, flag pro advice)
- Phase 5: Publish (free host connected to GitHub, auto-deploy on push, optional custom domain)
- Phase 6: After launch (feedback, fixes, safe updates, monitoring, backups, optional PWA)

## Tech choices so far
- Tool installs via winget.
- Project folder: `C:\Users\velik\Projects\trip-splitter` (outside OneDrive).
- Git: author `opsbuilt`, GitHub no-reply email, default branch `main`, auth via HTTPS + Git Credential Manager.
- App tech stack: plain HTML + CSS + JavaScript (ES modules), no framework, no build step, no npm dependencies. localStorage for persistence. Tests with Node's built-in runner (`node --test`). Money in integer cents. Static site. Full scope in `SCOPE.md`.
- Local preview tool: decide at start of Phase 2. Hosting: decide in Phase 5.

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
Note: Claude's own shell may not find `git` until the app restarts (PATH was updated after it started); ask the user to run Git commands meanwhile.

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
- [ ] Increment 4: settle-up maths (branch `feature/settle-up`): settle.js (splitEvenly, calculateBalances, settleUp greedy), package.json (`"type": "module"`, `npm test` = `node --test`, no deps), tests/settle.test.js + tests/money.test.js: 17 tests pass incl. hand-calculated SCOPE trip and 500 random trips. No UI yet (that's increment 5). Merged + pushed (`cb1265c`). Break/restore drill offered; user moved on (unclear if done). Teach `git restore` again when a real need arises.
- [x] Increment 5: Results: transfers, balance table (+ green / − red), Copy summary (clipboard + textarea fallback). Merged + pushed (`6f05dd3`).
- [ ] Increment 6: Storage (branch `feature/storage`): storage.js (localStorage key `trip-splitter`, JSON with `version: 1`, strict validation on load, `unreadable`/`unavailable` handling), trip name field (max 60, in summary first line), New trip button (confirm, clears storage), save warning if storage blocked. render() saves on every change. 29 tests pass. Claude verified in browser: survives reload, New trip clears, damaged data → notice + fresh start. Awaiting user test → commit → merge → Phase 2 done.
- Git commands: give ONE command per message with expected output (user previously replied "done" without running multi-command lists). Verify state with git afterwards.
- User tends to scatter commands across several terminal tabs; asked to use one tab. Always verify repo state with git before moving on.
- Remaining after that: settle-up maths, results + copy summary, localStorage + New trip.
- Feature workflow: branch → code → test → commit on branch → switch main → merge → push → `git branch -d`. User once skipped the commit step; give commands one or two at a time with expected output, and verify with `git status`/`git log` before moving on.
- [ ] Features per SCOPE.md, one small increment at a time (Claude writes code and explains it; user runs, tests desktop + phone size, commits, pushes)

Note: Claude can read the user's terminal in the app (tab 0), so the user doesn't always need to paste output.

Next step: user tests Storage, commit + merge (one command per message). Then Phase 2 done check against SCOPE.md, then Phase 3 (security & quality; make repo public first after a content review). User was unsure of commit vs push; it was explained (commit = local logbook entry, push = send to GitHub). Re-check it occasionally.
