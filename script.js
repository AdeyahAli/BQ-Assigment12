var timerElement = document.getElementById("timer");
var startBtn = document.getElementById("start");
var stopBtn = document.getElementById("stop");
var resetBtn = document.getElementById("reset");
var shortBtn = document.getElementById("short");
var longBtn = document.getElementById("long");

var time = 25 * 60; // 25 minutes in seconds
var timer;
var running = false;

// Update timer display
function updateTimer() {
  var minutes = Math.floor(time / 60);
  var seconds = time % 60;
  timerElement.textContent = 
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Start timer
function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      if (time > 0) {
        time--;
        updateTimer();
      } else {
        clearInterval(timer);
        running = false;
        alert("Time's up! Take a break.");
      }
    }, 1000);
  }
}

// Stop timer
function stopTimer() {
  clearInterval(timer);
  running = false;
}

// Reset timer
function resetTimer() {
  stopTimer();
  time = 25 * 60;
  updateTimer();
}

// Short break (5 min)
function shortBreak() {
  stopTimer();
  time = 5 * 60;
  updateTimer();
}

// Long break (15 min)
function longBreak() {
  stopTimer();
  time = 15 * 60;
  updateTimer();
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
shortBtn.addEventListener("click", shortBreak);
longBtn.addEventListener("click", longBreak);

// Initial display
updateTimer();
