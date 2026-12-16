import { useCalculator } from "../context/CalculatorContext";

function Display() {
  const { currentInput, previousInput, operator } = useCalculator();

  return (
   <div className="bg-slate-900 text-white rounded-xl p-5 mb-5 text-right min-h-28"> 
      <p>
        {operator ? `${previousInput} ${operator}` : ""}
      </p>
      <h2>{currentInput}</h2>
    </div>
  );
}

export default Display;