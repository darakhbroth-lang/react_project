import React from 'react'
import { FaStar } from "react-icons/fa6";
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product }) {

    const navigate = useNavigate()
    return (
        <div className='gap-4'>
            <div className='relative group overflow-hidden shadow-lg h-150  rounded-xl' onClick={()=>navigate(`/product/${product.id}`)}>
                <img
                    src={product.image}
                    className='w-full h-100 object-cover'
                />
                <div className='border-0 p-4'>
                    <p className='text-black font-bold '>{product.brand}</p>
                    <p className='text-red-800 font-extrabold'>{product.name}</p>
                    <p className='flex items-center text-orange-500 font-bold '>
                       <FaStar />
                       <FaStar />
                       <FaStar />
                       <FaStar />
                        <span>{(`${product.rating}`)}</span>
                    </p>
                    <div className='justify-between flex items-center '>
                        <p className='text-green-500 font-bold'>Price : ${product.price}</p>
                        <del className='text-red-600'>${product.oriprice}</del>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
