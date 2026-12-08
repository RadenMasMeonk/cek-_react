// Di file src/Component/CartComponent/Shopcart.jsx
import React from 'react'
import '../Style/shopchart.css'
const Shopcart = ({ item ,handleClick}) => {
  const { title, price, img } = item
  const newhandleClick = () => {
    handleClick(item);
  }
  return (
    <div className="cards">
      <div className="card_inner">

      
      <div className="image_box">
        <img src={img} alt={title} />
      </div>
      <div className="details">
        <p>{title}</p>
        <p>Price - ${price}</p>
        <button onClick={newhandleClick}>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Shopcart