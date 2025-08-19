const clockValue = document.querySelector(".time");
const dateValue = document.querySelector(".date");

const getCurrentTime = () => {
  const now = new Date(); // Creating date object

  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  // Add leading zero (00:00:00) so it will not look ugly
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  //? Question-1) instead of 24 hour using 12 hour
  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${hours}:${minutes}:${seconds} ${ampm}`;
};

const updateClock = () => {
  clockValue.textContent = getCurrentTime();
};

updateClock(); // for the first immediate time we have to run this after that setInterval do its work
setInterval(() => updateClock(), 1000);

//? Question-2) ❓ Can you also display today’s date (e.g. Tue, 19 Aug 2025)?
const setDateValue = () => {
  const now = new Date();
  dateValue.textContent = now.toDateString();
};

setDateValue();
