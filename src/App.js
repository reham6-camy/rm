import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleCalculate = () => {
    try {
      
      const result = eval(input);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator-container">
      <h2 className="text-center mb-4">💻 React Calculator</h2>
      <div className="calculator card p-3">
        <input
          type="text"
          className="form-control mb-3 text-end"
          value={input}
          placeholder="0"
          readOnly
        />
        <div className="row g-2">
          {["7","8","9","/"].map((val) => (
            <div className="col-3" key={val}>
              <button className="btn btn-primary w-100" onClick={() => handleClick(val)}>{val}</button>
            </div>
          ))}
          {["4","5","6","*"].map((val) => (
            <div className="col-3" key={val}>
              <button className="btn btn-primary w-100" onClick={() => handleClick(val)}>{val}</button>
            </div>
          ))}
          {["1","2","3","-"].map((val) => (
            <div className="col-3" key={val}>
              <button className="btn btn-primary w-100" onClick={() => handleClick(val)}>{val}</button>
            </div>
          ))}
          {["0",".","=","+"].map((val) => (
            <div className="col-3" key={val}>
              {val === "=" ? 
                <button className="btn btn-success w-100" onClick={handleCalculate}>{val}</button> :
                <button className="btn btn-primary w-100" onClick={() => handleClick(val)}>{val}</button>
              }
            </div>
          ))}
          <div className="col-12 mt-2">
            <button className="btn btn-danger w-100" onClick={handleClear}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
