import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';
import { useRef } from 'react';

function App() {
  const [count, setCount] = useState(0);
  let val=useRef(0);

  let val2=useRef();

  const handleClick=()=>{
    setCount(count+1);
  }
  useEffect(()=>{
    console.log("mai fir sai render hogaya hoo");
    console.log("Val value updated as",val.current=val.current+1);
  })
  function handleChange()
  {
    val2.current.style.background="red";


  }

  return (
    <div>
    <div>
      <button ref={val2} onClick={handleClick}>Increment</button>
    </div>
<br/>
    <div>
      Count:{count}
    </div>

    <br/>
    <div>
      <button onClick={handleChange}>Change color of 1st Button</button>
    </div>


    </div>
  )
}

export default App
