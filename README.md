# Trip Splitter

Split trip costs with friends and see who pays whom.

Enter who is on the trip and who paid what (fuel, accommodation, food…). The app shows each person's balance and the fewest practical transfers to settle up, for example **"Max pays Alex €42"**. Then copy a summary into WhatsApp or email.

**Live app:** https://trip-splitter.opsbuilt.workers.dev

## Features

- Add, rename and remove people
- Record expenses: amount, who paid, and who shared it (everyone or some people)
- Balances per person, and the transfers needed to settle up
- Copy a plain-text summary
- Saves automatically in your browser; works on phones and computers
- No account, no sign-up, free

## Privacy

No cookies, no analytics, no tracking. Everything you type stays in your own browser on your own device. See the [privacy notice](https://trip-splitter.opsbuilt.workers.dev/privacy.html).

## Run it on your computer

The app is plain HTML, CSS and JavaScript: no build step and no dependencies to install.

1. Download or clone this repository.
2. Serve the folder with any local web server. For example, in VS Code install the **Live Preview** extension (by Microsoft), open `index.html` and choose **Show Preview**.
   (Opening `index.html` directly from the file system won't work: browsers only load JavaScript modules from a web server.)

## Run the tests

Needs [Node.js](https://nodejs.org/) (version 20 or newer).

```
npm test
```

This runs the automated tests for the money maths, settle-up, summary text and saving.

## How the code is organised

| File | What it does |
|---|---|
| `index.html` | The page structure |
| `privacy.html` | The privacy notice page |
| `_headers` | Security headers sent by the host (Cloudflare) |
| `style.css` | The look; phone-first layout |
| `app.js` | Connects the page to the rules below; draws everything |
| `people.js` | Rules for names (required, max 30 characters, no duplicates) |
| `expenses.js` | Rules for expenses (description, amount, payer, who shared) |
| `money.js` | Reads amounts like "64.50" or "64,50" into whole cents, and formats them |
| `settle.js` | Balances and the settle-up transfers |
| `summary.js` | The text for "Copy summary" |
| `storage.js` | Saving and loading in the browser, with checks on loaded data |
| `tests/` | Automated tests |

Money is always stored in whole cents, so there are no rounding errors.

## License

[MIT](LICENSE). Free to use, copy and change; keep the copyright notice. Provided as-is, without warranty.
