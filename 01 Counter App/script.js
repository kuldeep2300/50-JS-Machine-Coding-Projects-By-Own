let countValue = document.querySelector(".countValue");
let addBtn = document.querySelector(".addBtn");
let resetBtn = document.querySelector(".resetBtn");
let decrementBtn = document.querySelector(".decrementBtn");

// console.log(count, addBtn, decrementBtn, resetBtn);

let count = 0;

const handleIncrement = () => {
  count++;
  countValue.textContent = count;
};

const handleDecrement = () => {
  if(count > 0) count--;
  countValue.textContent = count;
};

const handleReset = () => {
  count = 0;
  countValue.textContent = count;
};

addBtn.addEventListener("click", handleIncrement);
decrementBtn.addEventListener("click", handleDecrement);
resetBtn.addEventListener("click", handleReset);
