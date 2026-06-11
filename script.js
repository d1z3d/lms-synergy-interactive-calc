const firstNumberInput = document.querySelector("#first-number");
const secondNumberInput = document.querySelector("#second-number");
const resultOutput = document.querySelector("#result");
const operationButtons = document.querySelectorAll("[data-operation]");

function sum(a, b) {
  return a + b;
}

function difference(a, b) {
  return a - b;
}

function product(a, b) {
  return a * b;
}

function division(a, b) {
  return a / b;
}

const operations = {
  sum,
  difference,
  product,
  division,
};

function parseInputValue(value) {
  const trimmedValue = value.trim().replace(",", ".");

  if (trimmedValue === "") {
    return NaN;
  }

  return Number(trimmedValue);
}

function showResult(value) {
  resultOutput.classList.remove("error");
  resultOutput.textContent = `Результат: ${value}`;
}

function showError(message) {
  resultOutput.classList.add("error");
  resultOutput.textContent = message;
}

function handleOperationClick(event) {
  const firstNumber = parseInputValue(firstNumberInput.value);
  const secondNumber = parseInputValue(secondNumberInput.value);
  const operationName = event.currentTarget.dataset.operation;
  const operation = operations[operationName];

  if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
    showError("Ошибка: введите числа в оба поля.");
    return;
  }

  if (operationName === "division" && secondNumber === 0) {
    showError("Делить на 0 нельзя");
    return;
  }

  showResult(operation(firstNumber, secondNumber));
}

operationButtons.forEach((button) => {
  button.addEventListener("click", handleOperationClick);
});
