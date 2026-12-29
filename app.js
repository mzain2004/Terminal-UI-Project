const $ = (id) => document.getElementById(id);
const screen = $('screen');
const output = $('output');
const SETTINGS = 'nightjar-settings';
const KEEP = 4000; // characters kept on screen, so a long run never slows down

const settings = { speed: '1', phosphor: 'green', ...readSettings() };
let run = 0;

function readSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS));
  } catch {
    return null;
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function write(step) {
  if (step.status) $('status').textContent = step.status;
  if (step.replace !== undefined) {
    const start = output.textContent.lastIndexOf('\n') + 1;
    output.textContent = output.textContent.slice(0, start) + step.replace;
  }
  if (step.text) output.textContent = (output.textContent + step.text).slice(-KEEP);
  screen.scrollTop = screen.scrollHeight;
}

// Starting again raises the run number, which ends the run before it
async function start() {
  const mine = ++run;
  output.textContent = '';
  for (const step of Story.play(Story.STORY)) {
    write(step);
    const time = step.wait / Number(settings.speed);
    if (time >= 4) await wait(time);
    if (mine !== run) return;
  }
}

function finish() {
  run++;
  output.textContent = '';
  for (const step of Story.play(Story.STORY)) write(step);
}

function apply() {
  document.documentElement.dataset.phosphor = settings.phosphor;
  for (const [name, value] of Object.entries(settings)) {
    const choice = document.querySelector(`[name="${name}"][value="${CSS.escape(value)}"]`);
    if (choice) choice.checked = true;
  }
}

$('controls').addEventListener('change', (event) => {
  settings[event.target.name] = event.target.value;
  apply();
  try {
    localStorage.setItem(SETTINGS, JSON.stringify(settings));
  } catch {
    // Storage is off: the choice lasts until the page closes
  }
});
$('restart').addEventListener('click', start);
$('skip').addEventListener('click', finish);
$('fullscreen').addEventListener('click', () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
});
$('fullscreen').hidden = !document.fullscreenEnabled;

apply();
new Rain($('rain')).start();
if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
else start();
