import React from 'react'
import list from '../data.js'
import Shopcart from './Shopcart'
const amazon = () => {
  return (
    <div>
        <section>
{
        list.map((item)=>(
            <Shopcart key={item.id} item={item} />
        ))
     }
        </section>
     
    </div>
  )
}

export default amazon
