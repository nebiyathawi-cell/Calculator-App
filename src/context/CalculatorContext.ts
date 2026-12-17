import { createContext, useContext } from "react";
import type { Dispatch, SetStateAction } from "react";

type Theme = "theme-1" | "theme-2" | "theme-3";
type Calculation = {
  expression: string;
  result: string;
};

type CalculatorContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  currentInput: string;
  setCurrentInput: (input: string) => void;
  previousInput: string;
  setPreviousInput: (input: string) => void;

  operator: Operator;
  setOperator: (operator: Operator) => void;
  history: Calculation[];
  setHistory: Dispatch<SetStateAction<Calculation[]>>;
};
type Operator = "+" | "-" | "/" | "x" | null;
const CalculatorContext = createContext<CalculatorContextType | null>(null);

function useCalculator() {
  const context = useContext(CalculatorContext);

  if (context === null) {
    throw new Error("useCalculator must be used inside CalculatorProvider");
  }
  return context;
}
export { CalculatorContext, useCalculator };
export type { Theme, CalculatorContextType, Operator, Calculation };
