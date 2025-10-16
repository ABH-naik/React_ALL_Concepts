import React from 'react'
import UseForm from '../UseForm'

const ChildA = () => {
    const initialState={
        name:"",
        email:"",
        password:""
    }
    const{formData,handleChange,resetForm}=UseForm(initialState)
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formData);
    }
  return (
    <form onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter name' name='name' onClick={handleChange} value={formData.name}/>
                <input type="email" placeholder='Enter email' name='email' onClick={handleChange} value={formData.email}/>
        <input type="password" placeholder='Enter password' name='password' onClick={handleChange} value={formData.password}/>
        <button type='submit'>Submit</button>
        <button onClick={resetForm}>Reset</button>


    </form>
  )
}

export default ChildA
