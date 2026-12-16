import { useCalculator } from "../context/CalculatorContext";

function History() {

const { history, setHistory } = useCalculator();
  return (
    <section className="history">
        
      <h2>History</h2>
<button onClick={() => setHistory([])}>
  Clear History
</button>
      {history.length === 0 ? (
        <p>No calculations yet.</p>
      ) : (
        history.map((item, index) => (
          <div key={index}>
            <p>{item.expression}</p>
            <strong>= {item.result}</strong>
          </div>
        ))
      )}
    </section>
  );
}

export default History;