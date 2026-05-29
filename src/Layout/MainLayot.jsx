import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'


const MainLayot = () => {

     const [cart, setCart] = useState(()=>{
        const saved = localStorage.getItem("cartItem")
        return saved ? JSON.parse(saved) : []
     })

     useEffect(()=>{
        localStorage.setItem("cartItem", JSON.stringify(cart))
     },[cart])


     const [idx, setIdx] = useState(null)

     useEffect(()=>{

      if(idx === null) return
        const copycart = [...cart]
        copycart.splice(idx,1)
        setCart(copycart)
     },[idx])

    return (
        <div>
            <Navbar />
          
            <Outlet context={{cart,setCart,setIdx,idx}}/>
              <Footer/>
        </div>
    )
}

export default MainLayot