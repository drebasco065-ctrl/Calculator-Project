/*
  LIFETIME CALCULATOR PRANK
  To start the official lyric video at the exact Pre-Chorus:
  1. Find the timestamp where "Smoke and ashes..." begins.
  2. Change START_AT_SECONDS below (example: 142 means 2:22).
  Note: YouTube may restrict autoplay in some browsers. The video player
  remains visible so the viewer can press Play if needed.
*/

const START_AT_SECONDS = 0; // Change this to the Pre-Chorus timestamp.

const app = document.querySelector(".app");
const keypad = document.getElementById("keypad");
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const revealScreen = document.getElementById("revealScreen");
const lyricLine = document.getElementById("lyricLine");
const sectionLabel = document.getElementById("sectionLabel");
const replayButton = document.getElementById("replayButton");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;
let player = null;
let lyricTimer = null;
let lyricIndex = 0;

const lyricSequence = [
  { section: "PRE-CHORUS", text: "Smoke and ashes from these letters I'm burning" },
  { section: "PRE-CHORUS", text: "No fairy-tale ending if there was no beginning" },
  { section: "PRE-CHORUS", text: "Is it even worth it to reminisce?" },
  { section: "PRE-CHORUS", text: "How do you grieve for a love that did not even exist?" },
  { section: "CHORUS", text: "Was there a lifetime waiting for us" },
  { section: "CHORUS", text: "In a world where I was yours?" },
  { section: "CHORUS", text: "Was it the wrong time? What if we tried" },
  { section: "CHORUS", text: "Giving in a little more" },
  { section: "CHORUS", text: "To the warmth we had before?" }
];

function updateDisplay() {
  resultDisplay.textContent = currentInput;
}

function appendNumber(value) {
  if (shouldReset) {
    currentInput = value === "." ? "0." : value;
    shouldReset = false;
  } else if (value === "." && currentInput.includes(".")) {
    return;
  } else if (currentInput === "0" && value !== ".") {
    currentInput = value;
  } else {
    currentInput += value;
  }
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (operator && !shouldReset) calculate(false);
  previousInput = currentInput;
  operator = nextOperator;
  expressionDisplay.textContent = `${previousInput} ${operator}`;
  shouldReset = true;
}

function calculate(triggerPrank = true) {
  if (!operator || previousInput === "") {
    if (triggerPrank) activatePrank();
    return;
  }

  const a = Number(previousInput);
  const b = Number(currentInput);
  let answer;

  switch (operator) {
    case "+": answer = a + b; break;
    case "−": answer = a - b; break;
    case "×": answer = a * b; break;
    case "÷": answer = b === 0 ? NaN : a / b; break;
    default: return;
  }

  expressionDisplay.textContent = `${previousInput} ${operator} ${currentInput} =`;
  currentInput = Number.isFinite(answer)
    ? String(Number(answer.toPrecision(10)))
    : "Error";
  previousInput = "";
  operator = null;
  shouldReset = true;
  updateDisplay();

  if (triggerPrank) {
    window.setTimeout(activatePrank, 550);
  }
}

function clearCalculator() {
  currentInput = "0";
  previousInput = "";
  operator = null;
  shouldReset = false;
  expressionDisplay.textContent = "Ready";
  updateDisplay();
}

function handleAction(action) {
  if (action === "clear") clearCalculator();
  if (action === "equals") calculate(true);
  if (action === "sign") {
    currentInput = String(Number(currentInput) * -1);
    updateDisplay();
  }
  if (action === "percent") {
    currentInput = String(Number(currentInput) / 100);
    updateDisplay();
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.value !== undefined) {
    const value = button.dataset.value;
    if (["+", "−", "×", "÷"].includes(value)) chooseOperator(value);
    else appendNumber(value);
  } else if (button.dataset.action) {
    handleAction(button.dataset.action);
  }
});

function activatePrank() {
  if (app.classList.contains("prank-started")) return;

  app.classList.add("prank-started");
  revealScreen.classList.add("active");
  revealScreen.setAttribute("aria-hidden", "false");
  startLyrics();
  loadYouTubeApi();
}

function startLyrics() {
  lyricIndex = 0;
  showLyric();
  if (lyricTimer) clearInterval(lyricTimer);
  lyricTimer = setInterval(() => {
    lyricIndex = (lyricIndex + 1) % lyricSequence.length;
    showLyric();
  }, 4300);
}

function showLyric() {
  lyricLine.classList.add("fade");
  setTimeout(() => {
    const lyric = lyricSequence[lyricIndex];
    sectionLabel.textContent = lyric.section;
    lyricLine.textContent = lyric.text;
    lyricLine.classList.remove("fade");
  }, 650);
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) {
    createPlayer();
    return;
  }

  if (!document.querySelector('script[data-youtube-api]')) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.dataset.youtubeApi = "true";
    document.head.appendChild(tag);
  }

  window.onYouTubeIframeAPIReady = createPlayer;
}

function createPlayer() {
  if (player) return;

  player = new YT.Player("youtubePlayer", {
    videoId: "Vd4E1wBRhdA",
    playerVars: {
      autoplay: 1,
      controls: 1,
      rel: 0,
      playsinline: 1,
      start: START_AT_SECONDS
    },
    events: {
      onReady: (event) => {
        if (START_AT_SECONDS > 0) event.target.seekTo(START_AT_SECONDS, true);
        event.target.playVideo();
      }
    }
  });
}

replayButton.addEventListener("click", () => {
  lyricIndex = 0;
  startLyrics();
  if (player && player.seekTo) {
    player.seekTo(START_AT_SECONDS, true);
    player.playVideo();
  } else {
    loadYouTubeApi();
  }
});

// Keyboard support for desktop.
document.addEventListener("keydown", (event) => {
  if (app.classList.contains("prank-started")) return;
  if (/^[0-9.]$/.test(event.key)) appendNumber(event.key);
  else if (event.key === "Enter" || event.key === "=") calculate(true);
  else if (event.key === "Escape") clearCalculator();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") { event.preventDefault(); chooseOperator("÷"); }
});
