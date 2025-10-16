import { useReducer, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const initialState={
  name:"",
  email:"",
  password:""

}

const reducer=(state,action)=>
{
  switch(action.type)
  {
    case "UPDATE_FORM":
      return {
        ...state,[action.payload.field]:action.payload.value
      }
      case "RESET_FORM":
        return initialState

        default:
          return state
      
  }

}


const[state,dispatch]=useReducer(reducer,initialState)

const handleChange=(e)=>
{
  dispatch(
    {
      type:"UPDATE_FORM",
      payload:{
        field:e.target.name,
        value:e.target.value
      }

    }
  )

}
const handleReset=()=>
{
  dispatch(
    {
       type:"RESET_FORM"
        
   }
  )
  


}
  return (
    <div>

      <input type="text" placeholder='enter name' name='name' value={state.name} onChange={handleChange}/><br/>
            <input type="email" placeholder='enter email' name='email' value={state.email} onChange={handleChange}/><br/>
                  <input type="password" placeholder='enter password' name='password' value={state.password} onChange={handleChange}/><br/>
                  <button onClick={handleReset}>Reset</button>


      
    </div>

  )
    
}

export default App
