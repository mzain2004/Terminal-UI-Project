const terminal = document.getElementById("terminal");
const terminalOutput = document.getElementById("terminalOutput");
const cursor = document.querySelector(".blinking");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");
const speedBtn = document.getElementById("speedBtn");

const scenarioSteps = [
  {
    text: "[BOOT] Spinning up quantum cores and syncing local clock...",
    status: "boot sequence",
    pause: [400, 650]
  },
  {
    text: "[LINK] Piercing through dark fiber relay & negotiating uplink...",
    status: "link established",
    pause: [500, 800]
  },
  {
    text: "[AUTH] Harvesting salted hashes and cached tokens from vault...",
    status: "credential sweep",
    pause: [550, 900]
  },
  {
    text: "[CORE] Deploying polymorphic payload with spoofed headers...",
    status: "payload delivery",
    pause: [450, 700]
  },
  {
    text: "[TRACE] Spoofing routes + flooding noise to mask signatures...",
    status: "trace evasion",
    pause: [500, 850]
  },
  {
    text: "[EXIT] Exfiltrating artifacts + wiping audit breadcrumbs...",
    status: "cleanup",
    pause: [400, 650]
  },
  {
    text: "[DONE] Simulation complete. No traces detected.",
    status: "complete",
    pause: [0, 0]
  }
];

const SPEEDS = {
  normal: 48,
  rapid: 20
};

let typingSpeed = SPEEDS.normal;
let currentRunId = 0;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const randomInRange = ([min, max]) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

function autoScroll() {
  terminal.scrollTop = terminal.scrollHeight;
}

function updateStatus(value) {
  statusText.textContent = value;
}

function resetTerminal() {
  terminalOutput.textContent = "";
  cursor.style.visibility = "visible";
  autoScroll();
}

async function typeLine(line, runReference) {
  cursor.style.visibility = "hidden";
  for (const char of line) {
    if (runReference !== currentRunId) {
      return false;
    }
    terminalOutput.textContent += char;
    autoScroll();
    await delay(typingSpeed);
  }
  terminalOutput.textContent += "\n";
  cursor.style.visibility = "visible";
  autoScroll();
  return true;
}

async function playScenario(runReference) {
  resetTerminal();
  updateStatus("booting");

  for (const step of scenarioSteps) {
    if (runReference !== currentRunId) {
      return;
    }

    updateStatus(step.status);
    const typed = await typeLine(step.text, runReference);
    if (!typed) {
      return;
    }
    const pauseWindow = step.pause || [500, 800];
    const wait = randomInRange(pauseWindow);
    if (wait > 0) {
      await delay(wait);
    }
  }

  if (runReference === currentRunId) {
    cursor.style.visibility = "visible";
    updateStatus("idle");
  }
}

function startSimulation() {
  const runReference = ++currentRunId;
  playScenario(runReference);
}

restartBtn.addEventListener("click", startSimulation);

speedBtn.addEventListener("click", () => {
  const nextState = speedBtn.dataset.state === "normal" ? "rapid" : "normal";
  speedBtn.dataset.state = nextState;
  typingSpeed = SPEEDS[nextState];
  speedBtn.textContent = `Speed: ${nextState === "normal" ? "Normal" : "Rapid"}`;
});

startSimulation();

// Matrix rain background
const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");
const matrixLetters = "011010011001";
const matrix = {
  fontSize: 16,
  columns: 0,
  drops: []
};

function setupMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  matrix.columns = Math.floor(canvas.width / matrix.fontSize);
  matrix.drops = Array(matrix.columns).fill(1);
}

function drawMatrix() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(57, 255, 20, 0.65)";
  ctx.font = `${matrix.fontSize}px 'Space Mono', monospace`;

  matrix.drops.forEach((dropY, index) => {
    const text = matrixLetters.charAt(
      Math.floor(Math.random() * matrixLetters.length)
    );
    ctx.fillText(text, index * matrix.fontSize, dropY * matrix.fontSize);

    if (dropY * matrix.fontSize > canvas.height && Math.random() > 0.975) {
      matrix.drops[index] = 0;
    }
    matrix.drops[index] += 1;
  });

  requestAnimationFrame(drawMatrix);
}

window.addEventListener("resize", setupMatrix);
setupMatrix();
drawMatrix();