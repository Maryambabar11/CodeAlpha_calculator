import React, { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('0');
  const [prevValue, setPrevValue] = useState('');

  const handleNum = (val) => {
    if (input === '0') {
      setInput(val);
    } else {
      setInput(input + val);
    }
  };

  const handleOp = (op) => {
    setPrevValue(input + ' ' + op + ' ');
    setInput('0');
  };

  const handleClear = () => {
    setInput('0');
    setPrevValue('');
  };

  const handleDelete = () => {
    if (input.length > 1) {
      setInput(input.slice(0, -1));
    } else {
      setInput('0');
    }
  };

  const handlePercentage = () => {
    setInput((parseFloat(input) / 100).toString());
  };

  const handleToggleSign = () => {
    setInput((parseFloat(input) * -1).toString());
  };

  const handleCalculate = () => {
    try {
      const fullExpr = prevValue + input;
      // Sanitize x to * for eval
      const sanitized = fullExpr.replace(/×/g, '*').replace(/÷/g, '/');
      const result = eval(sanitized);
      setInput(String(Number(result.toFixed(8))));
      setPrevValue('');
    } catch (err) {
      setInput('Error');
    }
  };

  return (
    <div className="calc-container">
      <div className="calculator">
        <div className="badge">🌸 Designed by Maryam Babar</div>
        <h2>Calculator</h2>
        
        {/* Display Screen */}
        <div className="screen">
          <div className="prev-expr">{prevValue}</div>
          <div className="current-expr">{input}</div>
        </div>

        {/* Keypad Buttons */}
        <div className="buttons-grid">
          <button className="btn btn-action" onClick={handleClear}>AC</button>
          <button className="btn btn-action" onClick={handleDelete}>DEL</button>
          <button className="btn btn-action" onClick={handlePercentage}>%</button>
          <button className="btn btn-op" onClick={() => handleOp('÷')}>÷</button>

          <button className="btn" onClick={() => handleNum('7')}>7</button>
          <button className="btn" onClick={() => handleNum('8')}>8</button>
          <button className="btn" onClick={() => handleNum('9')}>9</button>
          <button className="btn btn-op" onClick={() => handleOp('×')}>×</button>

          <button className="btn" onClick={() => handleNum('4')}>4</button>
          <button className="btn" onClick={() => handleNum('5')}>5</button>
          <button className="btn" onClick={() => handleNum('6')}>6</button>
          <button className="btn btn-op" onClick={() => handleOp('-')}>-</button>

          <button className="btn" onClick={() => handleNum('1')}>1</button>
          <button className="btn" onClick={() => handleNum('2')}>2</button>
          <button className="btn" onClick={() => handleNum('3')}>3</button>
          <button className="btn btn-op" onClick={() => handleOp('+')}>+</button>

          <button className="btn" onClick={handleToggleSign}>±</button>
          <button className="btn" onClick={() => handleNum('0')}>0</button>
          <button className="btn" onClick={() => handleNum('.')}>.</button>
          <button className="btn btn-equal" onClick={handleCalculate}>=</button>
        </div>
      </div>
    </div>
  );
}

export default App;