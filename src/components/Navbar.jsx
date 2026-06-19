import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  const [count,setCount]=useState(0);
  return (
    
    <div>
      
      <nav className='fixed top-0 w-full z-50 h-16 flex items-center justify-between px-8 bg-black text-white'>
        <div className="text-xl font-bold whitespace-nowrap">
          E-commerce website app
        </div>
        <ul className="flex flex-row gap-10 list-none m-0 p-0 absolute left-1/2 -translate-x-1/2">
          <NavLink to='/' className="text-white hover:text-black font-medium" >
            HomePage
          </NavLink>
          <NavLink to='/product' className="text-white hover:text-sky-400 font-medium"  >
          product
            
          </NavLink>
          <NavLink to='/Testimonia' className="text-white hover:text-sky-400 font-medium">
            testimonials
          </NavLink>
          <NavLink to='/contact' className="text-white hover:text-sky-400 font-medium">
            contact us
          </NavLink>
         
        </ul>
         <button onClick={()=>setCount((prev)=>prev+1)}  className="relative flex items-center gap-2 bg-sky-500 text-white px-5 h-9 rounded-lg hover:bg-sky-600 transition whitespace-nowrap font-medium ml-auto"
        >
            <FaShoppingCart size={16}/>
            Add to Cart
            {count>0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>

            ) }
          </button>
        
      </nav>
    </div>
  );
};

export default Navbar;
