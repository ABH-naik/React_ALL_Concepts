import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const[time,setTime]=useState(0);
  let timeRef=useRef(null);
  function startTimer()
  {
   timeRef.current=  setInterval(()=>{
      setTime(time=>time+1),1000
     })
     
  }
  function stopTimer()
  {
    clearInterval(timeRef.current);
    timeRef.current=null;

  }
  function resetTimer()
  {
    stopTimer();
    setTime(0);

  }
  return (
    <div>

      <h1>Stopwatch:{time} seconds</h1>
      <button onClick={startTimer}>Start</button>
      <br/> <br/>

      <button onClick={stopTimer}>Stop</button>
      <br/> <br/>
      <button onClick={resetTimer}>Reset</button>
   


    </div>
  )
}

export default App
