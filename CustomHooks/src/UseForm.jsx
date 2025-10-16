import React, { useState } from 'react'

const UseForm = (initalState={}) => {
    const[formData,setFormData]=useState(initalState);
    const handleChange=(e)=>
    {
        const{name,value}=e.target;
        setFormData((prev)=>(
            {
                ...prev,[name]:value
            }
        ))
    }
    const resetForm=()=>
    {
        setFormData[initalState]
    }
  return {formData,handleChange,resetForm}
    
}

export default UseForm
