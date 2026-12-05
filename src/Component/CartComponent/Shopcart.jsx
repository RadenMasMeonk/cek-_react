// Di file src/Component/CartComponent/Shopcart.jsx
import React from 'react'
import '../Style/shopchart.css'
const Shopcart = ({ item }) => {
  const { title, price, img } = item

  return (
    <div className="cards">
      <div className="card_inner">

      
      <div className="image_box">
        <img src={img} alt={title} />
      </div>
      <div className="details">
        <p>{title}</p>
        <p>Price - ${price}</p>
        <button>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Shopcart