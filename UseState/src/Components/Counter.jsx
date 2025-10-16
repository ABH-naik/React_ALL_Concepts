import { useState,useEffect } from "react";
import "./Counter.css"; // assuming styles above in Counter.css

export default function Counter() {

    const[count,setCount]=useState(0);
    useEffect(()=>{console.log("Counter Mounted")},[]);


    useEffect(()=>{console.log("During Updation")},[{}])


  return (
    <div className="center-container">
      <div className="center-box">
        You clicked {count} times
     <button onClick={()=>setCount(count+1)}>Click Me</button>
   </div>
    </div>
  );
}
