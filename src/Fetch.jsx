import React, { useEffect, useState } from 'react'

const Fetch = () => {
    const [data,setdata]=useState([])
    const [loading,setloading]=useState()
    const [error,seterror]=useState(null)
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then((res)=>res.json())
        .then((data)=>{setdata(data) 
            console.log(data)
             setloading(false)
            
        })
        .catch((err)=>{console.log("something is worng in Api")
            seterror("something is wrong in api")
        })
    },[])

    const addproducts=()=>{
        const product={
    "userId": 1,
    "id": 101,
    "title": "We are using post method to craete the data",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  }
  fetch("https://jsonplaceholder.typicode.com/posts",{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(product)
  }).then((res)=>res.json())
  .then((data)=>setdata((prev)=>[...prev,data]))
    }
    if(loading){
       return(
        <p>Loading.......</p>
       )
    }

    if(error){
      return(
        <p>{error}</p>
      )
    }

  return (
    <div className='new'>
        <h1>Products </h1>
        {
            data.map((p)=>{
               return (
               <div className="card" key={p.id}> 
               <img className="image"src={p.image}/>
                <h1 className="title">{p.title}</h1> 
                <h1 className='price'>{p.price}</h1>
                <h1 className='category'>{p.category}</h1>
                {/* //<h1>_________________</h1> */}
                <button className="cart-btn">Add to Cart</button>
                <button className="buy-btn">Buy Now</button>
                </div>
               );
            })
        }
        <button onClick={addproducts}>add</button>
    </div>
  )
}

export default Fetch