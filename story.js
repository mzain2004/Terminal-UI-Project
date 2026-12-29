// The script that the terminal plays. It is a film prop: every name, address and file is
// made up, and nothing here connects to anything.
//
// Each line is one of:
//   { type: 'text' }          typed out, as if by a person
//   { print: 'text' }         printed at once, as if by the computer
//   { bar: 'label' }          a progress bar that fills up
//   { noise: 6 }              that many rows of random hex
// Add  status  to change the status, and  pause  to wait that many milliseconds afterwards.
(function (root) {
  const STORY = [
    { print: 'NIGHTJAR 4.2  tty0  38400 baud', status: 'Starting', pause: 500 },
    { print: 'memory check ........ 640K ok' },
    { print: 'local clock ......... synced', pause: 400 },
    { print: '' },
    { type: './nightjar --wake', status: 'Dialling', pause: 300 },
    { print: 'dialling through dark fibre relay' },
    { bar: 'uplink' },
    { print: 'handshake accepted by VAULT-7', pause: 500 },
    { print: '' },
    { type: 'listen --port midnight', status: 'Listening', pause: 300 },
    { noise: 7 },
    { print: 'pattern found in row 5', pause: 600 },
    { print: '' },
    { type: 'open vault --quietly', status: 'Opening the vault', pause: 300 },
    { bar: 'tumbler 1 of 3' },
    { bar: 'tumbler 2 of 3' },
    { bar: 'tumbler 3 of 3' },
    { print: 'vault open', pause: 700 },
    { print: '' },
    { type: 'read note.txt', status: 'Reading', pause: 500 },
    { print: '  "If you can read this, you are late.' },
    { print: '   The coffee is in the usual place."', pause: 900 },
    { print: '' },
    { type: 'leave no-trace', status: 'Leaving', pause: 300 },
    { bar: 'sweeping footprints' },
    { print: 'connection closed. nobody was here.', status: 'Finished' },
  ];

  const BAR_WIDTH = 24;

  function drawBar(label, done) {
    const filled = Math.round(done * BAR_WIDTH);
    const percent = String(Math.round(done * 100)).padStart(3);
    return `${label.padEnd(20)} [${'#'.repeat(filled)}${'.'.repeat(BAR_WIDTH - filled)}] ${percent}%`;
  }

  function hexRow(row, random = Math.random) {
    const byte = () => Math.floor(random() * 256).toString(16).padStart(2, '0');
    return `${(row * 16).toString(16).padStart(4, '0')}  ${Array.from({ length: 12 }, byte).join(' ')}`;
  }

  // Turns the story into small steps: { text } is added to the screen, { replace } redraws the
  // last line, and  wait  is how long to hold after it.
  function* play(story, random = Math.random) {
    for (const line of story) {
      if (line.status) yield { status: line.status, wait: 0 };
      if (line.type !== undefined) {
        yield { text: '> ', wait: 350 };
        for (const character of line.type) yield { text: character, wait: 35 + random() * 70 };
        yield { text: '\n', wait: 0 };
      } else if (line.bar !== undefined) {
        for (let done = 0; done < 1; done += 0.04 + random() * 0.1) {
          yield { replace: drawBar(line.bar, done), wait: 60 + random() * 90 };
        }
        yield { replace: drawBar(line.bar, 1), wait: 0 };
        yield { text: '\n', wait: 160 };
      } else if (line.noise !== undefined) {
        for (let row = 0; row < line.noise; row++) yield { text: `${hexRow(row, random)}\n`, wait: 90 };
      } else {
        yield { text: `${line.print}\n`, wait: 140 };
      }
      if (line.pause) yield { wait: line.pause };
    }
  }

  const api = { STORY, play, drawBar, hexRow };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Story = api;
})(this);
