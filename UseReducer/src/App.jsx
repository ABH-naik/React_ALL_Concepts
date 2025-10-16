import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useReducer } from 'react'

const initialState=
{
  count:0
}
const reducerFn=(state,action)=>
{
  console.log(state,'state');
  console.log(action, 'action');
  switch(action.type){
  
    case "Increment":
      return {count:state.count+1}
  
  case "Decrement":
  return {count:state.count-1}
  case "Reset":
    return {count:0}


}
}

function App() {
  const [count, setCount] = useState(0)
const[state,dispatch]=useReducer(reducerFn,initialState);

  return(
    <div>
      <button onClick={()=>dispatch({type:"Increment"})}>Increment</button>
      <button onClick={()=>dispatch({type:"Decrement"})}>Decrement</button>
      <button onClick={()=>dispatch({type:"Reset"})}>Reset</button>
      {state.count}

    </div>
  )
}

export default App
