import { useCalculator } from "../context/CalculatorContext";

function Calculator() {
    const { theme } = useCalculator();
  return (
    <main className={theme}>
      <h1>Calculator</h1>
    </main>
  );
}

export default Calculator;