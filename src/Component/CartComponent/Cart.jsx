import React ,{useEffect, useState} from 'react'

const Cart = ({cart,setCart,handleChange}) => {
  const [price,setPrice] = useState(0);
  const handleRemover = (id) => {
    const arr = cart.filter((item) => item.id !== id );
    setCart(arr);
    handlePrice();
  };
  const handlePrice = () => {
    let ans = 0;
    cart.map((item) => (ans += item.amount * item.price));
    setPrice(ans);
  };
  useEffect(()=>{
    handlePrice();
  });
  return (
    <div>
      <article>
        {
          cart.map((item) => {
            <div className="cart_box">
              <div className="cart_img">
                <img src={item.img} alt={item.title} />
                <p>
                  {item.img}
                </p>
              </div>
              <div>
                <button onClick={()=> handlePrice(item,1)}>+</button>
                <button onClick={()=> handlePrice(item,-1)}>-</button>
                <button onClick={()=> handleRemover(item,1)}>Remove</button>
                
              </div>
            </div>
          }
        )}
        <div className="total">
          <span>Total of Cartshop</span>
          <span>$ - {price}</span>
        </div>
      </article>
      
    </div>
  );
};

export default Cart
