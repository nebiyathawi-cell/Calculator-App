import { useCalculator } from "../context/CalculatorContext";
import Display from "./Display";
import History from "./History";


import Keypad from "./Keypad";
function Calculator() {
    const { theme } = useCalculator();
  return (
    <main className={`${theme} w-full max-w-md mx-auto p-6 rounded-2xl`}>
  <h1 className="text-2xl font-bold mb-6">Calculator</h1>

  <Display />
  <Keypad />
  <History />
</main>
  );
}

export default Calculator;