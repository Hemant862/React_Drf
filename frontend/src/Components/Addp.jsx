import React from 'react'
import axios from "axios"
import { useForm } from "react-hook-form"

function Addp() {

  const{register,handleSubmit,reset}=useForm()
  function addData(data){
    axios.post("http://127.0.0.1:8000/flip/",data)
    reset()
    alert("DATA SAVED!!")
}  

  return (
    <div>Addp

         <form onSubmit={handleSubmit(addData)} >
             <label>Name:</label>
            <input {...register('name')} />
            <br/>
            <label>Price</label>
           
            <input {...register('price')} /><br/>
            <button type='submit'>Add</button>
            
        </form>
    </div>
  )
}

export default Addp