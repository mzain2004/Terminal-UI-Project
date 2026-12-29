const test = require('node:test');
const assert = require('node:assert/strict');
const { STORY, play, drawBar, hexRow } = require('../story.js');

function screenAfter(story) {
  let screen = '';
  for (const step of play(story, () => 0.5)) {
    if (step.replace !== undefined) screen = screen.slice(0, screen.lastIndexOf('\n') + 1) + step.replace;
    if (step.text) screen += step.text;
  }
  return screen;
}

test('types, prints and fills bars', () => {
  const screen = screenAfter([{ type: 'go' }, { bar: 'uplink' }, { print: 'done' }]);
  assert.equal(screen, `> go\n${drawBar('uplink', 1)}\ndone\n`);
});

test('a bar keeps its width while it fills', () => {
  const widths = [0, 0.31, 0.5, 1].map((done) => drawBar('sweeping footprints', done).length);
  assert.equal(new Set(widths).size, 1);
  assert.match(drawBar('x', 1), /100%$/);
});

test('hex rows count up in sixteens', () => {
  assert.match(hexRow(2, () => 0.999), /^0020 {2}(ff ){11}ff$/);
});

test('the story ends finished, and every step can be waited for', () => {
  const steps = [...play(STORY)];
  assert.equal(steps.findLast((step) => step.status).status, 'Finished');
  assert.ok(steps.every((step) => step.wait >= 0));
});
