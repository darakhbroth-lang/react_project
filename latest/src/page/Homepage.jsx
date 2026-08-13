import React from 'react'
import { useProductContext } from '../context/ProductContext'
import ProductCard from '../comoonents/product/ProductCard'
import Homesection from '../comoonents/home/Homesection'
import SideBar from '../comoonents/layout/SideBar'



function Homepage() {
    const {product} = useProductContext()
  return (
    <div className='m-0 p-0 bg-white flex gap-4'>
        <SideBar/>
      <div >
        <Homesection/>
      </div>
    </div>
  )
}

export default Homepage
