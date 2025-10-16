import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Item from './Components/Item'
import Cart from './Components/Cart'

function App() {
  const [count, setCount] = useState(0)

  return(
    <div className='App'>
      <Item name='MacBook pro' price={300}/>
      <Item name='Pendrive' price={500}/>
      <Item name='Mobile' price={10000}/>
      <Cart/>

    </div>
  )
}

export default App
