const watchValue = document.querySelector(".watch");
const startBtn = document.querySelector(".startBtn");
const stopBtn = document.querySelector(".stopBtn");
const resetBtn = document.querySelector(".resetBtn");

console.log(watchValue, startBtn, stopBtn, resetBtn);

// Keep track of time and interval - 2 state variable
let second = 0;
let interval = null;

const formatTime = (second) => {
  let hours = String(Math.floor(second / 3600)).padStart(2, "0");
  let minutes = String(Math.floor((second % 3600) / 60)).padStart(2, "0"); // first getting remaining mintues after 1 hr in seconds and convert these seconds into minutes
  // padStart is an string method - take 2 arguement : 1) targetLength , 2) fillingString - If string length is not equal to target length then filling string is added to make it target length
  
  let sec = String(second % 60).padStart(2, "0");

  return `${hours}:${minutes}:${sec}`;
};

const updateWatch = () => {
  watchValue.textContent = formatTime(second);
};

startBtn.addEventListener("click", () => {
  if (interval) return; // Prevent multiper timer

  interval = setInterval(() => {
    second++;
    updateWatch();
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  second = 0;
  updateWatch();
});
