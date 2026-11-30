
import  { CalculatorProvider } from "./context/CalculatorProvider";
import Calculator from "./components/Calculator";


function App(){
  return(
    <CalculatorProvider>
<main>
      
     
    <Calculator />
      
    </main>


    </CalculatorProvider>
    
  )
  
}
export default App