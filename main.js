const display = document.getElementById("display");
const calculatorKeys = document.querySelector(".calculator-keys");

let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

calculatorKeys.addEventListener("click", (event) => {
  const { target } = event;
  if (!target.matches("button")) {
    return;
  }

  const action = target.dataset.action;
  const buttonValue = target.textContent;

  if (action === "number") {
    inputDigit(buttonValue);
  } else if (action === "operator") {
    handleOperator(buttonValue);
  } else if (action === "decimal") {
    inputDecimal(buttonValue);
  } else if (action === "clear") {
    resetCalculator();
  } else if (action === "delete") {
    deleteLastDigit();
  } else if (action === "calculate") {
    performCalculation();
  }
  updateDisplay();
});

function inputDigit(digit) {
  if (waitingForSecondOperand) {
    display.value = digit;
    waitingForSecondOperand = false;
  } else {
    display.value = display.value === "0" ? digit : display.value + digit;
  }
}

function inputDecimal(dot) {
  if (waitingForSecondOperand) {
    display.value = "0.";
    waitingForSecondOperand = false;
    return;
  }
  if (!display.value.includes(dot)) {
    display.value += dot;
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(display.value);

  if (operator && waitingForSecondOperand) {
    operator = nextOperator;
    return;
  }

  if (firstOperand === null) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = operate(firstOperand, inputValue, operator);
    display.value = `${parseFloat(result.toFixed(7))}`; // Limit decimal places
    firstOperand = result;
  }

  waitingForSecondOperand = true;
  operator = nextOperator;
}

function performCalculation() {
  if (firstOperand === null || operator === null) {
    return;
  }

  const inputValue = parseFloat(display.value);
  const result = operate(firstOperand, inputValue, operator);
  display.value = `${parseFloat(result.toFixed(7))}`;
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
}

function operate(num1, num2, op) {
  if (op === "+") return num1 + num2;
  if (op === "-") return num1 - num2;
  if (op === "*") return num1 * num2;
  if (op === "/") {
    if (num2 === 0) {
      return "Error"; // Handle division by zero
    }
    return num1 / num2;
  }
  return num2;
}

function resetCalculator() {
  display.value = "0";
  firstOperand = null;
  operator = null;
  waitingForSecondOperand = false;
}

function deleteLastDigit() {
  if (display.value.length > 1 && display.value !== "0") {
    display.value = display.value.slice(0, -1);
  } else {
    display.value = "0";
  }
}

function updateDisplay() {
  // This function is called after every interaction to ensure the display is updated.
  // The display.value is already being updated directly in the other functions.
}
