import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import { useContext } from 'react'
import { CounterContext } from './Context/Counter'

function App() {
const counterState=useContext(CounterContext);
console.log("Context",counterState);
  return (
    <div className='container'>
      <h1>Count is 0</h1>
      <Counter/>
            <Counter/>
                  <Counter/>
      <Counter/>

    </div>
  )
}

export default App
