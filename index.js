let num1Input = document.getElementById("num1");
let num2Input = document.getElementById("num2");
let addButton = document.getElementById("addBtn");
let resultElement = document.getElementById("result");
addButton.addEventListener("click", function () {
  let firstNumber = Number(num1Input.value);
  let secondNumber = Number(num2Input.value);
  if (isNaN(firstNumber) || isNaN(secondNumber)) {
    resultElement.textContent = "Result: please enter valid numbers.";
    return;
  }
  let answer = firstNumber + secondNumber;
  resultElement.textContent = "Result: " + answer;
});
let resetButton = document.getElementById("resetBtn");
resetButton.addEventListener("click", function () {
  num1Input.value = "";
  num2Input.value = "";
  resultElement.textContent = "Result:";
});
