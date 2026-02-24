let hour;
let minute;
let seconds;
let interval;
function startTimer() {
  if (interval) {
    clearInterval(interval);
  }
  hour = document.getElementById("hour").value;
  minute = document.getElementById("minute").value;
  seconds = document.getElementById("seconds").value;

  console.log(hour, minute, seconds);
  if (!validateInput()) {
    alert("Please type valid input");
    return;
  }
  updateUI();

  interval = setInterval(() => {
    if (seconds > 0) {
      seconds -= 1;
    } else {
      if (minute > 0) {
        minute -= 1;
        seconds = 59;
      } else {
        if (hour > 0) {
          hour -= 1;
          minute = 59;
          seconds = 59;
        } else {
          clearInterval(interval);
        }
      }
    }
    updateUI();
  }, 1000);
}
function validateInput() {
  if (hour && minute && seconds) {
    if (
      hour < 12 &&
      hour >= 0 &&
      minute < 60 &&
      minute >= 0 &&
      seconds < 60 &&
      seconds >= 0
    ) {
      return true;
    }
  }
  return false;
}
function updateUI() {
  document.getElementById("timerDisplay").innerText =
    hour.toString().padStart(2, "0") +
    ":" +
    minute.toString().padStart(2, "0") +
    ":" +
    seconds.toString().padStart(2, "0");
}
function resetTimer() {
  clearInterval(interval);
  hour = "0";
  minute = "0";
  seconds = "0";
  updateUI();
}
document.getElementById("startBtn").addEventListener("click", startTimer);
document.getElementById("resetBtn").addEventListener("click", resetTimer);
