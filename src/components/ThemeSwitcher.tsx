import { useCalculator } from "../context/CalculatorContext"

function ThemeSwitcher(){
    const { theme, setTheme } = useCalculator();
    return(
        <section>
        <h2>Theme</h2>
        <p>Current theme: {theme}</p>
        <button onClick={() => setTheme("theme-1")}>1</button>
         <button onClick={() => setTheme("theme-2")}>2</button>
          <button onClick={() => setTheme("theme-3")}>3</button>
        </section>

    )
}
export default ThemeSwitcher;