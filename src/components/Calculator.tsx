import { useCalculator } from "../context/CalculatorContext";
import Display from "./Display";
import Keypad from "./Keypad";
function Calculator() {
    const { theme } = useCalculator();
  return (
    <main className={theme}>
      <h1>Calculator</h1>
      <Display />
      <Keypad />
    </main>
  );
}

export default Calculator;