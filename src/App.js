import { useEffect, useState } from "react";

function App() {
  const [num, setNum] = useState(() => {
    const savedNum = localStorage.getItem("number");
    return savedNum ? Number(savedNum) : 0;
  });

  useEffect(() => {
    localStorage.setItem("number", num);
  }, [num]);

  return (
    <div className="container">
      <h1>{num}</h1>

      <div className="buttons">
        <button className="green-btn"
          onClick={() => {
            if (num < 15) {
              setNum(num + 1);
            }
          }}
        >
          +1
        </button>

        <button className="red-btn"
          onClick={() => {
            if (num > 0) {
              setNum(num - 1);
            }
          }}
        >
          -1
        </button>

        <button className="green-btn"
          onClick={() => {
            if (num <= 10) {
              setNum(num + 5);
            }
          }}
        >
          +5
        </button>

        <button className="red-btn"
          onClick={() => {
            if (num >= 5) {
              setNum(num - 5);
            }
          }}
        >
          -5
        </button>

        <button className="reset" onClick={() => setNum(0)}>
          reset
        </button>
      </div>
    </div>
  );
}

export default App;