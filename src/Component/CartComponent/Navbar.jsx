import React from 'react'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import '../Style/Navbar.css'


const Navbar = () => {
  return (
    <div>
      <div className="Nav_box">
        <span className="my_shop">
            my shop
        </span>
        <div className="cart">
            <span>
                <ShoppingBagOutlinedIcon/>
                </span><span>0</span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
