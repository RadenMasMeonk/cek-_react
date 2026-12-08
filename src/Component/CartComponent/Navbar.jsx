import React from 'react'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import '../Style/Navbar.css'


const Navbar = ({setShow}) => {
  return (
    <div>
      <div className="Nav_box">
        <span className="my_shop" onClick={() => setShow(true)}>
            my shop
        </span>
        <div className="cart"onClick={() => setShow(false)}>
            <span>
                <ShoppingBagOutlinedIcon/>
                </span><span>0</span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
