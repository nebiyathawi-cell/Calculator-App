
import ThemeSwitcher from "./components/ThemeSwitcher";
import  { CalculatorProvider } from "./context/CalculatorProvider";
 import Calculator from "./components/Calculator";


function App(){
  return(
    <CalculatorProvider>
<main>
<ThemeSwitcher />
<Calculator />
</main>


    </CalculatorProvider>
    
  )
  
}
export default App