import { useCalculator } from "../context/CalculatorContext";
function Keypad() {
  const { currentInput, setCurrentInput } = useCalculator();
  function handleNumberClick(number: string) {
    setCurrentInput(currentInput === "0" ? number : currentInput + number);
    
  }
  function handleDecimalClick() {
  if (!currentInput.includes(".")) {
    setCurrentInput(currentInput + ".");
  }
}
  return (
    <div className="keypad">
      <div className="keypad">
        <button onClick={() => handleNumberClick("7")}>7</button>
        
         <button onClick={() => handleNumberClick("8")}>8</button>
         <button onClick={() => handleNumberClick("9")}>9</button>
        <button>DEL</button>
  
         <button onClick={() => handleNumberClick("4")}>4</button>
         <button onClick={() => handleNumberClick("5")}>5</button>
        <button onClick={() => handleNumberClick("6")}>6</button>
        <button>+</button>

        <button onClick={() => handleNumberClick("1")}>1</button>
         <button onClick={() => handleNumberClick("2")}>2</button>
         <button onClick={() => handleNumberClick("3")}>3</button>
        <button>-</button>

        <button onClick={handleDecimalClick}>.</button>
        <button onClick={() => handleNumberClick("0")}>0</button>
        <button>/</button>
        <button>x</button>  

        <button>RESET</button>
        <button>=</button>
      </div>
    </div>
  );
}

export default Keypad;
