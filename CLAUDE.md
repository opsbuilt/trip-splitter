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
- Phase 0: Setup on Windows (terminal, Git, Node.js, VS Code, GitHub + 2FA, connect Git to GitHub) ← **current**
- Phase 1: Scope the MVP (features, out of scope, tech stack)
- Phase 2: Build in small increments (run locally, test desktop + phone size, commit, push; learn Git workflow)
- Phase 3: Security & quality (.gitignore, secret scanning, Dependabot, audit, input handling, HTTPS, tests for settle-up maths, code review)
- Phase 4: Legal basics for an EU free app (privacy policy/cookie notice, open-source license, flag pro advice)
- Phase 5: Publish (free host connected to GitHub, auto-deploy on push, optional custom domain)
- Phase 6: After launch (feedback, fixes, safe updates, monitoring, backups, optional PWA)

## Tech choices so far
- Tool installs via winget.
- Project folder: `C:\Users\velik\Projects\trip-splitter` (outside OneDrive).
- Git: author `opsbuilt`, GitHub no-reply email, default branch `main`, auth via HTTPS + Git Credential Manager.
- App tech stack: not decided yet (Phase 1).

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
- [ ] Phase 0 closing drill: commit + plain `git push` of the notes update

Repo: https://github.com/opsbuilt/trip-splitter (private; plan: review contents, then make public before Phase 3).
Note: Claude's own shell may not find `git` until the app restarts (PATH was updated after it started); ask the user to run Git commands meanwhile.

Next step: finish the Phase 0 drill, then start Phase 1 (scope the MVP).
