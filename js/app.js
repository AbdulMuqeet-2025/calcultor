let current = "";
let previous = "";
let operator = "";

let currentText = document.getElementById("mainScreen");
let previText = document.getElementById("smallScreen");

function addNumber(num) {
  current += num;
  currentText.innerText = current;
}

function setOperator(op) {
  if (current == "") return;

  previous = current;
  operator = op;

  previText.innerText = previous + " " + operator;
  current = "";
  currentText.innerText = "0";
}

function calculate() {
  if (current == "" || operator == "") return;

  let result = 0;

  if (operator == "+") {

    result = Number(previous) + Number(current);

  }
  else if (operator == "-") {
    result = Number(previous) - Number(current);
  }
  else if (operator == "*") {
    result = Number(previous) * Number(current);
  }
  else if (operator == "/") {
    result = Number(previous) / Number(current);
  }

  current = result;
  operator = "";
  previous = "";
  currentText.innerText = current;
  previText.innerText = "";


}

function clearAll() {
  current = "";
  previous = "";
  operator = "";
  currentText.innerText = "0";
  previText.innerText = "";

}

function deleteDigit() {
  current = current.slice(0, -1);
  currentText.innerText = current;
  if (current == "") {
    currentText.innerText = "0";
  }
}

function percentage() {
  if (current == "") return;
  current = current / 100;
  currentText.innerText = current;
}