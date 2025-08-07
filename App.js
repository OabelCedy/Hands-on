import React, { useState } from 'react';

function App() {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [input3, setInput3] = useState('');

  const handleButton1Click = () => {
    alert(`Input values are: ${input1}, ${input2}, ${input3}`);
  };

  const handleButton2Click = () => {
    setInput1('');
    setInput2('');
    setInput3('');
  };

  return (
    <div style={{ padding: '20px' }}>
      <div>
        <label>
          Input 1:
          <input
            type="text"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            style={{ marginLeft: '10px' }}
          />
        </label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>
          Input 2:
          <input
            type="text"
            value={input2}
            onChange={(e) => setInput2(e.target.value)}
            style={{ marginLeft: '10px' }}
          />
        </label>
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>
          Input 3:
          <input
            type="text"
            value={input3}
            onChange={(e) => setInput3(e.target.value)}
            style={{ marginLeft: '10px' }}
          />
        </label>
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleButton1Click}>Button 1</button>
        <button onClick={handleButton2Click} style={{ marginLeft: '10px' }}>
          Button 2
        </button>
      </div>
    </div>
  );
}

export default App;
