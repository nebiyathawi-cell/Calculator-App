
import { useEffect, useState } from "react";

import {
  useCalculator,
  type Operator,
} from "../context/CalculatorContext";

function Keypad() {
  const {
    currentInput,
    setCurrentInput,
    previousInput,
    setPreviousInput,
    operator,
    setOperator,
    setHistory,
  } = useCalculator();

  const [waitingForNextInput, setWaitingForNextInput] =
    useState(false);

  const buttonBase =
    "min-h-11 rounded-xl border border-transparent py-2 text-lg font-bold shadow-md transition-all duration-150 active:translate-y-1";

  function handleNumberClick(number: string) {
    if (currentInput === "Cannot divide by zero") {
      setCurrentInput(number);
      setWaitingForNextInput(false);
      return;
    }

    if (waitingForNextInput) {
      setCurrentInput(number);
      setWaitingForNextInput(false);
      return;
    }

    setCurrentInput(
      currentInput === "0" ? number : currentInput + number
    );
  }

  function handleDecimal() {
    if (currentInput === "Cannot divide by zero") return;

    if (waitingForNextInput) {
      setCurrentInput("0.");
      setWaitingForNextInput(false);
      return;
    }

    if (!currentInput.includes(".")) {
      setCurrentInput(currentInput + ".");
    }
  }

  function handleDelete() {
    if (waitingForNextInput) return;

    if (
      currentInput.length <= 1 ||
      currentInput === "Cannot divide by zero"
    ) {
      setCurrentInput("0");
      return;
    }

    setCurrentInput(currentInput.slice(0, -1));
  }

  function handleReset() {
    setCurrentInput("0");
    setPreviousInput("0");
    setOperator(null);
    setWaitingForNextInput(false);
  }

  function handleOperatorClick(selectedOperator: Operator) {
    if (currentInput === "Cannot divide by zero") return;

    if (operator !== null && !waitingForNextInput) {
      handleCalculate();
    } else {
      setPreviousInput(currentInput);
    }

    setOperator(selectedOperator);
    setWaitingForNextInput(true);
  }

  function handleCalculate() {
    if (operator === null || waitingForNextInput) return;

    const first = Number(previousInput);
    const second = Number(currentInput);

    if (operator === "/" && second === 0) {
      setCurrentInput("Cannot divide by zero");
      setOperator(null);
      setPreviousInput("0");
      setWaitingForNextInput(true);
      return;
    }

    let result: number;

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
      default:
        return;
    }

    const formattedResult = String(
      Number(result.toPrecision(12))
    );

    setHistory((prev) => [
      {
        expression: `${previousInput} ${operator} ${currentInput}`,
        result: formattedResult,
      },
      ...prev,
    ]);

    setCurrentInput(formattedResult);
    setPreviousInput("0");
    setOperator(null);
    setWaitingForNextInput(true);
  }

  function handlePercentage() {
    if (currentInput === "Cannot divide by zero") return;

    const result = Number(currentInput) / 100;

    setCurrentInput(String(result));
    setWaitingForNextInput(false);
  }

  function handleSignToggle() {
    if (
      currentInput === "0" ||
      currentInput === "Cannot divide by zero"
    ) {
      return;
    }

    setCurrentInput(
      currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput
    );
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key;

      if (/^[0-9]$/.test(key)) {
        handleNumberClick(key);
      } else if (key === ".") {
        handleDecimal();
      } else if (key === "+") {
        handleOperatorClick("+");
      } else if (key === "-") {
        handleOperatorClick("-");
      } else if (key === "*") {
        handleOperatorClick("x");
      } else if (key === "/") {
        event.preventDefault();
        handleOperatorClick("/");
      } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleCalculate();
      } else if (key === "Backspace") {
        handleDelete();
      } else if (key === "Escape") {
        handleReset();
      } else if (key === "%") {
        handlePercentage();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  const numberButton = (number: string) => (
    <button
      key={number}
      type="button"
      onClick={() => handleNumberClick(number)}
      className={`${buttonBase} key-number`}
    >
      {number}
    </button>
  );

  const operatorButton = (
    label: string,
    value: Operator
  ) => (
    <button
      key={label}
      type="button"
      onClick={() => handleOperatorClick(value)}
      className={`${buttonBase} key-number`}
    >
      {label}
    </button>
  );

  return (
    <div className="calculator-keypad grid grid-cols-4 gap-3 rounded-xl p-4">
      <button
        type="button"
        onClick={handleReset}
        className={`${buttonBase} key-action col-span-2`}
      >
        RESET
      </button>

      <button
        type="button"
        onClick={handleDelete}
        className={`${buttonBase} key-action`}
      >
        DEL
      </button>

      <button
        type="button"
        onClick={handlePercentage}
        className={`${buttonBase} key-action`}
      >
        %
      </button>

      {numberButton("7")}
      {numberButton("8")}
      {numberButton("9")}
      {operatorButton("÷", "/")}

      {numberButton("4")}
      {numberButton("5")}
      {numberButton("6")}
      {operatorButton("×", "x")}

      {numberButton("1")}
      {numberButton("2")}
      {numberButton("3")}
      {operatorButton("−", "-")}

      <button
        type="button"
        onClick={handleSignToggle}
        className={`${buttonBase} key-action`}
      >
        ±
      </button>

      {numberButton("0")}

      <button
        type="button"
        onClick={handleDecimal}
        className={`${buttonBase} key-number`}
      >
        .
      </button>
 {operatorButton("+", "+")}
      <button
        type="button"
        onClick={handleCalculate}
        className={`${buttonBase} key-equal`}
      >
        =
      </button>
    </div>
  );
}

export default Keypad;
