import { useCalculator } from "../context/CalculatorContext";
import type { Operator } from "../context/CalculatorContext";
import { useEffect, useState } from "react";

function Keypad(){
const [waitingForNextInput, setWaitingForNextInput] = useState(false);
const {
  currentInput,
  setCurrentInput,
  previousInput,
  setPreviousInput,
  operator,
  setOperator,
  history,setHistory,
} = useCalculator();


 function handleNumberClick(number: string) {
  if (waitingForNextInput) {
    setCurrentInput(number);
    setWaitingForNextInput(false);
    return;
  }

  setCurrentInput(currentInput === "0" ? number : currentInput + number);
}

  function handleDecimalClick() {
  if (!currentInput.includes(".")) {
    setCurrentInput(currentInput + ".");
  }
}
 function handleDelete() {
  setCurrentInput(
    currentInput.length === 1 ? "0" : currentInput.slice(0, -1)
  );
}
function handleToggleSign() {
  setCurrentInput(String(Number(currentInput) * -1));
}
function handleCalculate() {
  const first = Number(previousInput);
  const second = Number(currentInput);

  if (operator === "/" && second === 0) {
    setCurrentInput("Cannot divide by zero");
    return;
  }

  if (operator === null) return;

  let result = 0;

  switch (operator) {
    case "+":
      result = first + second;
      break;
    case "-":
      result = first - second;
      break;
    case "x":
      result = first * second;
      break;
    case "/":
      result = first / second;
      break;
  }
setHistory([
  ...history,
  {
    expression: `${previousInput} ${operator} ${currentInput}`,
    result: String(result),
  },
]);
  setCurrentInput(String(result));
  setPreviousInput("0");
  setOperator(null);
}
function handlePercentage() {
  setCurrentInput(String(Number(currentInput) / 100));
}
  function handleReset() {
  setCurrentInput("0");
  setPreviousInput("0");
  setOperator(null);

  }
 function handleOperatorClick(selectedOperator: Operator) {
  setPreviousInput(currentInput);
  setOperator(selectedOperator);
  setWaitingForNextInput(true);
}
useEffect(() => {
  function handleKeyDown(event: KeyboardEvent) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
      handleNumberClick(key);
    } else if (key === "+") {
      handleOperatorClick("+");
    } else if (key === "-") {
      handleOperatorClick("-");
    } else if (key === "*") {
      handleOperatorClick("x");
    } else if (key === "/") {
      handleOperatorClick("/");
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      handleCalculate();
    } else if (key === "Backspace") {
      handleDelete();
    } else if (key === "Escape") {
      handleReset();
    } else if (key === ".") {
      handleDecimalClick();
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [currentInput, previousInput, operator]);

  return (
    <div>
      <div className="keypad">
        <button onClick={() => handleNumberClick("7")}>7</button>

        <button onClick={() => handleNumberClick("8")}>8</button>
        <button onClick={() => handleNumberClick("9")}>9</button>
        <button onClick={handleDelete}>DEL</button>

        <button onClick={() => handleNumberClick("4")}>4</button>
        <button onClick={() => handleNumberClick("5")}>5</button>

        <button onClick={() => handleNumberClick("6")}>6</button>
        <button onClick={() => handleOperatorClick("+")}>+</button>

        <button onClick={() => handleNumberClick("1")}>1</button>
        <button onClick={() => handleNumberClick("2")}>2</button>
        <button onClick={() => handleNumberClick("3")}>3</button>
        <button onClick={() => handleOperatorClick("-")}>-</button>

        <button onClick={handleDecimalClick}>.</button>
        <button onClick={() => handleNumberClick("0")}>0</button>
        <button onClick={() => handleOperatorClick("/")}>/</button>
        <button onClick={() => handleOperatorClick("x")}>x</button>

        <button onClick={handleReset}>RESET</button>
        <button onClick={handleCalculate}>=</button>
        <button onClick={handlePercentage}>%</button>
        <button onClick={handleToggleSign}>+/-</button>
      </div>
    </div>
  );
}

export default Keypad;
