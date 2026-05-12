import "./App.css";
import useCounterStore from "./store";

function App() {
  const { num, plusOne, minusOne, plusFive, minusFive, reset } =
    useCounterStore();

  return (
    <div className="container">
      <h1>{num}</h1>

      <div className="buttons">
        <button className="green-btn" onClick={plusOne}>
          +1
        </button>

        <button className="red-btn" onClick={minusOne}>
          -1
        </button>

        <button className="green-btn" onClick={plusFive}>
          +5
        </button>

        <button className="red-btn" onClick={minusFive}>
          -5
        </button>

        <button className="reset" onClick={reset}>
          reset
        </button>
      </div>
    </div>
  );
}

export default App;
