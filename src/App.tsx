
import Calculator from "./components/Calculator";
import { CalculatorProvider } from "./context/CalculatorProvider";

function App() {
  return (
    <CalculatorProvider>
      <div className="min-h-screen w-full px-4 py-6 sm:px-6 sm:py-12">
        <Calculator />
      </div>
    </CalculatorProvider>
  );
}

export default App;
