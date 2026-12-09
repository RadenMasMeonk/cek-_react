import React from 'react'
import Navbar from './CartComponent/Navbar.jsx'
import Amazon from './CartComponent/Amazon.js'
import { useState } from 'react'
import Cart from './CartComponent/Cart.jsx'
import './Style/Cartform.css'

const Cartform = () => {
  const [show,setShow] = useState(true);
const [cart,setCart] = useState([]);
const [warning,setWarning] = useState([false]);

  const handleClick = (item) => {
    let ispresent = false;
    cart.forEach((product) => {
    if (item.id === product.id) ispresent = true;
  });

  // 2. Jika SUDAH ADA, munculkan warning selama 2 detik lalu berhenti (return)
  if (ispresent) {
    setWarning(true);
    setTimeout(() => {
      setWarning(false);
    }, 2000);
    return; // <-- Menghentikan fungsi agar tidak lanjut ke baris setCart di bawah
  }
    if(cart.indexOf(item) !== -1 ) return;
    setCart([...cart,item])
    console.log(item)
    
  };
  const handleChange = (item,d) => {
    const ind = cart.indexOf(item);
    const arr = cart;
    arr[ind].amount += d;
    if(arr[ind].amount === 0) arr[ind].amount =1;
    setCart([...arr]);
  }
  return (
    <div>
      <Navbar setShow= {setShow} size = {cart.length}/>
      {show ? (<Amazon handleClick={handleClick} /> ):
      (<Cart cart= {cart} setCart={setCart} handleChange={handleChange}/>) 
      }
      {warning && (
      <div className="warning">Item is already added to your cart</div>
    )}
      
    </div>

  )
} 

export default Cartform
