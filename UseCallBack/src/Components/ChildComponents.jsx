import React from 'react'

const ChildComponents =React.memo( (props) => {
    console.log("Child Component got rerendered again")
  return (
    <div>
       <button onClick={props.handleClick }>
        {props.buttonName}
        
        
        </button> 
      
    </div>
  )
}
)

export default ChildComponents
