import { useCalculator } from "../context/CalculatorContext";

function Display() {
  const {
    currentInput,
    previousInput,
    operator,
  } = useCalculator();

  // const displayStyles = {
  //   "theme-1": "bg-slate-950 text-teal-400",
  //   "theme-2": "bg-purple-950 text-violet-300",
  //   "theme-3": "bg-white text-blue-600",
  // };

  return (
    <div
      className={`calculator-display mb-6 mt-6 flex min-h-24 flex-col justify-end 
        overflow-hidden rounded-2xl border border-white/10 p-4 shadow-inner}`}
    >
      <p className="mb-3 min-h-5 break-all text-right text-sm opacity-50">
        {operator ? `${previousInput} ${operator}` : ""}
      </p>

      <h2 className="break-all text-right text-3xl font-bold tracking-wide">
        {currentInput}
      </h2>
    </div>
  );
}

export default Display;