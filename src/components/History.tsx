import { useCalculator } from "../context/CalculatorContext";

function History() {
  const { history, setHistory, theme } = useCalculator();

  const historyStyles = {
    "theme-1": {
      panel: "bg-slate-800 border-slate-700",
      card: "bg-slate-700",
      title: "text-white",
      expression: "text-slate-300",
      result: "text-teal-400",
    },

    "theme-2": {
      panel: "bg-purple-900 border-purple-700",
      card: "bg-purple-800",
      title: "text-white",
      expression: "text-purple-200",
      result: "text-violet-300",
    },

    "theme-3": {
      panel: "bg-white border-slate-200",
      card: "bg-slate-100",
      title: "text-slate-900",
      expression: "text-slate-600",
      result: "text-blue-600",
    },
  };

  const styles = historyStyles[theme];

  return (
    <section
      className={`mt-6 rounded-2xl border p-5 shadow-xl ${styles.panel}`}
    >
      <div className="mb-5 flex items-center justify-between">
        <h2 className={`text-lg font-bold ${styles.title}`}>
          Calculation History
        </h2>

        <button
          type="button"
          onClick={() => setHistory([])}
          className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
        >
          Clear All
        </button>
      </div>

      {history.length === 0 ? (
        <p className="py-6 text-center text-sm opacity-60">
          No calculations yet.
        </p>
      ) : (
        <div className="max-h-64 space-y-3 overflow-y-auto">
          {history.map((item, index) => (
            <div
              key={`${item.expression}-${index}`}
              className={`flex items-center justify-between gap-3 rounded-xl p-4 ${styles.card}`}
            >
              <p className={`break-all text-sm ${styles.expression}`}>
                {item.expression}
              </p>

              <strong className={`break-all text-lg ${styles.result}`}>
                {item.result}
              </strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default History;