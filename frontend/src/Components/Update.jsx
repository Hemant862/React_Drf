import axios from 'axios'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate, useParams } from 'react-router-dom'

function Update() {

    const{pid}=useParams()
    const{register,handleSubmit,setValue}=useForm()
    const nav =useNavigate()

    async function getProd(){
        const prod=await axios.get(`http://127.0.0.1:8000/flip/${pid}/`)
        setValue('name',prod.data.name)
        setValue('price',prod.data.price)
    }
    
    useEffect(()=>{getProd()},[])

    function updateProd(data){
        axios.put(`http://127.0.0.1:8000/flip/${pid}/`,data)
        
        nav('/show/')
    }


  return (
    <div>Update

         <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card border-0 shadow-lg" style={{ borderRadius: '15px', maxWidth: '450px', width: '100%', overflow: 'hidden' }}>
        
        {/* Header-1 */}
        <div className="card-header border-0 text-center py-4" style={{ backgroundColor: '#6366f1', color: 'white' }}>
          <h3 className="mb-0 fw-bold">New Product</h3>
          <p className="small mb-0 opacity-75">Add a new item to your inventory</p>
        </div>

        {/* Form Body */}
        <div className="card-body p-4">
          <form onSubmit={handleSubmit(updateProd)}>
            
            {/* Name Field */}
            <div className="mb-4">
              <label htmlFor="productName" className="form-label fw-semibold text-secondary">Product Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <i className="bi bi-box-seam"></i>
                </span>
                <input 
                  type="text" {...register("name")}
                  className="form-control border-start-0 bg-light"
                 
                />
              </div>
            </div>

            {/* Price Field */}
            <div className="mb-4">
              <label htmlFor="productPrice" className="form-label fw-semibold text-secondary">Price</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">rs</span>
                <input
                  type="number" {...register("price")}
                  className="form-control border-start-0 bg-light"
                  
                />
              </div>
            </div>

            {/* Submit */}
            <div className="d-grid shadow-sm">
              <button 
                type="submit" 
                className="btn btn-primary py-2 fw-bold" 
                style={{ backgroundColor: '#6366f1', border: 'none', borderRadius: '8px' }}
              >
                Add Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>




    </div>
  )
}

export default Update