import {useState} from 'react';

const App = ()  => {
  // TODO: Implement a counter with increment, decrement, reset
  
  const[count, setCount] = useState(0);
  
  const handleDecrement = () =>{
  //if the requirement is it decrement to negative values
    setCount((prevCount) => prevCount - 1);
    
  }
 const handleIncrement = () =>{
    setCount((prevCount) => prevCount + 1);
  }
   const handleReset = () =>{
    setCount(0);
  }
  return (
    <div style={{ textAlign: 'center', padding: 40 }}>
      <h1>Counter</h1>
      <p style={{ fontSize: 48 }}>{count}</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    </div>
  );
}

export default App;