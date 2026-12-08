import React from 'react'
import list from '../data.js'
import Shopcart from './Shopcart.jsx'
import {useState} from 'react'
import { List } from '@mui/material'
const Amazon = ({handleClick}) => {
  
  return (
    <div>
        <section>
{
        list.map((list1)=>(
            <Shopcart key={list1.id} item={list1} handleClick={handleClick} />
        ))
     }
        </section>
     
    </div>
  )
}

export default Amazon
