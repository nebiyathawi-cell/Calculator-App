import { useState, type ReactNode } from "react";
import { CalculatorContext, type Theme } from "./CalculatorContext";

type CalculatorProviderProps = {
  children: ReactNode;
};

function CalculatorProvider({ children }: CalculatorProviderProps) {
  const [theme, setTheme] = useState<Theme>("theme-1");
  const value = { theme, setTheme };

  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}

export { CalculatorProvider };
