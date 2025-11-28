# Hacker Terminal UI

A single-window hacker console with matrix rain, neon glow, and a story-driven output stream. Perfect as a lightweight backdrop for livestreams, coding playlists, or harmless pranks.

## Features

- **Terminal-first layout** that keeps the experience close to a retro console with subtle glassmorphism.
- **Dynamic typing simulation** that narrates a full intrusion script and auto-scrolls as it prints.
- **Restart & speed toggles** so you can replay the scene or switch between cinematic and rapid output.
- **Status indicator** mirroring what the terminal is doing without cluttering the UI.
- **Matrix rain canvas** that resizes with the viewport for an ambient background.

## Quick Start

1. Clone or download this repository.
2. Open `index.html` directly in your browser (double-click works fine).
3. Use **Restart Simulation** or **Speed** to control the experience.

## Customization Ideas

| Want to tweak | Edit here |
| --- | --- |
| Story beats or copy | `scenarioSteps` in `hecker_terminal.js` |
| Typing speed or pause timing | `SPEEDS` map and each step's `pause` range |
| Colors / glow | CSS variables at the top of `hecker_terminal.css` |
| Window chrome | Markup in `index.html` within `.terminal-window` |

## Project Structure

```
├── index.html             # Terminal markup and controls
├── hecker_terminal.css    # Styling, scanlines, and terminal theme
├── hecker_terminal.js     # Typing simulation + matrix rain
└── README.md              # Project overview
```

## Tech Stack

- Vanilla HTML, CSS, and JavaScript
- Canvas 2D API for the background effect

## License

Provided as-is for personal or educational remixing. Attribution is appreciated but not required.
