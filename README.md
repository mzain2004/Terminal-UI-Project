# Hacker terminal

A film-prop computer terminal: an old monitor that plays a made-up break-in story, with falling digits behind the text. Good for a stream background or a harmless prank. It connects to nothing.

Open `index.html` in a browser.

## Controls

- **Restart** plays the story again, and **Skip to the end** shows all of it
- **Speed** and **Phosphor** (green, amber or white) are remembered
- **Full screen** hides the controls. Press `Esc` to leave

If your system is set to reduce motion, the story appears at once and the digits stay still.

## Write your own story

Edit the `STORY` list at the top of `story.js`:

| Line | What it does |
| --- | --- |
| `{ type: 'open vault' }` | Typed out letter by letter |
| `{ print: 'vault open' }` | Printed at once |
| `{ bar: 'uplink' }` | A progress bar that fills up |
| `{ noise: 6 }` | Six rows of random hex |

Add `status: 'Listening'` to change the status, or `pause: 500` to wait half a second.

## How it's built

| File | Job |
| --- | --- |
| `story.js` | The story, and the timing of each step |
| `app.js` | Shows the steps and handles the controls |
| `rain.js` | The falling digits |
| `fonts/` | Sometype Mono, under the SIL Open Font License |

Test the story with Node 18 or newer: `node --test tests/story.test.js`
