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
- Phase 2: Build in small increments (run locally, test desktop + phone size, commit, push; learn Git workflow) ✅ done
- Phase 3: Security & quality ← **current** (.gitignore, secret scanning, Dependabot, audit, input handling, HTTPS, tests for settle-up maths, code review)
- Phase 4: Legal basics for an EU free app (privacy policy/cookie notice, open-source license, flag pro advice)
- Phase 5: Publish (free host connected to GitHub, auto-deploy on push, optional custom domain)
- Phase 6: After launch (feedback, fixes, safe updates, monitoring, backups, optional PWA)

## Tech choices so far
- Tool installs via winget.
- Project folder: `C:\Users\velik\Projects\trip-splitter` (outside OneDrive).
- Git: author `opsbuilt`, GitHub no-reply email, default branch `main`, auth via HTTPS + Git Credential Manager.
- App tech stack: plain HTML + CSS + JavaScript (ES modules), no framework, no build step, no npm dependencies. localStorage for persistence. Tests with Node's built-in runner (`node --test`). Money in integer cents. Static site. Full scope in `SCOPE.md`.
- Local preview: VS Code Live Preview (Microsoft) at http://127.0.0.1:3000. Hosting: decide in Phase 5.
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
- [x] Increment 4: settle-up maths: settle.js (splitEvenly, calculateBalances, settleUp greedy), package.json (`"type": "module"`, `npm test` = `node --test`, no deps), tests. Merged + pushed (`cb1265c`). Break/restore drill offered; user moved on (unclear if done). Teach `git restore` again when a real need arises.
- [x] Increment 5: Results: transfers, balance table (+ green / − red), Copy summary (clipboard + textarea fallback). Merged + pushed (`6f05dd3`).
- [x] Increment 6: Storage: storage.js (localStorage key `trip-splitter`, JSON `version: 1`, strict validation on load, `unreadable`/`unavailable` handling), trip name (max 60, in summary), New trip (confirm, clears storage), save warning if storage blocked. render() saves on every change. Merged + pushed (`e500c81`).
- [x] Done check: all 23 SCOPE.md in-scope boxes ticked; 29 tests pass; manual tests passed at desktop + iPhone SE; Claude checked 360 px with long names/amounts (no overflow). **Phase 2 COMPLETE (2026-12-08)** (not yet live: that's Phase 5).

Working notes:
- Feature workflow: branch → code → test → commit on branch → switch main → merge → push → `git branch -d`.
- Git commands: give ONE command per message with expected output (user has replied "done" without running multi-command lists, and once skipped the commit). Verify state with `git status`/`git log` before moving on.
- User often opens a new terminal tab per command and sometimes re-pastes old output; trust the repo state, not the paste.
- Claude can read the user's terminal tabs in the app and run read-only git commands itself.
- Commit vs push was explained (commit = local logbook entry, push = send to GitHub); re-check occasionally.

Next step: commit the SCOPE.md ticks + notes, then Phase 3 (security & quality). First item: review repo contents and decide on making it public (enables free secret scanning).
