import { useState } from "react";

import { useCalculator } from "../context/CalculatorContext";

import Display from "./Display";
import Keypad from "./Keypad";
import History from "./History";
import ThemeSwitcher from "./ThemeSwitcher";

function Calculator() {
  const { theme } = useCalculator();

  const [showHistory, setShowHistory] = useState(false);

  // const themeStyles = {
  //   "theme-1": "bg-slate-900 text-white border-slate-700",
  //   "theme-2": "bg-purple-950 text-white border-purple-800",
  //   "theme-3": "bg-slate-100 text-slate-900 border-slate-200",
  // };

  return (
   <main className={`mx-auto w-full max-w-sm rounded-2xl border p-4 shadow-2xl sm:p-5 ${theme}`}>
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-wide">
            CALCULATOR
            <span className="text-teal-400"> PRO</span>
          </h1>

          <p className="mt-1 text-xs tracking-widest opacity-60">
            SMART CALCULATION
          </p>
        </div>

        <span className="rounded-xl bg-teal-400/10 px-3 py-2 text-xs font-semibold text-teal-400">
          ● ONLINE
        </span>
      </header>

      <ThemeSwitcher />

      <Display />

      <Keypad />

      <button
        type="button"
        onClick={() => setShowHistory((prev) => !prev)}
        aria-expanded={showHistory}
        className="mt-6 w-full rounded-xl border border-white/10 bg-slate-700/50 py-3 font-semibold text-white transition hover:bg-slate-700"
      >
        {showHistory ? "Close History ↑" : "View History ↓"}
      </button>

      {showHistory && <History />}
    </main>
  );
}

export default Calculator;