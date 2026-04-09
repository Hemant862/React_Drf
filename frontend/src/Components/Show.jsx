import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

function Show() {
    const[prod,setProd]=useState([])

    async function fetchProd(){
        let response=await axios.get('http://127.0.0.1:8000/flip/')
        let products=response.data
        setProd(products)
        console.log(products)
    }
    useEffect(()=>{fetchProd()},[])
  return (
<>

<table className="table table-hover align-middle">
    <thead className="table-light">
        <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Action</th
            >
        </tr>
    </thead>
    <tbody>
        {prod.map((p)=>{return(
            <><tr>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                    <NavLink to ={`/update/prod/${p.id}`}><button className='btn btn-primary'>Edit</button></NavLink>
                    
                </td>
            </tr>
            </>
        )})}
    </tbody>
</table>

</>
  )
}

export default Show