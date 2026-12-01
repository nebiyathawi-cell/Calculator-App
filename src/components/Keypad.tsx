import { useCalculator } from "../context/CalculatorContext";
function Keypad() {
  const { currentInput, setCurrentInput } = useCalculator();
  function handleNumberClick(number: string) {
    setCurrentInput(currentInput === "0" ? number : currentInput + number);
  }
  return (
    <div className="keypad">
      <div className="keypad">
        <button onClick={() => handleNumberClick("7")}>7</button>
        <button>8</button>
        <button>9</button>
        <button>DEL</button>
  
        <button>4</button>
        <button>5</button>
        <button>6</button>
        <button>+</button>

        <button>1</button>
        <button>2</button>
        <button>3</button>
        <button>-</button>

        <button>.</button>
        <button>0</button>
        <button>/</button>
        <button>x</button>  

        <button>RESET</button>
        <button>=</button>
      </div>
    </div>
  );
}

export default Keypad;
