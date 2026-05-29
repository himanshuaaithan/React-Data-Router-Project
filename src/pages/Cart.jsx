import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'
import { Link } from 'react-router';
const Cart = () => {

    const {cart,setIdx,idx} = useOutletContext();

  return (
    <>
   <div className='min-h-screen pt-22  flex justify-between flex-wrap flex-col gap-3'>

    {cart.length === 0 ? <p className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Your cart is empty. <Link className='text-orange-600' to='/'> Continue shopping.</Link></p> : <div className='h-full  flex flex-wrap gap-5 justify-center ' >{cart.map((item,idx) => {
              return <div key={idx} className='w-70  bg-white rounded mt-1 overflow-hidden flex flex-col '>
                <img className='w-full h-60 object-cover bg-zinc-100 ' src={item.thumbnail} alt="" />

                <div className='flex flex-col justify-between p-2'>
                  <p>{item.title}</p>
                  <p className='text-xs font-light font-sans '>{item.desc}</p>
                  <div className='flex font-sans font-extrabold'> <p>{item.price}$</p></div>
                  <button className='w-full bg-[#EE4E2E] active:scale-95 py-1 text-white rounded-2xl cursor-pointer'>buy</button>
                   <button className='mt-2 w-full bg-[#EE4E2E] active:scale-95 py-1 text-white rounded-2xl cursor-pointer' onClick={()=>{
                   setIdx(idx)
                   }}>remove from cart <span><i className="ri-close-line"></i></span> </button>
                </div>

              </div>
            })}</div> }
   </div>
    </>
  )
}

export default Cart