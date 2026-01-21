const btns = [...document.querySelectorAll(".btn")];
const keys = document.querySelector(".keys");
const display = document.querySelector(".display");

// console.log(btns);
let currentValue = "";
let previousValue = "";
let operator = "";
let justCalculated = false;
display.textContent = currentValue || 0;

// display.textContent = sum;
keys.addEventListener("click", (e) => {
  // console.log(e.target.className)
  if (!e.target.classList.contains("btn")) return;
  let value = e.target.dataset.value;

  if (currentValue === "Error") {
    currentValue = "";
  }
  //decimal
  if (value === ".") {
    if (justCalculated) {
      currentValue = "0.";
      justCalculated = false;
      display.textContent = currentValue;
      return;
    }
    if (currentValue === "") {
      currentValue = "0.";
    } else if (currentValue.includes(".")) {
      return;
    } else {
      currentValue += ".";
    }
    display.textContent = currentValue;
    return;
  }

  //percentage

  if (value === "%") {
    if (currentValue === "") return;
    let num = Number(currentValue);
    if (previousValue && operator) {
      const base = Number(previousValue);
      if (operator === "+" || operator === "-") {
        num = (base * num) / 100;
      } else num = num / 100;
    } else num = num / 100;

    currentValue = num.toString();
    display.textContent = currentValue;
    return;
  }
  //Number
  if (!isNaN(value)) {
    if (justCalculated) {
      currentValue = value;
      justCalculated = false;
    } else if (currentValue === "0") {
      currentValue = value;
    } else {
      currentValue += value;
    }
    // console.log(value);
    // console.log(currentValue);

    display.textContent = currentValue;
  }

  //Operator
  else if (value == "+" || value == "*" || value == "-" || value == "/") {
    if (currentValue === "" && previousValue !== "") {
      operator = value;
      display.textContent = previousValue + " " + operator;
      return;
    }
    if (currentValue == "") return;

    previousValue = currentValue;
    currentValue = "";
    operator = value;
    display.textContent = previousValue + " " + operator;
  } else if (value == "=") {
    if (currentValue === "" || previousValue === "") return;
    let num1 = Number(previousValue);
    let num2 = Number(currentValue);
    let result;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "/":
        result = num2 == 0 ? "Error" : num1 / num2;
        break;
    }
    display.textContent = result;
    currentValue = result.toString();
    previousValue = "";
    operator = "";
    justCalculated = true;

    // display.textContent = previousValue + " " + operator;
  } else if (value == "C") {
    previousValue = "";
    currentValue = "";
    operator = "";
    display.textContent = currentValue || 0;
    justCalculated = false;
  } else if (value === "c") {
    if (justCalculated) return;
    currentValue = currentValue.slice(0, -1);
    display.textContent = currentValue || 0;
  }
});
document.addEventListener("keydown", (e) => {
  if ([" ", "ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
  }
  console.log(e.key);
  let key = e.key;
  if (!isNaN(key)) triggerBtn(key);
  else if (key === ".") triggerBtn(".");
  else if (["+", "-", "*", "/"].includes(key)) triggerBtn(key);
  else if (key === "Enter") triggerBtn("=");
  else if (key === "Escape") triggerBtn("C");
  else if (key === "Backspace") triggerBtn("c");
  else if (key === "%") triggerBtn("%");
});
function triggerBtn(value) {
  const button = btns.find((btn) => btn.dataset.value === value);
  if (button) button.click();
}
