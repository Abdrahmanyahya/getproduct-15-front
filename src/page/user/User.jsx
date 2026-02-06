import axios from 'axios'
import React, { useEffect, useState } from 'react'

function User() {
    const[product,setproduct]= useState([]);
    const[isloding,setloding]= useState(true);
    const[iserror,seterror] = useState('');
   const getproduct = async ()=>{
     try{
    const response= await axios.get("https://dummyjson.com/products");
    console.log(response);
    setproduct(response.data.products);

     }
     catch(error){
seterror("server error");
     }
     finally{
      setloding(false);
     }
    

   }


    useEffect(()=>{
     getproduct();
    },[])

    if(isloding){
        return <div class="spinner-border" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
    }

    if(iserror){
        return <h2 className='text-danger'>{iserror}</h2>
    }
  return (
    <div>
      <h2 className='text-center'>User:</h2>
         
       <section className='p-5'>
        <div className='container'>
            <div className='row g-3'>
                {product.map((prod)=>{
                 return <div className='col-md-4'>
                    
<div className="card" style={{width: '18rem'}}>
  <img src={prod.thumbnail} className="card-img-top" alt="..." />
  <div className="card-body">
    <h5 className="card-title">{prod.title}</h5>
    <p className="card-text">{prod.description}</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>







                 </div>
                })}
            </div>
        </div>
       </section>


    </div>
  )
}

export default User
