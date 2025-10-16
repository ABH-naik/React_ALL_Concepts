import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildComponents from './Components/ChildComponents';
import { useCallback } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const handleClick=useCallback(()=>{
    setCount(count+1);
  },[count])
  return (
    <div>
      <div>
        Count:{count}
      </div>

      <div>
        <button onClick={handleClick}>Increment</button>
      </div>
      <div>
        <ChildComponents handleClick={handleClick} buttonName="Click me"/>
      </div>
    </div>
  )
}

export default App
