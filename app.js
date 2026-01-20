const btns = document.querySelectorAll(".btn");
const keys = document.querySelector(".keys");

const display = document.querySelector(".display");
console.log(btns);
let input
keys.addEventListener("click", (e) => {
  // if (e.target.classList[0] == "btn");
  console.log(e.target.textContent);

  display.textContent = e.target.textContent
});
