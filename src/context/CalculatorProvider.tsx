import { useState, useEffect, type ReactNode } from "react";
import {
  CalculatorContext,
  type Theme,
  type Operator,
  type Calculation,
} from "./CalculatorContext";

type CalculatorProviderProps = {
  children: ReactNode;
};

function CalculatorProvider({ children }: CalculatorProviderProps) {
  const [history, setHistory] = useState<Calculation[]>(() => {
  const saved = localStorage.getItem("calculator-history");
  return saved ? JSON.parse(saved) : [];
});
  const [theme, setTheme] = useState<Theme>("theme-1");
  const [currentInput, setCurrentInput] = useState("0");
  const [previousInput, setPreviousInput] = useState("0");
  const [operator, setOperator] = useState<Operator>(null);
  const value = {
    theme,
    setTheme,
    currentInput,
    setCurrentInput,
    previousInput,
    setPreviousInput,
    operator,
    setOperator,
    history,
    setHistory,
  };
useEffect(() => {
  localStorage.setItem("calculator-history", JSON.stringify(history));
}, [history]);
  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}

export { CalculatorProvider };
