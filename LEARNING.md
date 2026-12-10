# LEARNING.md — my learning log

What I learned building my first web app: terms, decisions and commands.

---

## Glossary

| Term | Plain meaning |
|---|---|
| Terminal | A window where you type instructions to the computer as text. |
| PowerShell | Windows' command language used inside the terminal. |
| Prompt | The line ending in `>` showing the terminal is ready, and which folder you're in. |
| Command | One typed instruction, run with Enter. |
| Home folder | My personal folder, `C:\Users\<my Windows username>`, written `~` for short. The terminal starts here. |
| Directory | Another word for folder. |
| Relative path | A path starting from the current folder (e.g. `Projects\trip-splitter`). |
| Absolute path | A full path from the drive (e.g. `C:\Users\<username>\Projects\trip-splitter`). |
| `~` (tilde) | Shorthand for my home folder. Keeps my Windows username out of shared notes. |
| Secret scanning | GitHub checks every push for passwords/keys and blocks the push if it finds one. |
| Dependabot | GitHub robot that watches dependencies for known security holes and proposes fixes. |
| Push protection | Blocks a push that contains a password or key, instead of only warning afterwards. |
| CodeQL | GitHub's free code scanner (public repos): checks the JavaScript for common security mistakes after every push. |
| GitHub Action | An automated job GitHub runs on its own computers when something happens in the repo (e.g. a push). |
| `.gitignore` | List of files Git must never track (secrets like `.env`, system junk, editor settings). |
| `.gitattributes` | Tells Git how to treat files; ours forces LF line endings everywhere (no more CRLF warnings). |
| `chore/` branch | Prefix for maintenance work that adds no feature. |
| Dependency audit | Checking all outside code the project uses against a public list of known security holes (`npm audit`). |
| Lockfile (`package-lock.json`) | Exact record of every dependency and version. Ours lists none. |
| Content Security Policy (CSP) | Rules the page gives the browser: only run this site's own files, block injected scripts. A site access list. |
| Code review | Reading code as a critical outsider, listing findings with risk and fix. |
| Backlog | Known improvements deliberately postponed. |
| Accept (a risk) | Consciously not fixing something low-impact or handled elsewhere, and writing that down. |
| `<noscript>` | Message shown only when JavaScript is switched off. |
| GDPR | EU law on handling personal data (anything identifying a person: names, emails, IP addresses). |
| ePrivacy ("cookie law") | EU rule: storing/reading info on a device needs consent, unless strictly necessary for a service the user asked for. |
| IP address | A device's numeric internet address; every website visit reveals it to the host. Counts as personal data. |
| Host | A company whose computers serve your website files to visitors, 24/7. |
| Deploy / auto-deploy | Putting a version live. Auto-deploy: the host publishes every push by itself. |
| HTTP header | Short instruction a server sends along with a page; some security rules only work as headers. |
| Clickjacking | Another site showing your app hidden inside its page to trick clicks. Blocked by `frame-ancestors`. |
| README | The repo's front page: what the project is, how to run it, license. GitHub shows it under the file list. |
| Open-source license | Legal text saying what others may do with your code. Without one: "all rights reserved". |
| MIT License | Short permissive license: anyone may use/copy/change the code if they keep the copyright notice; no warranty. |
| Copyleft | License type (GPL, EUPL) requiring published modified versions to stay open under the same license. |
| Privacy notice | Plain-language explanation of what data an app handles and how to delete it. |
| Pre-publication review | Checking all files and the full Git history for personal or secret data before making a repo public. |
| Git | Tool that records every version of the project's files, so I can see history and undo. |
| Node.js | Runs JavaScript outside the browser; used for project tools (tests, local preview). |
| npm | Node Package Manager: downloads ready-made code libraries. Comes with Node.js. |
| VS Code | Free code editor from Microsoft. |
| Code editor | Notepad plus colour-coding, error hints, file browser, built-in terminal. |
| winget | Windows' built-in package manager: installs software from a trusted catalogue with one command. |
| Package manager | A tool that installs software/libraries from a trusted source. |
| LTS | Long-Term Support: the stable version that gets security fixes for years. |
| UAC | User Account Control: the Windows "Allow this app to make changes?" pop-up. |
| PATH | Windows' list of folders where programs live. A terminal reads it only when it opens. |
| Execution policy | Windows setting controlling whether PowerShell may run scripts. |
| Script | A file containing a list of commands. |
| `--version` | Standard flag: a tool prints its version. Used as an "is it installed?" check. |
| OneDrive | Microsoft's cloud sync. Don't mix with Git folders (can corrupt files). |
| 2FA | Two-factor authentication: a second proof of identity (e.g. code from a phone app). |
| Recovery codes | One-time codes to get into GitHub if I lose my phone. Stored safely offline. |
| GitHub | Website that stores Git projects online: backup, portfolio, and source for the live site. |
| No-reply email | GitHub's private address (`...+opsbuilt@users.noreply.github.com`) used on commits instead of my real email. |
| Commit | One saved version of the project with a message describing the change. |
| Branch | A separate line of work in a project; the main line is `main`. |
| `--global` | A Git setting that applies to all projects on this computer. |
| `.` (dot) | Shorthand for "the folder I'm in right now". |
| Repository (repo) | A folder Git tracks, with full history kept in the hidden `.git` folder. |
| Untracked file | A file in the repo that Git hasn't been told to record yet. |
| Git author name | Name stamped on every commit; public in public repos. Different from the GitHub username. |
| Staging area | The "ready to save" tray: `git add` puts changes in it, `git commit` seals them. |
| Hash (commit ID) | A commit's unique fingerprint, e.g. `ba698ad`. Used to point at a version. |
| HEAD | Git's "you are here" marker: the current branch and commit. |
| Remote | An online copy of the repo that my local one syncs with. |
| `origin` | The usual nickname for the main remote (my GitHub repo). |
| Push | Upload my new commits to the remote. |
| Git Credential Manager | Comes with Git; signs me in to GitHub through the browser and remembers it securely. |
| OAuth sign-in code | One-time code in the sign-in return address (`127.0.0.1/?code=...`). Treat like a password: never share it. |
| `127.0.0.1` | Means "this computer". |
| CRLF / LF | Windows vs other systems' way of marking line endings. Git converts automatically; the warning is harmless. |
| MVP | Minimum Viable Product: the smallest version that is actually useful. |
| localStorage | Small storage inside each browser; data stays on that device only. |
| HTML | Page structure and content (headings, buttons, inputs). |
| CSS | Page look: colours, spacing, layout, phone adaptation. |
| JavaScript (JS) | Page behaviour: calculations, reacting to clicks. |
| Tech stack | The set of languages and tools a project is built with. |
| Framework | A big ready-made toolkit on top of JS (e.g. React). |
| Dependency | Someone else's code my project relies on; each is a small supply-chain risk. |
| Build step | A tool that converts source code into final files before publishing. |
| Static site | A website made only of files (HTML/CSS/JS), no server code. |
| Test | A small script that checks the code gives the right answer. |
| Code injection | Tricking an app into running typed-in text as code. Prevented by always treating input as text. |
| Local server | Small program on my computer that serves the app's files to the browser like a real website. |
| localhost | My own computer's address as seen by the browser (same as `127.0.0.1`). |
| Extension | An add-on that gives VS Code new features. Install only from verified publishers. |
| Markdown (`.md`) | Simple text format where symbols like `#` and `|` become formatting. Preview in VS Code: Ctrl+Shift+V. |
| Restricted Mode | VS Code's safe mode for untrusted folders: some features and extensions are switched off. |
| `index.html` | The app's front page; browsers open this file first. |
| `style.css` / `app.js` | The app's look / behaviour, linked from index.html. |
| Port | A numbered "door" on a computer so several programs can serve things side by side (Live Preview uses 3000). |
| DevTools | Browser panel for inspecting and testing pages. Open with F12. |
| Device toolbar | DevTools phone simulator. Toggle with Ctrl+Shift+M. Test at iPhone SE (375 px). |
| Console | DevTools tab where the browser logs errors: the app's incident log. |
| Favicon | The little icon on the browser tab. |
| 404 | Web code for "file not found". |
| U / M in VS Code | Untracked (new) / Modified since last commit. `main*` = uncommitted changes. |

| Branch | A separate line of work. `main` = production line (always works); `feature/...` = trial line. |
| Merge | Bring a branch's commits into another branch (e.g. feature → main). |
| Module | A JS file that shares functions with other files (`export` / `import`). |
| Function | A named, reusable set of instructions: data in → result out. |
| Validation | Checking input against rules before accepting it (e.g. no empty or duplicate names). |
| `textContent` | Puts text on the page as plain text, never as code: our code-injection protection. |

| ID (in data) | A unique code for each person/expense. Expenses store people by ID, so renaming a person updates every expense automatically. |
| Dropdown (`select`) | A pick-one list, used for "Paid by". |
| Checkbox | A tick box, used for "Shared by". |

| Automated test | A script that runs code with known inputs and checks the known right answer, like a calibration check. |
| `package.json` | The project's ID card for Node/npm: name, settings and named commands (scripts). We have no dependencies in it. |
| Stress test | Running many random cases to catch problems no one thought to write by hand (we use 500 random trips). |
| Merge commit | What Git creates when both branches got new commits; a fast-forward isn't possible then. |
| Off-by-one bug | A classic error where a count or limit is wrong by exactly one (e.g. `<=` instead of `<`). |
| Clipboard | The computer's copy/paste memory. The browser only allows writing to it on secure pages (https or localhost). |
| Fallback | Plan B when the normal way fails (e.g. show the text to copy by hand if automatic copy is blocked). |
| JSON | A standard text format for data, e.g. `{"name":"Alex"}`. localStorage only stores text, so the trip is saved as JSON. |
| Data version | A number saved with the data (`version: 1`) so a future app version knows what format it's reading. |
| Validate on load | Saved data is checked against the same rules as the forms before use, because it could be damaged or edited by hand. |
| Per browser, per device | localStorage belongs to one browser on one device: phone and laptop have separate trips; clearing browser data deletes it. |

**Code layout:** rules (pure logic, testable) live in their own files: `people.js`, `expenses.js`, `money.js`, `settle.js`, `summary.js`, `storage.js`. `app.js` only connects them to the page. Tests live in `tests/`.

**Test habit after every change:** desktop view → phone view (iPhone SE) → Console has no red errors.

---

## Decisions log

| # | Decision | Options considered | Chosen | Why |
|---|---|---|---|---|
| 1 | How to install tools | winget / manual installers | **winget** | Built into Windows 11, official packages, repeatable, teaches the terminal, avoids fake download sites. |
| 2 | Node.js version | LTS / Current | **LTS** | Stable and supported long-term. |
| 3 | PowerShell script policy | RemoteSigned (user) / use `npm.cmd` / Unrestricted | **RemoteSigned, CurrentUser scope** | Microsoft's standard developer setting; only affects my user; reversible. Undo: `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Undefined` |
| 4 | Project location | Documents / Desktop / `~\Projects` | **`~\Projects\trip-splitter`** | Outside OneDrive sync, which can conflict with Git. GitHub will be the backup. |
| 5 | GitHub 2FA method | SMS / authenticator app | **Authenticator app** | More secure than SMS; recovery codes saved as backup. |
| 6 | Email on commits | Real email / GitHub no-reply | **No-reply** | Commit emails are public; keeps my real email away from spammers. |
| 7 | Default branch name | master / main | **main** | GitHub's standard. |
| 8 | Git author name (public on every commit) | Real name / username `opsbuilt` / real name + private repo | **`opsbuilt`** | Easy to become more public later, hard to undo. Can still link to my real name via GitHub profile display name, README or LinkedIn. |
| 9 | Repo visibility | Private now / public now | **Private now, public later** | Nothing visible while learning; review contents before going public (before Phase 3, for free secret scanning). |
| 10 | GitHub authentication | HTTPS + Git Credential Manager / SSH keys | **HTTPS + GCM** | Bundled with Git, browser sign-in with 2FA, no keys to manage. |
| 11 | Create GitHub repo empty | With README/.gitignore/license / empty | **Empty** | Local history already exists; files created on GitHub would make the histories clash. |
| 12 | MVP requirements | 7 questions (see SCOPE.md) | **All recommended defaults** | Per-expense "shared by", equal split, one currency, one trip, copy-text summary, edit/delete, English. |
| 13 | Tech stack | Plain HTML/CSS/JS / Vite / React | **Plain HTML + CSS + JS, `node --test` for tests** | No dependencies, no build step, fully understandable, minimal security upkeep. |
| 14 | Money maths | Decimal euros / whole cents | **Whole cents** | Avoids computer rounding errors with decimals. |
| 15 | Local preview tool | Live Preview (Microsoft) / Live Server (community) / `npx serve` | **Live Preview (Microsoft)** | Verified publisher, no npm dependency, nothing added to the project. |
| 16 | Leftover cents in uneven splits | First ticked person / payer / random | **One extra cent each to the first people in list order** | Predictable, testable, always adds up exactly. |
| 22 | Privacy notice location (Phase 6) | Own page / GitHub link / raw PRIVACY.md | **Own page `privacy.html`**, PRIVACY.md becomes a pointer | Visitors stay on the site; no GitHub cookies behind a "no cookies" claim; one text to maintain. |
| 21 | Host (Phase 5) | Cloudflare Pages / GitHub Pages / Netlify | **Cloudflare** (set up as a Worker with static assets, Cloudflare's newer equivalent of Pages) | Free, no traffic limits, HTTPS, auto-deploy from GitHub, supports custom headers (`_headers` file) so frame-ancestors (clickjacking protection) can be set. GitHub Pages has no custom headers; Netlify free plan can pause the site. |
| 20 | License (Phase 4) | MIT / Apache 2.0 / EUPL or GPL | **MIT**, "Copyright (c) 2026 opsbuilt" | Simplest and most common; one page; includes no-warranty clause; fits learning/portfolio project. Handle, not real name. |
| 19 | Privacy & cookies (Phase 4) | No banner + short notice / nothing / cookie banner | **No banner + short privacy notice** (footer section + PRIVACY.md) | localStorage is strictly necessary for the service the user asked for, so no consent needed; no tracking. The notice covers grey areas (host IP logs, friends' names). Not legal advice. |
| 18 | Code review findings | Fix / accept / backlog each | **Fixed:** backup of unreadable data, two-tab sync, noscript. **Accepted:** HTTPS needed for IDs and clipboard (host provides it). **Backlog:** in-page confirm dialogs, aria-describedby, thousands separators. | Fix what can lose data; accept what's covered elsewhere; postpone polish. |
| 17 | Repo visibility (Phase 3) | Tidy then public / public as is / stay private | **Tidy, then public** | Pre-publication scan found no secrets and no real name/email. Free secret scanning, portfolio, fits an open-source license. Old commits keep the Windows username in paths: accepted, low sensitivity. |

---

## Legal: points to check with a professional (Phase 4)

Not legal advice. Our reading is that the risk is low for a free, no-tracking hobby app. These are the points a data-protection advisor or lawyer could confirm, most important first. Free first stop: your national data-protection authority (many answer questions from the public at no cost).

| # | Point | Why it matters | Our current position | Priority |
|---|---|---|---|---|
| 1 | **Who is named as responsible** in the privacy notice | GDPR expects a privacy notice to name the person responsible (the "controller") and give contact details. We use the handle `opsbuilt` + GitHub issues to keep the real name private. | Handle + GitHub contact. Possibly enough for a hobby app that collects nothing itself; unclear. | **Medium**: the one real open question |
| 2 | Is a privacy notice required at all? | We don't receive any data; only the host logs IP addresses. | We publish one anyway (cheap, builds trust). | Low |
| 3 | Host's data-protection terms | The host processes visitors' IP addresses on our behalf; GDPR expects a contract for that (a "DPA"). | Check when choosing the host (Phase 5): big hosts include a standard DPA in their terms. | Low–medium |
| 4 | "Impressum" / site-owner details | Some EU countries require websites to show owner details. Usually only for commercial services. | None shown; app is free and non-commercial. | Low |
| 5 | Liability for wrong results | Someone could rely on a wrong calculation. | MIT "as-is" clause for the code; maths covered by 31 tests. | Low |
| 6 | Name "Trip Splitter" | Generic name; similar apps exist. A trademark issue is possible if we buy a matching domain. | Keep it; quick search before buying any domain (Phase 5). | Low |
| 7 | Accessibility law (European Accessibility Act) | Applies to businesses' services, not free hobby projects. | Not applicable; we follow good practice anyway. | Low |

Trigger to revisit all of this: adding accounts, a server, analytics, ads, donations or any payment.

---

## Commands I've used

| Command | What it does |
|---|---|
| `Get-Location` | Shows the folder the terminal is in. |
| `git --version` / `node --version` / `npm --version` / `code --version` | Checks if a tool is installed and which version. |
| `winget install --id <Id> -e --source winget` | Installs a program from Microsoft's catalogue (exact match only). |
| `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` | Lets local scripts (like npm) run for my user only. |
| `mkdir <folder>` | Creates a folder (and any missing parent folders). |
| `cd <folder>` | Moves the terminal into a folder. |
| `code .` | Opens the current folder in VS Code. |
| `git config --global user.name "..."` | Sets my author name on commits. |
| `git config --global user.email "..."` | Sets my author email on commits (no-reply address). |
| `git config --global init.defaultBranch main` | New projects start on branch `main`. |
| `git config --global --list` | Shows all my global Git settings (read-only). |
| `git init` | Turns the current folder into a Git repository (creates hidden `.git` folder). |
| `git status` | Git's dashboard: branch, changed and untracked files (read-only). |
| `git config --global user.name` | Shows just the author name setting. |
| `git add .` | Stages all changes in the current folder. |
| `git commit -m "message"` | Saves staged changes as one version with a message. |
| `git log --oneline` | Shows history, one commit per line. |
| `git remote add origin <URL>` | Links the local repo to GitHub under the nickname `origin`. |
| `git remote -v` | Lists remotes and their addresses. |
| `git push -u origin main` | First upload of `main`; `-u` remembers the pairing. |
| `git push` | Upload new commits (after the first `-u` push). |
| `git switch -c feature/people` | Create a new branch and move onto it. |
| `git branch` | List branches; `*` marks the current one. |
| Ctrl+Shift+R (browser) | Hard reload: fetch fresh copies of all files. |
| `git switch main` | Move to the main branch. |
| `git merge feature/people` | Bring the branch's commits into the current branch. |
| `git branch -d feature/people` | Safe delete of a finished branch (refuses if work is unmerged). |
| `npm test` | Runs all automated tests (defined in package.json as `node --test`). |
| `npm install` | Installs dependencies listed in package.json and writes package-lock.json. |
| `npm audit` | Checks dependencies for known vulnerabilities (read-only). |
| `git diff` | Shows exact uncommitted changes (red `-` old, green `+` new). Read-only. Press `q` to exit. |
| `git restore <file>` | ⚠️ Discards uncommitted changes to a file, back to the last commit. Irreversible for those changes. |

**One terminal tab:** run all commands in the same tab so it's clear what ran where.

**Feature workflow:** `git switch -c feature/x` → build → test → `git add .` → `git commit` → `git switch main` → `git merge feature/x` → `git push` → `git branch -d feature/x`.

**Lessons learned:**
- Uncommitted changes travel with you when you switch branches. Work only belongs to a branch once it's committed.
- Read each command's output before running the next. A missing confirmation (no `[branch id] message` after a commit) is the warning sign.
- "Fast-forward" = main had nothing new, so Git just moved main forward to the branch's latest commit.

**Habits:** new terminal → `cd Projects\trip-splitter` first. Always `git status` before committing. Commit messages are short commands: "Add…", "Fix…", "Update…".

---

## Installed tools (Phase 0)

- Git 2.56.1
- Node.js v26.14.0 (LTS), npm 11.21.3
- VS Code 1.149.0
