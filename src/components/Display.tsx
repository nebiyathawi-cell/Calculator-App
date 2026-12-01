
import { useCalculator } from "../context/CalculatorContext";
function Display() {
  const { currentInput } = useCalculator();
  return (
    <div className="display">
      <p>{ currentInput }</p>
    </div>
  );
}

export default Display;