import React from 'react'
import { Link,NavLink } from 'react-router'
import buyZone from '../assets/buyZone.png'
import '../index.css'



const Navbar = () => {
  
  return (
    <div className='fixed top-0 left-0 w-full h-10 bg-zinc-100 flex justify-between items-center p-8'>
        <h1 className='custom-text font-extrabold flex justify-center items-center'>buyZone</h1>


        {/* <div>
       
          <input className='outline rounded-2xl px-1 py-1  text-center ' type="text" placeholder='search'  />
        </div> */}
        <div className='flex gap-3 '>
           <NavLink className={({isActive})=>
              isActive ? "text-[#EE4E2E]" : "text-black"
           } to="/"> Home </NavLink>
           <NavLink className={({isActive})=>
              isActive ? "text-[#EE4E2E]" : "text-black"
           }  to='about'>About</NavLink >
           <NavLink className={({isActive})=>
              isActive ? "text-[#EE4E2E]" : "text-black"
           }  to="contect">Contect</NavLink >
           <NavLink className={({isActive})=>
              isActive ? "text-[#EE4E2E]" : "text-black"
           }  to="service">Service</NavLink >
          
        </div>
        {/* <button className='  text-white font-sans py-1 px-2 rounded-2xl bg-[#EE4E2E]'><Link to="/auth/register">sing up </Link></button> */}
        <button className='   font-extrabold py-1 px-2 rounded bg-[#EE4E2E] text-white active:scale-95'><Link to="cart"> <span><i class="ri-shopping-cart-line"></i></span></Link></button>
    </div>
  )
}

export default Navbar